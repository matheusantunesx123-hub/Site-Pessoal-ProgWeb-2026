import calendar
import json
from collections import Counter, defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path

BRT = timezone(timedelta(hours=-3))

MONTH_NAMES_PT = {
    1: "Janeiro",
    2: "Fevereiro",
    3: "Março",
    4: "Abril",
    5: "Maio",
    6: "Junho",
    7: "Julho",
    8: "Agosto",
    9: "Setembro",
    10: "Outubro",
    11: "Novembro",
    12: "Dezembro",
}

MONTH_SHORT_PT = {
    1: "JAN",
    2: "FEV",
    3: "MAR",
    4: "ABR",
    5: "MAI",
    6: "JUN",
    7: "JUL",
    8: "AGO",
    9: "SET",
    10: "OUT",
    11: "NOV",
    12: "DEZ",
}

WEEKDAY_KEYS = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"]
WEEKDAY_LABELS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]

PERIOD_META = {
    "madrugada": ("Madrugada", range(0, 6)),
    "manha": ("Manhã", range(6, 12)),
    "tarde": ("Tarde", range(12, 18)),
    "noite": ("Noite", range(18, 24)),
}


def parse_iso(ts):
    if not ts or not isinstance(ts, str):
        return None
    try:
        cleaned = ts.strip()
        if cleaned.endswith("Z"):
            cleaned = cleaned[:-1] + "+00:00"
        dt = datetime.fromisoformat(cleaned)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt
    except ValueError:
        return None


def hour_to_period(hour):
    for key, (_, hours) in PERIOD_META.items():
        if hour in hours:
            return key
    return "noite"


def load_json_safe(path, default):
    p = Path(path)
    if not p.exists():
        return default
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return default


def save_json(path, data, indent=2):
    p = Path(path)
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(data, ensure_ascii=False, indent=indent), encoding="utf-8")


def normalize_play_item(item):
    if not isinstance(item, dict):
        return None
    track_id = item.get("id")
    played_at = item.get("played_at")
    dt = parse_iso(played_at)
    if not track_id or not dt:
        return None

    artists_raw = item.get("artists") or []
    artists = []
    for a in artists_raw:
        if isinstance(a, dict) and a.get("name"):
            artists.append(
                {
                    "id": a.get("id"),
                    "name": a.get("name"),
                    "url": a.get("url"),
                }
            )

    album_raw = item.get("album") or {}
    album = {
        "name": album_raw.get("name") or "Álbum desconhecido",
        "image": album_raw.get("image"),
    }

    try:
        duration_ms = max(0, int(item.get("duration_ms") or 0))
    except (TypeError, ValueError):
        duration_ms = 0

    return {
        "id": track_id,
        "name": item.get("name") or "Faixa sem nome",
        "url": item.get("url"),
        "artists": artists,
        "album": album,
        "duration_ms": duration_ms,
        "played_at": played_at,
    }


def merge_plays_into_months(plays_dir, new_plays):
    plays_dir = Path(plays_dir)
    plays_dir.mkdir(parents=True, exist_ok=True)

    by_month = defaultdict(list)
    for raw in new_plays or []:
        norm = normalize_play_item(raw)
        if not norm:
            continue
        dt_brt = parse_iso(norm["played_at"]).astimezone(BRT)
        month_key = dt_brt.strftime("%Y-%m")
        by_month[month_key].append(norm)

    updated_months = []
    for month_key, items in sorted(by_month.items()):
        month_file = plays_dir / f"{month_key}.json"
        existing = load_json_safe(month_file, [])
        if not isinstance(existing, list):
            existing = []

        dedup = {}
        for entry in existing + items:
            norm = normalize_play_item(entry)
            if not norm:
                continue
            dedup[(norm["played_at"], norm["id"])] = norm

        merged = sorted(
            dedup.values(),
            key=lambda x: (parse_iso(x["played_at"]), x["id"]),
        )
        save_json(month_file, merged, indent=2)
        updated_months.append(month_key)

    return updated_months


def update_artist_cache(cache_path, artists_list):
    cache_path = Path(cache_path)
    cache = load_json_safe(cache_path, {})
    if not isinstance(cache, dict):
        cache = {}

    for artist in artists_list or []:
        if not isinstance(artist, dict):
            continue
        aid = artist.get("id")
        if not aid:
            continue

        prev = cache.get(aid, {})
        image = artist.get("image") or prev.get("image")
        genres = artist.get("genres")
        if not genres:
            genres = prev.get("genres") or []
        popularity = artist.get("popularity")
        if popularity is None:
            popularity = prev.get("popularity")

        cache[aid] = {
            "id": aid,
            "name": artist.get("name") or prev.get("name") or "Artista",
            "url": artist.get("url") or prev.get("url"),
            "image": image,
            "genres": list(dict.fromkeys(genres)),
            "popularity": popularity,
        }

    save_json(cache_path, cache, indent=2)
    return cache


def compute_rank_delta(current_rank, prev_rank):
    if prev_rank is None:
        return "new"
    diff = prev_rank - current_rank
    if diff == 0:
        return "same"
    return f"+{diff}" if diff > 0 else str(diff)


def build_personality(dominant_period, peak_hour, repeat_ratio, unique_artists, total_plays):
    period_label = PERIOD_META.get(dominant_period, ("Noite",))[0]
    if repeat_ratio >= 2.2:
        tag = "Viciado no Repeat"
        subtitle = (
            f"Média de {repeat_ratio:.2f} reproduções por faixa — quando uma música pega, "
            f"ela domina sua rotação, especialmente no período da {period_label.lower()}."
        )
    elif dominant_period == "madrugada":
        tag = "Trilha da Madrugada"
        subtitle = (
            f"Pico às {peak_hour:02d}h no horário de Brasília, embalado por {unique_artists} "
            f"artistas distintos ao longo de {total_plays} reproduções."
        )
    elif dominant_period == "noite":
        tag = "Coruja Noturna"
        subtitle = (
            f"Suas sessões ganham força à noite (pico às {peak_hour:02d}h), equilibrando "
            f"{unique_artists} artistas em {total_plays} execuções."
        )
    elif dominant_period == "manha":
        tag = "Ritmo Matinal"
        subtitle = (
            f"A trilha sonora começa cedo, com pico às {peak_hour:02d}h e presença de "
            f"{unique_artists} artistas no mês."
        )
    elif repeat_ratio <= 1.25 and unique_artists >= 25:
        tag = "Explorador Sonoro"
        subtitle = (
            f"Alta variedade: {unique_artists} artistas diferentes em {total_plays} plays, "
            f"com média de {repeat_ratio:.2f}x por faixa."
        )
    else:
        tag = "Sintonia da Tarde"
        subtitle = (
            f"Maior volume de audição à tarde (pico às {peak_hour:02d}h), somando "
            f"{total_plays} reproduções de {unique_artists} artistas."
        )
    return tag, subtitle


def longest_consecutive_streak(days_set):
    if not days_set:
        return 0
    sorted_days = sorted(days_set)
    best = 1
    current = 1
    for i in range(1, len(sorted_days)):
        if sorted_days[i] == sorted_days[i - 1] + 1:
            current += 1
            if current > best:
                best = current
        else:
            current = 1
    return best


def longest_consecutive_date_streak(date_strings):
    if not date_strings:
        return 0
    dates = sorted(
        {datetime.strptime(ds, "%Y-%m-%d").date() for ds in date_strings if ds}
    )
    if not dates:
        return 0
    best = 1
    current = 1
    for i in range(1, len(dates)):
        if (dates[i] - dates[i - 1]).days == 1:
            current += 1
            if current > best:
                best = current
        else:
            current = 1
    return best


def pct_diff(curr, prev):
    if not prev:
        return None
    return round(((curr - prev) / prev) * 100.0, 1)


def format_genre_label(genre):
    words = str(genre).strip().split()
    if not words:
        return ""
    small = {"de", "da", "do", "e", "and", "of"}
    out = []
    for idx, w in enumerate(words):
        lw = w.lower()
        if lw in {"mpb", "edm", "r&b", "uk"}:
            out.append(lw.upper())
        elif idx > 0 and lw in small:
            out.append(lw)
        else:
            out.append(w.capitalize())
    return " ".join(out)


def build_all_monthly_reports(
    plays_dir,
    monthly_dir,
    artist_cache,
    current_short_term=None,
    historical_top_snapshots=None,
    current_long_term=None,
):
    plays_dir = Path(plays_dir)
    monthly_dir = Path(monthly_dir)
    monthly_dir.mkdir(parents=True, exist_ok=True)
    artist_cache = artist_cache or {}
    historical_top_snapshots = historical_top_snapshots or {}

    month_files = sorted(
        [p for p in plays_dir.glob("????-??.json") if p.is_file()],
        key=lambda p: p.stem,
    )

    if not month_files:
        index_payload = {
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "default_month": None,
            "has_all_time": False,
            "all_time": {
                "total_plays": 0,
                "total_minutes": 0,
                "total_hours": 0.0,
                "unique_artists": 0,
                "unique_tracks": 0,
                "unique_albums": 0,
                "months_count": 0,
                "first_month": None,
                "last_month": None,
            },
            "months": [],
        }
        save_json(monthly_dir / "index.json", index_payload, indent=2)
        return index_payload

    latest_month_key = month_files[-1].stem
    seen_artists_before = set()
    prev_summary = None
    prev_month_info = None
    prev_track_ranks = {}
    prev_artist_ranks = {}

    all_time_plays = 0
    all_time_ms = 0
    all_time_artists = set()
    all_time_tracks = set()
    all_plays_global = []
    index_months = []

    for month_idx, month_file in enumerate(month_files):
        month_key = month_file.stem
        plays_raw = load_json_safe(month_file, [])
        plays = [p for p in (normalize_play_item(x) for x in plays_raw) if p]
        if not plays:
            continue
        all_plays_global.extend(plays)

        year, month_num = map(int, month_key.split("-"))
        days_in_month = calendar.monthrange(year, month_num)[1]
        label = f"{MONTH_NAMES_PT.get(month_num, str(month_num))} {year}"
        short_label = f"{MONTH_SHORT_PT.get(month_num, str(month_num))} {year}"

        existing_report = load_json_safe(monthly_dir / f"{month_key}.json", {})
        if not isinstance(existing_report, dict):
            existing_report = {}

        total_plays = len(plays)
        total_ms = 0
        hourly = [0] * 24
        weekday_counts = [0] * 7
        weekday_ms = [0] * 7
        period_counts = Counter()
        daily_data = {
            d: {"plays": 0, "ms": 0, "tracks": Counter()}
            for d in range(1, days_in_month + 1)
        }

        track_agg = {}
        artist_agg = {}
        album_agg = {}
        artist_album_fallback_img = defaultdict(Counter)
        month_artist_ids = set()

        first_play_brt = None
        last_play_brt = None

        for p in plays:
            dt_brt = parse_iso(p["played_at"]).astimezone(BRT)
            if first_play_brt is None or dt_brt < first_play_brt:
                first_play_brt = dt_brt
            if last_play_brt is None or dt_brt > last_play_brt:
                last_play_brt = dt_brt

            dur = p["duration_ms"]
            total_ms += dur
            hour = dt_brt.hour
            wday = dt_brt.weekday()
            day = dt_brt.day
            date_str = dt_brt.strftime("%Y-%m-%d")

            hourly[hour] += 1
            weekday_counts[wday] += 1
            weekday_ms[wday] += dur
            period_counts[hour_to_period(hour)] += 1

            d_slot = daily_data[day]
            d_slot["plays"] += 1
            d_slot["ms"] += dur
            d_slot["tracks"][p["name"]] += 1

            tid = p["id"]
            all_time_tracks.add(tid)
            if tid not in track_agg:
                track_agg[tid] = {
                    "id": tid,
                    "name": p["name"],
                    "url": p.get("url"),
                    "artists": p["artists"],
                    "album": p["album"],
                    "duration_ms": dur,
                    "plays": 0,
                    "total_ms": 0,
                    "day_counts": Counter(),
                }
            t_rec = track_agg[tid]
            t_rec["plays"] += 1
            t_rec["total_ms"] += dur
            t_rec["day_counts"][date_str] += 1
            if not t_rec["album"].get("image") and p["album"].get("image"):
                t_rec["album"]["image"] = p["album"]["image"]

            album_img = p["album"].get("image")
            primary_artist = p["artists"][0]["name"] if p["artists"] else "Artista desconhecido"
            album_key = (p["album"]["name"], primary_artist)
            if album_key not in album_agg:
                album_agg[album_key] = {
                    "name": p["album"]["name"],
                    "artist_name": primary_artist,
                    "image": album_img,
                    "plays": 0,
                    "total_ms": 0,
                    "tracks": set(),
                    "track_counts": Counter(),
                    "url": p.get("url"),
                }
            al_rec = album_agg[album_key]
            al_rec["plays"] += 1
            al_rec["total_ms"] += dur
            al_rec["tracks"].add(tid)
            al_rec["track_counts"][p["name"]] += 1
            if not al_rec["image"] and album_img:
                al_rec["image"] = album_img

            for art in p["artists"]:
                aid = art.get("id") or f"name:{art['name']}"
                month_artist_ids.add(aid)
                all_time_artists.add(aid)
                if aid not in artist_agg:
                    artist_agg[aid] = {
                        "id": art.get("id") or aid,
                        "key": aid,
                        "name": art["name"],
                        "url": art.get("url"),
                        "plays": 0,
                        "total_ms": 0,
                        "tracks": set(),
                        "track_counts": Counter(),
                    }
                ar_rec = artist_agg[aid]
                ar_rec["plays"] += 1
                ar_rec["total_ms"] += dur
                ar_rec["tracks"].add(tid)
                ar_rec["track_counts"][p["name"]] += 1
                if album_img:
                    artist_album_fallback_img[aid][album_img] += 1

        all_time_plays += total_plays
        all_time_ms += total_ms

        total_minutes = round(total_ms / 60000)
        total_hours = round(total_ms / 3600000, 1)
        unique_tracks = len(track_agg)
        unique_artists = len(artist_agg)
        unique_albums = len(album_agg)

        active_day_nums = {d for d, info in daily_data.items() if info["plays"] > 0}
        active_days = len(active_day_nums)
        streak_days = longest_consecutive_streak(active_day_nums)
        avg_min_active = round((total_ms / 60000) / active_days, 1) if active_days else 0.0

        # Peak day
        peak_day_num = max(
            active_day_nums,
            key=lambda d: (daily_data[d]["plays"], daily_data[d]["ms"]),
        )
        peak_dt = datetime(year, month_num, peak_day_num)
        peak_top_track = (
            daily_data[peak_day_num]["tracks"].most_common(1)[0][0]
            if daily_data[peak_day_num]["tracks"]
            else None
        )
        peak_day = {
            "date": peak_dt.strftime("%Y-%m-%d"),
            "day": peak_day_num,
            "weekday_label": WEEKDAY_LABELS[peak_dt.weekday()],
            "plays": daily_data[peak_day_num]["plays"],
            "minutes": round(daily_data[peak_day_num]["ms"] / 60000),
            "top_track": peak_top_track,
        }

        # Peak hour & periods
        peak_hour_idx = max(range(24), key=lambda h: hourly[h])
        peak_hour_period_key = hour_to_period(peak_hour_idx)
        peak_hour = {
            "hour": peak_hour_idx,
            "label": f"{peak_hour_idx:02d}h",
            "period": PERIOD_META[peak_hour_period_key][0],
            "plays": hourly[peak_hour_idx],
        }

        periods = {}
        for pkey, (plabel, _) in PERIOD_META.items():
            cnt = period_counts.get(pkey, 0)
            periods[pkey] = {
                "label": plabel,
                "plays": cnt,
                "pct": round((cnt / total_plays) * 100, 1) if total_plays else 0.0,
            }
        dominant_period = max(PERIOD_META.keys(), key=lambda k: period_counts.get(k, 0))

        repeat_ratio = round(total_plays / max(unique_tracks, 1), 2)
        personality_tag, personality_subtitle = build_personality(
            dominant_period, peak_hour_idx, repeat_ratio, unique_artists, total_plays
        )

        # Top Tracks (top 50)
        sorted_tracks = sorted(
            track_agg.values(),
            key=lambda x: (-x["plays"], -x["total_ms"], x["name"].lower()),
        )
        curr_track_ranks = {t["id"]: i + 1 for i, t in enumerate(sorted_tracks)}
        top_tracks = []
        for idx, t in enumerate(sorted_tracks[:50]):
            rank = idx + 1
            prev_r = prev_track_ranks.get(t["id"])
            artist_names = ", ".join(a["name"] for a in t["artists"]) or "Artista desconhecido"
            top_tracks.append(
                {
                    "rank": rank,
                    "prev_rank": prev_r,
                    "rank_delta": compute_rank_delta(rank, prev_r),
                    "id": t["id"],
                    "name": t["name"],
                    "url": t["url"],
                    "artists": t["artists"],
                    "artist_names": artist_names,
                    "album": t["album"],
                    "duration_ms": t["duration_ms"],
                    "plays": t["plays"],
                    "minutes": round(t["total_ms"] / 60000),
                    "share_pct": round((t["plays"] / total_plays) * 100, 1) if total_plays else 0.0,
                }
            )

        # Top Artists (top 50)
        sorted_artists = sorted(
            artist_agg.values(),
            key=lambda x: (-x["plays"], -x["total_ms"], x["name"].lower()),
        )
        curr_artist_ranks = {a["key"]: i + 1 for i, a in enumerate(sorted_artists)}
        top_artists = []
        for idx, a in enumerate(sorted_artists[:50]):
            rank = idx + 1
            prev_r = prev_artist_ranks.get(a["key"])
            cached = artist_cache.get(a["id"], {})
            image = cached.get("image")
            if not image and artist_album_fallback_img.get(a["key"]):
                image = artist_album_fallback_img[a["key"]].most_common(1)[0][0]
            genres = cached.get("genres") or []
            top_track_name = (
                a["track_counts"].most_common(1)[0][0] if a["track_counts"] else None
            )
            top_artists.append(
                {
                    "rank": rank,
                    "prev_rank": prev_r,
                    "rank_delta": compute_rank_delta(rank, prev_r),
                    "id": a["id"],
                    "name": a["name"],
                    "url": a["url"],
                    "image": image,
                    "genres": genres,
                    "plays": a["plays"],
                    "minutes": round(a["total_ms"] / 60000),
                    "unique_tracks": len(a["tracks"]),
                    "share_pct": round((a["plays"] / total_plays) * 100, 1) if total_plays else 0.0,
                    "top_track_name": top_track_name,
                }
            )

        # Top Albums (top 20)
        sorted_albums = sorted(
            album_agg.values(),
            key=lambda x: (-x["plays"], -x["total_ms"], x["name"].lower()),
        )
        top_albums = [
            {
                "rank": idx + 1,
                "name": al["name"],
                "artist_name": al["artist_name"],
                "image": al["image"],
                "url": al.get("url"),
                "plays": al["plays"],
                "minutes": round(al["total_ms"] / 60000),
                "unique_tracks": len(al["tracks"]),
                "top_track_name": al["track_counts"].most_common(1)[0][0] if al["track_counts"] else None,
                "share_pct": round((al["plays"] / total_plays) * 100, 1) if total_plays else 0.0,
            }
            for idx, al in enumerate(sorted_albums[:20])
        ]

        # Obsession (#1 track)
        top1 = sorted_tracks[0]
        max_day_date, max_day_plays = top1["day_counts"].most_common(1)[0]
        obsession = {
            "id": top1["id"],
            "name": top1["name"],
            "artist_names": ", ".join(a["name"] for a in top1["artists"]) or "Artista",
            "album_name": top1["album"].get("name"),
            "album_image": top1["album"].get("image"),
            "url": top1.get("url"),
            "plays": top1["plays"],
            "minutes": round(top1["total_ms"] / 60000),
            "max_day_date": max_day_date,
            "max_day_plays": max_day_plays,
        }

        # New discoveries (artists not seen in previous months)
        new_discoveries = []
        if month_idx > 0:
            for a in sorted_artists:
                if a["key"] not in seen_artists_before:
                    cached = artist_cache.get(a["id"], {})
                    image = cached.get("image")
                    if not image and artist_album_fallback_img.get(a["key"]):
                        image = artist_album_fallback_img[a["key"]].most_common(1)[0][0]
                    new_discoveries.append(
                        {
                            "id": a["id"],
                            "name": a["name"],
                            "image": image,
                            "plays": a["plays"],
                            "minutes": round(a["total_ms"] / 60000),
                            "url": a["url"],
                        }
                    )
                    if len(new_discoveries) >= 8:
                        break
            new_artists_count = sum(1 for k in month_artist_ids if k not in seen_artists_before)
        else:
            new_artists_count = unique_artists

        # Top Genres weighted by plays
        genre_weights = Counter()
        for a in sorted_artists:
            cached = artist_cache.get(a["id"], {})
            for g in cached.get("genres") or []:
                g_norm = str(g).strip().lower()
                if g_norm:
                    genre_weights[g_norm] += a["plays"]

        total_genre_weight = sum(genre_weights.values())
        top_genres = [
            {
                "genre": g,
                "label": format_genre_label(g),
                "weight": w,
                "pct": round((w / total_genre_weight) * 100, 1) if total_genre_weight else 0.0,
            }
            for g, w in genre_weights.most_common(8)
        ]

        # Weekday distribution
        weekday_distribution = [
            {
                "key": WEEKDAY_KEYS[i],
                "label": WEEKDAY_LABELS[i],
                "plays": weekday_counts[i],
                "minutes": round(weekday_ms[i] / 60000),
            }
            for i in range(7)
        ]

        # Daily calendar 1..days_in_month
        daily_calendar = []
        for day_num in range(1, days_in_month + 1):
            dt_day = datetime(year, month_num, day_num)
            slot = daily_data[day_num]
            top_tr = slot["tracks"].most_common(1)[0][0] if slot["tracks"] else None
            daily_calendar.append(
                {
                    "date": dt_day.strftime("%Y-%m-%d"),
                    "day": day_num,
                    "weekday": dt_day.weekday(),
                    "weekday_label": WEEKDAY_LABELS[dt_day.weekday()],
                    "plays": slot["plays"],
                    "minutes": round(slot["ms"] / 60000),
                    "top_track": top_tr,
                }
            )

        # Delta vs prev month
        delta_vs_prev = None
        if prev_summary and prev_month_info:
            delta_vs_prev = {
                "prev_month": prev_month_info["month"],
                "prev_label": prev_month_info["label"],
                "plays_diff": total_plays - prev_summary["total_plays"],
                "plays_pct": pct_diff(total_plays, prev_summary["total_plays"]),
                "minutes_diff": total_minutes - prev_summary["total_minutes"],
                "minutes_pct": pct_diff(total_minutes, prev_summary["total_minutes"]),
                "new_artists_count": new_artists_count,
            }

        # Preserve or attach spotify_short_term and medium_term snapshot
        short_term_block = None
        if month_key == latest_month_key and current_short_term:
            short_term_block = current_short_term
        elif existing_report.get("spotify_short_term"):
            short_term_block = existing_report["spotify_short_term"]

        medium_snap = historical_top_snapshots.get(month_key) or existing_report.get(
            "spotify_medium_term_snapshot"
        )

        summary_obj = {
            "total_plays": total_plays,
            "total_ms": total_ms,
            "total_minutes": total_minutes,
            "total_hours": total_hours,
            "unique_tracks": unique_tracks,
            "unique_artists": unique_artists,
            "unique_albums": unique_albums,
            "active_days": active_days,
            "longest_streak_days": streak_days,
            "avg_minutes_per_active_day": avg_min_active,
            "peak_day": peak_day,
            "peak_hour": peak_hour,
            "periods": periods,
            "dominant_period": dominant_period,
            "repeat_ratio": repeat_ratio,
            "personality_tag": personality_tag,
            "personality_subtitle": personality_subtitle,
            "delta_vs_prev": delta_vs_prev,
        }

        report = {
            "month": month_key,
            "year": year,
            "month_number": month_num,
            "label": label,
            "short_label": short_label,
            "updated_at": datetime.now(timezone.utc).isoformat(),
            "is_current_month": month_key == latest_month_key,
            "coverage": {
                "first_play_brt": first_play_brt.isoformat() if first_play_brt else None,
                "last_play_brt": last_play_brt.isoformat() if last_play_brt else None,
                "days_in_month": days_in_month,
                "active_days": active_days,
            },
            "summary": summary_obj,
            "top_tracks": top_tracks,
            "top_artists": top_artists,
            "top_albums": top_albums,
            "obsession": obsession,
            "new_discoveries": new_discoveries,
            "top_genres": top_genres,
            "hourly_distribution": hourly,
            "weekday_distribution": weekday_distribution,
            "daily_calendar": daily_calendar,
            "spotify_short_term": short_term_block,
            "spotify_medium_term_snapshot": medium_snap,
        }

        save_json(monthly_dir / f"{month_key}.json", report, indent=2)

        top_artist_head = top_artists[0] if top_artists else {}
        top_track_head = top_tracks[0] if top_tracks else {}
        index_months.append(
            {
                "month": month_key,
                "label": label,
                "short_label": short_label,
                "is_current_month": month_key == latest_month_key,
                "total_plays": total_plays,
                "total_minutes": total_minutes,
                "total_hours": total_hours,
                "unique_artists": unique_artists,
                "unique_tracks": unique_tracks,
                "active_days": active_days,
                "dominant_period": dominant_period,
                "personality_tag": personality_tag,
                "top_artist": {
                    "name": top_artist_head.get("name"),
                    "image": top_artist_head.get("image"),
                    "plays": top_artist_head.get("plays", 0),
                },
                "top_track": {
                    "name": top_track_head.get("name"),
                    "artist_names": top_track_head.get("artist_names"),
                    "album_image": (top_track_head.get("album") or {}).get("image"),
                    "plays": top_track_head.get("plays", 0),
                },
                "has_short_term": bool(short_term_block),
            }
        )

        seen_artists_before.update(month_artist_ids)
        prev_summary = summary_obj
        prev_month_info = {"month": month_key, "label": label}
        prev_track_ranks = curr_track_ranks
        prev_artist_ranks = curr_artist_ranks

    index_months_desc = list(reversed(index_months))

    # Gera relatório consolidado "Todos os Tempos" (all_time.json)
    all_time_report = build_all_time_report(
        all_plays_global,
        index_months,
        artist_cache,
        monthly_dir,
        current_long_term=current_long_term,
    )

    # Gera relatórios anuais consolidados (year_YYYY.json)
    years_index = build_yearly_reports(
        all_plays_global,
        index_months,
        artist_cache,
        monthly_dir,
    )

    all_time_top_artist = (
        all_time_report["top_artists"][0]
        if all_time_report and all_time_report.get("top_artists")
        else {}
    )
    all_time_top_track = (
        all_time_report["top_tracks"][0]
        if all_time_report and all_time_report.get("top_tracks")
        else {}
    )
    all_time_top_album = (
        all_time_report["top_albums"][0]
        if all_time_report and all_time_report.get("top_albums")
        else {}
    )

    index_payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "default_month": index_months_desc[0]["month"] if index_months_desc else None,
        "has_all_time": bool(all_time_report),
        "all_time": {
            "total_plays": all_time_plays,
            "total_minutes": round(all_time_ms / 60000),
            "total_hours": round(all_time_ms / 3600000, 1),
            "unique_artists": len(all_time_artists),
            "unique_tracks": len(all_time_tracks),
            "unique_albums": (all_time_report.get("summary") or {}).get("unique_albums", 0)
            if all_time_report
            else 0,
            "months_count": len(index_months_desc),
            "first_month": index_months[0]["month"] if index_months else None,
            "last_month": index_months[-1]["month"] if index_months else None,
            "has_spotify_long_term": bool(
                all_time_report and all_time_report.get("spotify_long_term")
            ),
            "top_artist": {
                "name": all_time_top_artist.get("name"),
                "image": all_time_top_artist.get("image"),
                "plays": all_time_top_artist.get("plays", 0),
            },
            "top_track": {
                "name": all_time_top_track.get("name"),
                "artist_names": all_time_top_track.get("artist_names"),
                "album_image": (all_time_top_track.get("album") or {}).get("image"),
                "plays": all_time_top_track.get("plays", 0),
            },
            "top_album": {
                "name": all_time_top_album.get("name"),
                "artist_name": all_time_top_album.get("artist_name"),
                "image": all_time_top_album.get("image"),
                "plays": all_time_top_album.get("plays", 0),
            },
        },
        "years": years_index,
        "months": index_months_desc,
    }
    save_json(monthly_dir / "index.json", index_payload, indent=2)
    return index_payload


def _build_aggregated_report(
    all_plays,
    index_months,
    artist_cache,
    scope_key="all_time",
    year_num=None,
    long_term_block=None,
):
    """Constrói relatório consolidado para Todos os Tempos ou para um ano específico."""
    if not all_plays:
        return None

    dedup = {}
    for p in all_plays:
        dedup[(p["played_at"], p["id"])] = p
    plays = sorted(
        dedup.values(),
        key=lambda x: (parse_iso(x["played_at"]), x["id"]),
    )

    total_plays = len(plays)
    total_ms = 0
    hourly = [0] * 24
    weekday_counts = [0] * 7
    weekday_ms = [0] * 7
    period_counts = Counter()
    date_agg = {}
    quarter_agg = {
        1: {"key": "Q1", "label": "Jan–Mar (Q1)", "plays": 0, "ms": 0},
        2: {"key": "Q2", "label": "Abr–Jun (Q2)", "plays": 0, "ms": 0},
        3: {"key": "Q3", "label": "Jul–Set (Q3)", "plays": 0, "ms": 0},
        4: {"key": "Q4", "label": "Out–Dez (Q4)", "plays": 0, "ms": 0},
    }

    track_agg = {}
    artist_agg = {}
    album_agg = {}
    artist_album_fallback_img = defaultdict(Counter)

    first_play_brt = None
    last_play_brt = None

    for p in plays:
        dt_brt = parse_iso(p["played_at"]).astimezone(BRT)
        if first_play_brt is None or dt_brt < first_play_brt:
            first_play_brt = dt_brt
        if last_play_brt is None or dt_brt > last_play_brt:
            last_play_brt = dt_brt

        dur = p["duration_ms"]
        total_ms += dur
        hour = dt_brt.hour
        wday = dt_brt.weekday()
        date_str = dt_brt.strftime("%Y-%m-%d")

        hourly[hour] += 1
        weekday_counts[wday] += 1
        weekday_ms[wday] += dur
        period_counts[hour_to_period(hour)] += 1

        q_idx = (dt_brt.month - 1) // 3 + 1
        quarter_agg[q_idx]["plays"] += 1
        quarter_agg[q_idx]["ms"] += dur

        if date_str not in date_agg:
            date_agg[date_str] = {
                "date": date_str,
                "day": dt_brt.day,
                "month": dt_brt.month,
                "year": dt_brt.year,
                "weekday": wday,
                "weekday_label": WEEKDAY_LABELS[wday],
                "plays": 0,
                "ms": 0,
                "tracks": Counter(),
            }
        d_slot = date_agg[date_str]
        d_slot["plays"] += 1
        d_slot["ms"] += dur
        d_slot["tracks"][p["name"]] += 1

        tid = p["id"]
        if tid not in track_agg:
            track_agg[tid] = {
                "id": tid,
                "name": p["name"],
                "url": p.get("url"),
                "artists": p["artists"],
                "album": dict(p["album"]),
                "duration_ms": dur,
                "plays": 0,
                "total_ms": 0,
                "day_counts": Counter(),
            }
        t_rec = track_agg[tid]
        t_rec["plays"] += 1
        t_rec["total_ms"] += dur
        t_rec["day_counts"][date_str] += 1
        if not t_rec["album"].get("image") and p["album"].get("image"):
            t_rec["album"]["image"] = p["album"]["image"]

        album_img = p["album"].get("image")
        primary_artist = p["artists"][0]["name"] if p["artists"] else "Artista desconhecido"
        album_key = (p["album"]["name"], primary_artist)
        if album_key not in album_agg:
            album_agg[album_key] = {
                "name": p["album"]["name"],
                "artist_name": primary_artist,
                "image": album_img,
                "url": p.get("url"),
                "plays": 0,
                "total_ms": 0,
                "tracks": set(),
                "track_counts": Counter(),
            }
        al_rec = album_agg[album_key]
        al_rec["plays"] += 1
        al_rec["total_ms"] += dur
        al_rec["tracks"].add(tid)
        al_rec["track_counts"][p["name"]] += 1
        if not al_rec["image"] and album_img:
            al_rec["image"] = album_img

        for art in p["artists"]:
            aid = art.get("id") or f"name:{art['name']}"
            if aid not in artist_agg:
                artist_agg[aid] = {
                    "id": art.get("id") or aid,
                    "key": aid,
                    "name": art["name"],
                    "url": art.get("url"),
                    "plays": 0,
                    "total_ms": 0,
                    "tracks": set(),
                    "track_counts": Counter(),
                }
            ar_rec = artist_agg[aid]
            ar_rec["plays"] += 1
            ar_rec["total_ms"] += dur
            ar_rec["tracks"].add(tid)
            ar_rec["track_counts"][p["name"]] += 1
            if album_img:
                artist_album_fallback_img[aid][album_img] += 1

    total_minutes = round(total_ms / 60000)
    total_hours = round(total_ms / 3600000, 1)
    unique_tracks = len(track_agg)
    unique_artists = len(artist_agg)
    unique_albums = len(album_agg)

    active_days = len(date_agg)
    total_days_span = (
        (last_play_brt.date() - first_play_brt.date()).days + 1
        if first_play_brt and last_play_brt
        else active_days
    )
    streak_days = longest_consecutive_date_streak(date_agg.keys())
    avg_min_active = round((total_ms / 60000) / active_days, 1) if active_days else 0.0

    peak_date_slot = max(
        date_agg.values(),
        key=lambda d: (d["plays"], d["ms"]),
    )
    peak_day = {
        "date": peak_date_slot["date"],
        "day": peak_date_slot["day"],
        "month": peak_date_slot["month"],
        "year": peak_date_slot["year"],
        "weekday_label": peak_date_slot["weekday_label"],
        "plays": peak_date_slot["plays"],
        "minutes": round(peak_date_slot["ms"] / 60000),
        "top_track": peak_date_slot["tracks"].most_common(1)[0][0]
        if peak_date_slot["tracks"]
        else None,
    }

    peak_month_info = (
        max(index_months, key=lambda m: (m["total_minutes"], m["total_plays"]))
        if index_months
        else None
    )
    peak_month = (
        {
            "month": peak_month_info["month"],
            "label": peak_month_info["label"],
            "short_label": peak_month_info["short_label"],
            "plays": peak_month_info["total_plays"],
            "minutes": peak_month_info["total_minutes"],
            "hours": peak_month_info["total_hours"],
        }
        if peak_month_info
        else None
    )

    peak_hour_idx = max(range(24), key=lambda h: hourly[h])
    peak_hour_period_key = hour_to_period(peak_hour_idx)
    peak_hour = {
        "hour": peak_hour_idx,
        "label": f"{peak_hour_idx:02d}h",
        "period": PERIOD_META[peak_hour_period_key][0],
        "plays": hourly[peak_hour_idx],
    }

    periods = {}
    for pkey, (plabel, _) in PERIOD_META.items():
        cnt = period_counts.get(pkey, 0)
        periods[pkey] = {
            "label": plabel,
            "plays": cnt,
            "pct": round((cnt / total_plays) * 100, 1) if total_plays else 0.0,
        }
    dominant_period = max(PERIOD_META.keys(), key=lambda k: period_counts.get(k, 0))
    repeat_ratio = round(total_plays / max(unique_tracks, 1), 2)
    personality_tag, _ = build_personality(
        dominant_period, peak_hour_idx, repeat_ratio, unique_artists, total_plays
    )
    first_lbl = index_months[0]["short_label"] if index_months else ""
    last_lbl = index_months[-1]["short_label"] if index_months else ""
    is_yearly = year_num is not None
    if is_yearly:
        personality_subtitle = (
            f"Retrospectiva anual {year_num} ({first_lbl} a {last_lbl}): "
            f"{total_hours}h ouvidas em {active_days} dias ativos, somando "
            f"{unique_artists} artistas, {unique_tracks} músicas e {unique_albums} álbuns."
        )
    else:
        personality_subtitle = (
            f"Seu acervo completo acumulado ({first_lbl} a {last_lbl}): "
            f"{total_hours}h ouvidas em {active_days} dias ativos, somando "
            f"{unique_artists} artistas, {unique_tracks} músicas e {unique_albums} álbuns."
        )

    sorted_tracks = sorted(
        track_agg.values(),
        key=lambda x: (-x["plays"], -x["total_ms"], x["name"].lower()),
    )
    top_tracks = []
    for idx, t in enumerate(sorted_tracks[:50]):
        artist_names = ", ".join(a["name"] for a in t["artists"]) or "Artista desconhecido"
        top_tracks.append(
            {
                "rank": idx + 1,
                "prev_rank": None,
                "rank_delta": "same",
                "id": t["id"],
                "name": t["name"],
                "url": t["url"],
                "artists": t["artists"],
                "artist_names": artist_names,
                "album": t["album"],
                "duration_ms": t["duration_ms"],
                "plays": t["plays"],
                "minutes": round(t["total_ms"] / 60000),
                "share_pct": round((t["plays"] / total_plays) * 100, 1) if total_plays else 0.0,
            }
        )

    sorted_artists = sorted(
        artist_agg.values(),
        key=lambda x: (-x["plays"], -x["total_ms"], x["name"].lower()),
    )
    top_artists = []
    for idx, a in enumerate(sorted_artists[:50]):
        cached = artist_cache.get(a["id"], {})
        image = cached.get("image")
        if not image and artist_album_fallback_img.get(a["key"]):
            image = artist_album_fallback_img[a["key"]].most_common(1)[0][0]
        genres = cached.get("genres") or []
        top_track_name = (
            a["track_counts"].most_common(1)[0][0] if a["track_counts"] else None
        )
        top_artists.append(
            {
                "rank": idx + 1,
                "prev_rank": None,
                "rank_delta": "same",
                "id": a["id"],
                "name": a["name"],
                "url": a["url"],
                "image": image,
                "genres": genres,
                "plays": a["plays"],
                "minutes": round(a["total_ms"] / 60000),
                "unique_tracks": len(a["tracks"]),
                "share_pct": round((a["plays"] / total_plays) * 100, 1) if total_plays else 0.0,
                "top_track_name": top_track_name,
            }
        )

    sorted_albums = sorted(
        album_agg.values(),
        key=lambda x: (-x["plays"], -x["total_ms"], x["name"].lower()),
    )
    top_albums = [
        {
            "rank": idx + 1,
            "name": al["name"],
            "artist_name": al["artist_name"],
            "image": al["image"],
            "url": al.get("url"),
            "plays": al["plays"],
            "minutes": round(al["total_ms"] / 60000),
            "unique_tracks": len(al["tracks"]),
            "top_track_name": al["track_counts"].most_common(1)[0][0] if al["track_counts"] else None,
            "share_pct": round((al["plays"] / total_plays) * 100, 1) if total_plays else 0.0,
        }
        for idx, al in enumerate(sorted_albums[:20])
    ]

    top1 = sorted_tracks[0]
    max_day_date, max_day_plays = top1["day_counts"].most_common(1)[0]
    obsession = {
        "id": top1["id"],
        "name": top1["name"],
        "artist_names": ", ".join(a["name"] for a in top1["artists"]) or "Artista",
        "album_name": top1["album"].get("name"),
        "album_image": top1["album"].get("image"),
        "url": top1.get("url"),
        "plays": top1["plays"],
        "minutes": round(top1["total_ms"] / 60000),
        "max_day_date": max_day_date,
        "max_day_plays": max_day_plays,
    }

    genre_weights = Counter()
    for a in sorted_artists:
        cached = artist_cache.get(a["id"], {})
        for g in cached.get("genres") or []:
            g_norm = str(g).strip().lower()
            if g_norm:
                genre_weights[g_norm] += a["plays"]
    total_genre_weight = sum(genre_weights.values())
    top_genres = [
        {
            "genre": g,
            "label": format_genre_label(g),
            "weight": w,
            "pct": round((w / total_genre_weight) * 100, 1) if total_genre_weight else 0.0,
        }
        for g, w in genre_weights.most_common(10)
    ]

    weekday_distribution = [
        {
            "key": WEEKDAY_KEYS[i],
            "label": WEEKDAY_LABELS[i],
            "plays": weekday_counts[i],
            "minutes": round(weekday_ms[i] / 60000),
        }
        for i in range(7)
    ]

    quarters = [
        {
            "key": q["key"],
            "label": q["label"],
            "plays": q["plays"],
            "minutes": round(q["ms"] / 60000),
            "hours": round(q["ms"] / 3600000, 1),
            "pct": round((q["plays"] / total_plays) * 100, 1) if total_plays else 0.0,
        }
        for q in quarter_agg.values()
    ]

    achievements = [
        {
            "icon": "🏆",
            "title": f"Ano {year_num} Histórico" if is_yearly else "Acervo Lendário",
            "value": f"{total_hours}h ouvidas",
            "desc": f"{total_plays:,} plays em {len(index_months)} meses".replace(",", "."),
            "tier": "gold",
        },
        {
            "icon": "👑",
            "title": "Reinado Absoluto",
            "value": top_artists[0]["name"] if top_artists else "—",
            "desc": f"{top_artists[0]['plays']} plays · {top_artists[0]['minutes']} min"
            if top_artists
            else "—",
            "tier": "gold",
        },
        {
            "icon": "🔥",
            "title": "Sequência Máxima",
            "value": f"{streak_days} dias seguidos",
            "desc": f"{active_days} dias ativos no total",
            "tier": "gold" if streak_days >= 30 else "green",
        },
        {
            "icon": "🧭",
            "title": "Explorador Total",
            "value": f"{unique_artists:,} artistas".replace(",", "."),
            "desc": f"{unique_tracks:,} músicas · {unique_albums:,} álbuns".replace(",", "."),
            "tier": "green",
        },
        {
            "icon": "⚡",
            "title": "Dia Mais Intenso",
            "value": f"{peak_day['minutes']} min",
            "desc": f"{peak_day['plays']} plays em {peak_day['day']:02d}/{peak_day['month']:02d}/{peak_day['year']}",
            "tier": "green",
        },
        {
            "icon": "🌙",
            "title": "Turno Favorito",
            "value": periods[dominant_period]["label"],
            "desc": f"{periods[dominant_period]['pct']}% das execuções · pico {peak_hour['label']}",
            "tier": "green",
        },
    ]

    return {
        "month": scope_key,
        "is_all_time": not is_yearly,
        "isAllTime": not is_yearly,
        "is_yearly": is_yearly,
        "isYearly": is_yearly,
        "year": year_num if is_yearly else (last_play_brt.year if last_play_brt else datetime.now(BRT).year),
        "month_number": 0,
        "label": f"Retrospectiva {year_num}" if is_yearly else "Todos os Tempos",
        "short_label": f"ANO {year_num}" if is_yearly else "ALL-TIME",
        "edition_tag": (
            f"ANUÁRIO {year_num} · {first_lbl}–{last_lbl}"
            if is_yearly and first_lbl
            else (f"ANUÁRIO {year_num}" if is_yearly else (f"TODOS OS TEMPOS · {first_lbl}–{last_lbl}" if first_lbl else "TODOS OS TEMPOS"))
        ),
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "is_current_month": False,
        "coverage": {
            "first_play_brt": first_play_brt.isoformat() if first_play_brt else None,
            "last_play_brt": last_play_brt.isoformat() if last_play_brt else None,
            "days_in_month": total_days_span,
            "active_days": active_days,
            "months_count": len(index_months),
        },
        "summary": {
            "total_plays": total_plays,
            "total_ms": total_ms,
            "total_minutes": total_minutes,
            "total_hours": total_hours,
            "unique_tracks": unique_tracks,
            "unique_artists": unique_artists,
            "unique_albums": unique_albums,
            "active_days": active_days,
            "longest_streak_days": streak_days,
            "avg_minutes_per_active_day": avg_min_active,
            "peak_day": peak_day,
            "peak_month": peak_month,
            "peak_hour": peak_hour,
            "periods": periods,
            "dominant_period": dominant_period,
            "repeat_ratio": repeat_ratio,
            "personality_tag": personality_tag,
            "personality_subtitle": personality_subtitle,
            "delta_vs_prev": None,
            "months_count": len(index_months),
        },
        "top_tracks": top_tracks,
        "top_artists": top_artists,
        "top_albums": top_albums,
        "obsession": obsession,
        "new_discoveries": [],
        "top_genres": top_genres,
        "hourly_distribution": hourly,
        "weekday_distribution": weekday_distribution,
        "quarters": quarters,
        "monthly_breakdown": index_months,
        "daily_calendar": [],
        "achievements": achievements,
        "spotify_short_term": None,
        "spotify_long_term": long_term_block,
    }


def build_all_time_report(
    all_plays,
    index_months,
    artist_cache,
    monthly_dir,
    current_long_term=None,
):
    if not all_plays:
        return None
    existing_all_time = load_json_safe(monthly_dir / "all_time.json", {})
    if not isinstance(existing_all_time, dict):
        existing_all_time = {}
    long_term_block = current_long_term or existing_all_time.get("spotify_long_term")
    all_time_report = _build_aggregated_report(
        all_plays,
        index_months,
        artist_cache,
        scope_key="all_time",
        year_num=None,
        long_term_block=long_term_block,
    )
    save_json(monthly_dir / "all_time.json", all_time_report, indent=2)
    return all_time_report


def build_yearly_reports(
    all_plays,
    index_months,
    artist_cache,
    monthly_dir,
):
    if not all_plays:
        return []
    plays_by_year = defaultdict(list)
    for p in all_plays:
        dt_brt = parse_iso(p["played_at"]).astimezone(BRT)
        plays_by_year[dt_brt.year].append(p)

    months_by_year = defaultdict(list)
    for m in index_months:
        try:
            yr = int(str(m["month"])[:4])
            months_by_year[yr].append(m)
        except Exception:
            continue

    years_index = []
    for yr in sorted(plays_by_year.keys(), reverse=True):
        yr_plays = plays_by_year[yr]
        yr_months = months_by_year.get(yr, [])
        scope_key = f"year_{yr}"
        report = _build_aggregated_report(
            yr_plays,
            yr_months,
            artist_cache,
            scope_key=scope_key,
            year_num=yr,
            long_term_block=None,
        )
        if not report:
            continue
        save_json(monthly_dir / f"{scope_key}.json", report, indent=2)
        summary = report["summary"]
        top_art = report["top_artists"][0] if report["top_artists"] else {}
        top_trk = report["top_tracks"][0] if report["top_tracks"] else {}
        top_alb = report["top_albums"][0] if report["top_albums"] else {}
        years_index.append(
            {
                "key": scope_key,
                "year": yr,
                "label": f"Ano {yr}",
                "short_label": f"ANO {yr}",
                "total_plays": summary["total_plays"],
                "total_minutes": summary["total_minutes"],
                "total_hours": summary["total_hours"],
                "unique_artists": summary["unique_artists"],
                "unique_tracks": summary["unique_tracks"],
                "unique_albums": summary["unique_albums"],
                "active_days": summary["active_days"],
                "months_count": len(yr_months),
                "top_artist": {
                    "name": top_art.get("name"),
                    "image": top_art.get("image"),
                    "plays": top_art.get("plays", 0),
                },
                "top_track": {
                    "name": top_trk.get("name"),
                    "artist_names": top_trk.get("artist_names"),
                    "album_image": (top_trk.get("album") or {}).get("image"),
                    "plays": top_trk.get("plays", 0),
                },
                "top_album": {
                    "name": top_alb.get("name"),
                    "artist_name": top_alb.get("artist_name"),
                    "image": top_alb.get("image"),
                    "plays": top_alb.get("plays", 0),
                },
            }
        )
    return years_index

