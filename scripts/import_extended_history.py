import json
import sys
import zipfile
from collections import defaultdict
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from monthly_engine import (  # noqa: E402
    BRT,
    build_all_monthly_reports,
    load_json_safe,
    normalize_play_item,
    parse_iso,
    save_json,
)

PLAYS_DIR = REPO_ROOT / "spotify" / "plays"
MONTHLY_DIR = REPO_ROOT / "spotify" / "monthly"
ARTIST_CACHE_PATH = REPO_ROOT / "spotify" / "artist_cache.json"
DATA_JSON_PATH = REPO_ROOT / "spotify" / "data.json"


def build_local_metadata_caches(artist_cache):
    """Build track, album image, and artist-by-name caches from existing repo data."""
    track_cache = {}
    album_img_cache = {}
    artist_name_cache = {}

    for aid, info in (artist_cache or {}).items():
        if isinstance(info, dict) and info.get("name"):
            key = info["name"].strip().lower()
            if key not in artist_name_cache:
                artist_name_cache[key] = {
                    "id": info.get("id") or aid,
                    "name": info["name"],
                    "url": info.get("url"),
                }

    def ingest_track(item):
        if not isinstance(item, dict):
            return
        tid = item.get("id")
        if not tid:
            return
        artists = []
        for a in item.get("artists") or []:
            if isinstance(a, dict) and a.get("name"):
                art_obj = {
                    "id": a.get("id"),
                    "name": a.get("name"),
                    "url": a.get("url"),
                }
                artists.append(art_obj)
                akey = a["name"].strip().lower()
                if akey not in artist_name_cache and a.get("id"):
                    artist_name_cache[akey] = art_obj

        album = item.get("album") or {}
        album_name = album.get("name")
        album_image = album.get("image")

        if tid not in track_cache or (not track_cache[tid]["album_image"] and album_image):
            track_cache[tid] = {
                "artists": artists,
                "album_name": album_name,
                "album_image": album_image,
            }

        if album_name and album_image and artists:
            album_img_cache[(album_name.strip().lower(), artists[0]["name"].strip().lower())] = album_image

    for play_file in sorted(PLAYS_DIR.glob("????-??.json")):
        plays = load_json_safe(play_file, [])
        if isinstance(plays, list):
            for p in plays:
                ingest_track(p)

    data_json = load_json_safe(DATA_JSON_PATH, {})
    if isinstance(data_json, dict):
        for t in data_json.get("recently_played") or []:
            ingest_track(t)
        for t in data_json.get("top_tracks") or []:
            ingest_track(t)

    return track_cache, album_img_cache, artist_name_cache


def import_zip(zip_path, min_ms=30000):
    zip_path = Path(zip_path)
    if not zip_path.exists():
        raise FileNotFoundError(f"Arquivo não encontrado: {zip_path}")

    artist_cache = load_json_safe(ARTIST_CACHE_PATH, {})
    track_cache, album_img_cache, artist_name_cache = build_local_metadata_caches(artist_cache)

    by_month = defaultdict(list)
    stats = {"total": 0, "skipped_non_track": 0, "skipped_short": 0, "imported_candidates": 0}

    with zipfile.ZipFile(zip_path, "r") as zf:
        audio_files = sorted(
            n for n in zf.namelist()
            if n.endswith(".json") and "Streaming_History_Audio" in n
        )
        print(f"Arquivos de áudio encontrados no zip: {len(audio_files)}")
        for name in audio_files:
            entries = json.loads(zf.read(name).decode("utf-8"))
            for entry in entries:
                stats["total"] += 1
                uri = entry.get("spotify_track_uri") or ""
                if not uri.startswith("spotify:track:"):
                    stats["skipped_non_track"] += 1
                    continue

                ms_played = int(entry.get("ms_played") or 0)
                if ms_played < min_ms:
                    stats["skipped_short"] += 1
                    continue

                ts = entry.get("ts")
                dt = parse_iso(ts)
                if not dt:
                    continue

                track_id = uri.split(":")[-1]
                track_name = entry.get("master_metadata_track_name") or "Faixa sem nome"
                artist_name = entry.get("master_metadata_album_artist_name") or "Artista desconhecido"
                album_name = entry.get("master_metadata_album_album_name") or "Álbum desconhecido"

                cached_track = track_cache.get(track_id)
                if cached_track and cached_track["artists"]:
                    artists = cached_track["artists"]
                else:
                    cached_art = artist_name_cache.get(artist_name.strip().lower())
                    if cached_art:
                        artists = [cached_art]
                    else:
                        artists = [{"id": None, "name": artist_name, "url": None}]

                album_image = None
                if cached_track and cached_track["album_image"]:
                    album_image = cached_track["album_image"]
                else:
                    album_image = album_img_cache.get(
                        (album_name.strip().lower(), artist_name.strip().lower())
                    )

                play_obj = {
                    "id": track_id,
                    "name": track_name,
                    "url": f"https://open.spotify.com/track/{track_id}",
                    "artists": artists,
                    "album": {
                        "name": album_name,
                        "image": album_image,
                    },
                    "duration_ms": ms_played,
                    "played_at": ts,
                }

                month_key = dt.astimezone(BRT).strftime("%Y-%m")
                by_month[month_key].append(play_obj)
                stats["imported_candidates"] += 1

    print(
        f"Lidos: {stats['total']} | Não-música: {stats['skipped_non_track']} | "
        f"< {min_ms // 1000}s (skips): {stats['skipped_short']} | "
        f"Válidos (>= {min_ms // 1000}s): {stats['imported_candidates']}"
    )

    added_total = 0
    for month_key, new_items in sorted(by_month.items()):
        month_file = PLAYS_DIR / f"{month_key}.json"
        existing = load_json_safe(month_file, [])
        if not isinstance(existing, list):
            existing = []

        existing_ts_by_id = defaultdict(list)
        normalized_existing = []
        for item in existing:
            norm = normalize_play_item(item)
            if not norm:
                continue
            normalized_existing.append(norm)
            dt_e = parse_iso(norm["played_at"])
            if dt_e:
                existing_ts_by_id[norm["id"]].append(dt_e.timestamp())

        added_month = 0
        seen_new = set()
        for item in new_items:
            norm = normalize_play_item(item)
            if not norm:
                continue
            dt_n = parse_iso(norm["played_at"])
            ts_n = dt_n.timestamp()

            # Avoid duplicating plays already captured by Spotify recently_played API
            if any(abs(ts_n - ts_e) <= 10 for ts_e in existing_ts_by_id.get(norm["id"], [])):
                continue

            dedup_key = (norm["played_at"], norm["id"])
            if dedup_key in seen_new:
                continue
            seen_new.add(dedup_key)

            normalized_existing.append(norm)
            existing_ts_by_id[norm["id"]].append(ts_n)
            added_month += 1

        normalized_existing.sort(key=lambda x: (parse_iso(x["played_at"]), x["id"]))
        save_json(month_file, normalized_existing, indent=2)
        added_total += added_month
        print(f"  {month_key}: +{added_month} novas (total no mês: {len(normalized_existing)})")

    print(f"\nTotal de reproduções adicionadas: {added_total}")
    print("Regerando relatórios mensais...")
    index_payload = build_all_monthly_reports(PLAYS_DIR, MONTHLY_DIR, artist_cache)

    all_time = index_payload.get("all_time", {})
    print(
        f"\nTOTAL ACUMULADO: {all_time.get('total_plays', 0)} plays | "
        f"{all_time.get('total_minutes', 0)} min ({all_time.get('total_hours', 0)} h) | "
        f"{all_time.get('unique_artists', 0)} artistas | {all_time.get('unique_tracks', 0)} faixas | "
        f"{all_time.get('months_count', 0)} meses ({all_time.get('first_month')} a {all_time.get('last_month')})"
    )


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python import_extended_history.py <caminho_do_zip>")
        sys.exit(1)
    import_zip(sys.argv[1])
