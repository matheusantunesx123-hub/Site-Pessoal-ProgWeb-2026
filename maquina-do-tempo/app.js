(function () {
  "use strict";

  const DATA_BASE = "../spotify/monthly";
  const HANDLE_STORAGE_KEY = "spotify_time_machine_handle_v1";
  const UI_THEME_STORAGE_KEY = "spotify_time_machine_ui_theme_v1";
  const UI_SHAPE_STORAGE_KEY = "spotify_time_machine_ui_shape_v1";

  const UI_THEME_META = {
    obsidian: { color: "#0D0F0E", barAccent: "#1ED760", barAmber: "#E89B3C", muted: "#A6ADA8", ink: "#F4F1EA", barIdle: "#2D4235" },
    editorial: { color: "#F6F2E8", barAccent: "#15803D", barAmber: "#B45309", muted: "#5C5852", ink: "#181715", barIdle: "#C9C0B0" },
    aurarose: { color: "#FFF5F8", barAccent: "#DB2777", barAmber: "#EA580C", muted: "#844C66", ink: "#3B1528", barIdle: "#F5C6D8" },
    matcha: { color: "#F3F6ED", barAccent: "#4D7C0F", barAmber: "#B45309", muted: "#566B4F", ink: "#1D2C19", barIdle: "#CAD9B8" },
    lilac: { color: "#F4F1FF", barAccent: "#7C3AED", barAmber: "#0284C7", muted: "#61528C", ink: "#221840", barIdle: "#D2C6FA" },
    peach: { color: "#FFF4EC", barAccent: "#EA580C", barAmber: "#E11D48", muted: "#8A5643", ink: "#381A10", barIdle: "#F7D0B5" },
    prism: { color: "#080614", barAccent: "#22D3EE", barAmber: "#E879F9", muted: "#C4CEDF", ink: "#F8FAFC", barIdle: "#28224A" },
    ocean: { color: "#070C18", barAccent: "#38BDF8", barAmber: "#F59E0B", muted: "#94A3B8", ink: "#F1F5F9", barIdle: "#1E314F" },
    vinil: { color: "#18100C", barAccent: "#E76F51", barAmber: "#F4A261", muted: "#C4A999", ink: "#FDF6EE", barIdle: "#473026" },
    gold: { color: "#0B0905", barAccent: "#FACC15", barAmber: "#F59E0B", muted: "#B8AE94", ink: "#FAF5E8", barIdle: "#3A311B" },
    espresso: { color: "#F5EFE9", barAccent: "#6F452E", barAmber: "#B4693E", muted: "#6E5245", ink: "#241712", barIdle: "#D6C3B3" },
    champagne: { color: "#F7F4EE", barAccent: "#8C6A36", barAmber: "#A67C3E", muted: "#696054", ink: "#1C1915", barIdle: "#DDD4C3" },
    coquette: { color: "#FDF5F7", barAccent: "#9F1239", barAmber: "#DB2777", muted: "#7C4B59", ink: "#2D1119", barIdle: "#F4CDD8" },
    botanical: { color: "#F3ECE4", barAccent: "#2F5E4E", barAmber: "#C2410C", muted: "#5A6258", ink: "#1D241E", barIdle: "#C7D6CC" },
    nothing: { color: "#0A0A0C", barAccent: "#FF2E2E", barAmber: "#FAFAFA", muted: "#A1A1AA", ink: "#FAFAFA", barIdle: "#2C2C34" },
    cyberhud: { color: "#040812", barAccent: "#B8FF3C", barAmber: "#00F0FF", muted: "#8FA9C7", ink: "#F0F9FF", barIdle: "#18294A" }
  };

  const state = {
    index: null,
    monthCache: new Map(),
    currentMonthKey: null,
    currentReport: null,
    uiTheme: "obsidian",
    uiShape: "organic",
    dataSource: "real", // "real" | "spotify_api"
    rankSearch: "",
    rankSort: "plays", // "plays" | "minutes"
    tracksLimit: 5,
    artistsLimit: 5,
    albumsLimit: 5,
    selectedDay: null,
    exportFormat: "story",
    carouselRatio: "feed",
    exportMode: "poster",
    exportTheme: "prensa",
    exportThemeCat: "all",
    exportCardShape: "default",
    exportFontStyle: "editorial",
    exportFinish: "clean",
    exportSource: "real", // "real" | "spotify_api"
    carouselSlideIdx: 0,
    handle: "@Antuness.matheus",
    customQuote: "",
    showMetrics: true,
    renderToken: 0,
    audio: null,
    audioTrackKey: null
  };

  const els = {};

  function qs(id) {
    return document.getElementById(id);
  }

  function fmtNum(v) {
    return Number(v || 0).toLocaleString("pt-BR");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initialsOf(name) {
    return (name || "S")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0] || "")
      .join("")
      .toUpperCase() || "S";
  }

  function isAllTimeReport(report) {
    return Boolean(report && (report.is_all_time || report.isAllTime || report.month === "all_time"));
  }

  function isYearlyReport(report) {
    return Boolean(report && (report.is_yearly || report.isYearly || String(report.month || "").startsWith("year_")));
  }

  function isAggregateReport(report) {
    return isAllTimeReport(report) || isYearlyReport(report);
  }

  function getPeriodKeys() {
    const keys = [];
    if (state.index && state.index.has_all_time) {
      keys.push("all_time");
    }
    ((state.index && state.index.years) || []).forEach((y) => keys.push(y.key));
    ((state.index && state.index.months) || []).forEach((m) => keys.push(m.month));
    return keys;
  }

  function getUiPalette() {
    return UI_THEME_META[state.uiTheme] || UI_THEME_META.obsidian;
  }

  function applyUiShape(shapeName, persist = true) {
    const key = ["organic", "tech", "default"].includes(shapeName) ? shapeName : "organic";
    state.uiShape = key;
    document.documentElement.setAttribute("data-ui-shape", key);
    if (els.btnUiShape) {
      const labels = {
        organic: "🫧 Orgânico",
        tech: "⚡ Tech HUD",
        default: "📰 Editorial"
      };
      els.btnUiShape.textContent = labels[key] || "🫧 Orgânico";
      els.btnUiShape.classList.toggle("is-active", key !== "default");
      els.btnUiShape.setAttribute("aria-pressed", String(key !== "default"));
    }
    if (persist) {
      try {
        localStorage.setItem(UI_SHAPE_STORAGE_KEY, key);
      } catch (_) {}
    }
  }

  function applyUiTheme(themeName, persist = true) {
    const key = UI_THEME_META[themeName] ? themeName : "obsidian";
    state.uiTheme = key;
    document.documentElement.setAttribute("data-ui-theme", key);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", UI_THEME_META[key].color);
    if (els.uiThemeSwitcher) {
      els.uiThemeSwitcher.querySelectorAll("[data-ui-theme]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.uiTheme === key);
      });
    }
    if (persist) {
      try {
        localStorage.setItem(UI_THEME_STORAGE_KEY, key);
      } catch (_) {}
    }
    if (state.currentReport) {
      renderRhythm(state.currentReport);
    }
  }

  function createCoverImage(url, altText, fallbackLabel) {
    const wrap = document.createElement("div");
    if (url) {
      const img = document.createElement("img");
      img.crossOrigin = "anonymous";
      img.loading = "eager";
      img.decoding = "async";
      img.alt = altText || fallbackLabel || "Capa do Spotify";
      img.src = url;
      img.addEventListener("error", () => {
        wrap.innerHTML = "";
        const fb = document.createElement("div");
        fb.className = "cover-fallback";
        fb.textContent = initialsOf(fallbackLabel);
        wrap.appendChild(fb);
      });
      wrap.appendChild(img);
    } else {
      const fb = document.createElement("div");
      fb.className = "cover-fallback";
      fb.textContent = initialsOf(fallbackLabel);
      wrap.appendChild(fb);
    }
    return wrap;
  }

  function setStatusBanner(message) {
    if (!message) {
      els.statusBanner.innerHTML = "";
      return;
    }
    els.statusBanner.innerHTML = `<div class="status-alert">${escapeHtml(message)}</div>`;
  }

  async function fetchJson(url) {
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ao carregar ${url}`);
    }
    return res.json();
  }

  async function loadMonthReport(monthKey) {
    if (state.monthCache.has(monthKey)) {
      return state.monthCache.get(monthKey);
    }
    const report = await fetchJson(`${DATA_BASE}/${monthKey}.json`);
    state.monthCache.set(monthKey, report);
    return report;
  }

  function renderArchiveBar() {
    const index = state.index;
    if (!index || !index.all_time) return;
    const at = index.all_time;
    const albumsPart = at.unique_albums ? ` · ${fmtNum(at.unique_albums)} álbuns` : "";
    els.archiveStats.textContent =
      `${fmtNum(at.total_plays)} reproduções · ${fmtNum(at.total_minutes)} min (${at.total_hours} h) · ` +
      `${fmtNum(at.unique_artists)} artistas${albumsPart} · ${at.months_count} meses`;

    els.monthPills.innerHTML = "";

    // Pill especial fixa: Todos os Tempos
    if (index.has_all_time) {
      const atBtn = document.createElement("button");
      atBtn.type = "button";
      atBtn.className = `month-pill is-alltime${state.currentMonthKey === "all_time" ? " is-active" : ""}`;
      atBtn.setAttribute("role", "tab");
      atBtn.setAttribute("aria-selected", state.currentMonthKey === "all_time" ? "true" : "false");
      atBtn.dataset.month = "all_time";

      const lbl = document.createElement("span");
      lbl.className = "month-pill-label";
      lbl.textContent = "🏆 Todos os Tempos";

      const meta = document.createElement("span");
      meta.className = "month-pill-meta";
      meta.textContent = `${fmtNum(at.total_plays)} plays`;

      atBtn.append(lbl, meta);
      atBtn.addEventListener("click", () => selectMonth("all_time"));
      els.monthPills.appendChild(atBtn);
    }

    // Pills especiais: Retrospectivas Anuais
    (index.years || []).forEach((y) => {
      const yBtn = document.createElement("button");
      yBtn.type = "button";
      yBtn.className = `month-pill is-yearly${state.currentMonthKey === y.key ? " is-active" : ""}`;
      yBtn.setAttribute("role", "tab");
      yBtn.setAttribute("aria-selected", state.currentMonthKey === y.key ? "true" : "false");
      yBtn.dataset.month = y.key;

      const lbl = document.createElement("span");
      lbl.className = "month-pill-label";
      lbl.textContent = `📅 Anual ${y.year}`;

      const meta = document.createElement("span");
      meta.className = "month-pill-meta";
      meta.textContent = `${fmtNum(y.total_hours)}h · ${fmtNum(y.total_plays)} plays`;

      yBtn.append(lbl, meta);
      yBtn.addEventListener("click", () => selectMonth(y.key));
      els.monthPills.appendChild(yBtn);
    });

    (index.months || []).forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `month-pill${m.month === state.currentMonthKey ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", m.month === state.currentMonthKey ? "true" : "false");
      btn.dataset.month = m.month;

      const lbl = document.createElement("span");
      lbl.className = "month-pill-label";
      lbl.textContent = m.label;

      const meta = document.createElement("span");
      meta.className = "month-pill-meta";
      meta.textContent = `${fmtNum(m.total_plays)} plays`;

      btn.append(lbl, meta);
      btn.addEventListener("click", () => selectMonth(m.month));
      els.monthPills.appendChild(btn);
    });

    updateStepperButtons();
  }

  function updateStepperButtons() {
    const keys = getPeriodKeys();
    const idx = keys.findIndex((k) => k === state.currentMonthKey);
    // keys[] está em ordem: ["all_time", mais recente, ..., mais antigo]
    els.btnPrevMonth.disabled = idx < 0 || idx >= keys.length - 1;
    els.btnNextMonth.disabled = idx <= 0;
  }

  function getSpotifyApiBlock(report) {
    if (!report) return null;
    return isAllTimeReport(report) ? report.spotify_long_term : report.spotify_short_term;
  }

  function getActiveRankings(report, sourceOverride) {
    const src = sourceOverride || state.dataSource;
    const apiBlock = getSpotifyApiBlock(report);
    if (src === "spotify_api" && apiBlock) {
      return {
        artists: apiBlock.top_artists || [],
        tracks: apiBlock.top_tracks || [],
        albums: apiBlock.top_albums || report.top_albums || [],
        isSpotifyApi: true,
        isLongTerm: isAllTimeReport(report)
      };
    }
    return {
      artists: report.top_artists || [],
      tracks: report.top_tracks || [],
      albums: report.top_albums || [],
      isSpotifyApi: false,
      isLongTerm: false
    };
  }

  function buildExportReport(report) {
    if (!report) return report;
    const view = getActiveRankings(report, state.exportSource);
    if (!view.isSpotifyApi) return report;
    return {
      ...report,
      top_artists: view.artists.length ? view.artists : report.top_artists,
      top_tracks: view.tracks.length ? view.tracks : report.top_tracks,
      top_albums: view.albums.length ? view.albums : report.top_albums
    };
  }

  function renderHero(report) {
    const s = report.summary || {};
    const cov = report.coverage || {};
    const allTime = isAllTimeReport(report);
    const yearly = isYearlyReport(report);
    const agg = allTime || yearly;

    els.editionBadge.textContent = allTime
      ? (report.edition_tag || "TODOS OS TEMPOS · ACERVO COMPLETO")
      : (yearly
        ? (report.edition_tag || `ANUÁRIO ${report.year}`)
        : `EDIÇÃO ${String(report.month_number).padStart(2, "0")}/${report.year}`);
    els.personalityPill.textContent = s.personality_tag || "—";
    els.coverageNote.textContent = agg
      ? `${cov.active_days || s.active_days} dias ativos em ${cov.months_count || s.months_count || 0} meses`
      : `${cov.active_days || s.active_days} de ${cov.days_in_month || 30} dias ativos`;
    els.monthTitle.textContent = allTime
      ? "🏆 Todos os Tempos"
      : (yearly ? `📅 Retrospectiva ${report.year}` : report.label);
    els.personalitySubtitle.textContent = s.personality_subtitle || "";

    // Configura labels da fonte de dados (Histórico Real vs Spotify API)
    const apiBlock = getSpotifyApiBlock(report);
    const hasApi = Boolean(apiBlock);
    els.btnSourceReal.textContent = allTime ? "Acervo Real Completo" : (yearly ? `Acervo ${report.year}` : "Histórico Real");
    els.btnSourceShort.textContent = allTime ? "Top Oficial Spotify (All-Time)" : "Top 4 Semanas (Spotify)";
    els.btnExportShort.textContent = allTime ? "Top Oficial All-Time" : "Top 4 Semanas";
    els.btnSourceShort.title = hasApi
      ? ""
      : (agg
        ? "O Top Oficial All-Time da Spotify API está disponível na aba Todos os Tempos."
        : "Snapshot de 4 semanas disponível para meses sincronizados via Spotify API.");
    els.btnSourceShort.disabled = !hasApi;
    els.btnExportShort.disabled = !hasApi;
    if (!hasApi && state.dataSource === "spotify_api") state.dataSource = "real";
    if (!hasApi && state.exportSource === "spotify_api") state.exportSource = "real";

    els.btnSourceReal.classList.toggle("is-active", state.dataSource === "real");
    els.btnSourceShort.classList.toggle("is-active", state.dataSource === "spotify_api");
    els.ctrlExportSource.querySelectorAll("[data-export-source]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.exportSource === state.exportSource);
    });

    const view = getActiveRankings(report);
    const a1 = view.artists[0];
    const t1 = view.tracks[0];
    const al1 = view.albums[0];
    const scopeSuffix = allTime ? "DE TODOS OS TEMPOS" : (yearly ? `DE ${report.year}` : "DO MÊS");

    renderSpotlightCard(
      els.spotlightArtist,
      view.isSpotifyApi
        ? (view.isLongTerm ? "ARTISTA Nº 1 · SPOTIFY ALL-TIME" : "ARTISTA Nº 1 · TOP 4 SEMANAS")
        : `ARTISTA Nº 1 ${scopeSuffix}`,
      a1 ? a1.name : "—",
      a1
        ? view.isSpotifyApi
          ? ((a1.genres && a1.genres.slice(0, 2).join(" · ")) || "Ranking oficial Spotify")
          : `${fmtNum(a1.plays)} reproduções · ${fmtNum(a1.minutes)} min`
        : "Sem registros",
      a1 && a1.image,
      a1 && a1.url
    );

    renderSpotlightCard(
      els.spotlightTrack,
      view.isSpotifyApi
        ? (view.isLongTerm ? "MÚSICA Nº 1 · SPOTIFY ALL-TIME" : "MÚSICA Nº 1 · TOP 4 SEMANAS")
        : `MÚSICA Nº 1 ${scopeSuffix}`,
      t1 ? t1.name : "—",
      t1
        ? view.isSpotifyApi
          ? (t1.artist_names || "Ranking oficial Spotify")
          : `${t1.artist_names} · ${fmtNum(t1.plays)} plays`
        : "Sem registros",
      t1 && t1.album && t1.album.image,
      t1 && t1.url
    );

    renderSpotlightCard(
      els.spotlightAlbum,
      view.isSpotifyApi
        ? (view.isLongTerm ? "ÁLBUM Nº 1 · SPOTIFY ALL-TIME" : "ÁLBUM Nº 1 · TOP 4 SEMANAS")
        : `ÁLBUM Nº 1 ${scopeSuffix}`,
      al1 ? al1.name : "—",
      al1
        ? al1.plays
          ? `${al1.artist_name} · ${fmtNum(al1.plays)} plays (${fmtNum(al1.minutes)} min)`
          : `${al1.artist_name} · ${al1.unique_tracks || 1} faixas no Top`
        : "Sem registros",
      al1 && al1.image,
      al1 && al1.url
    );

    // KPIs
    els.kpiMinutes.textContent = fmtNum(s.total_minutes);
    const d = s.delta_vs_prev;
    if (!agg && d && d.minutes_pct !== null) {
      const sign = d.minutes_pct >= 0 ? "+" : "";
      const cls = d.minutes_pct >= 0 ? "delta-pos" : "delta-neg";
      els.kpiMinutesSub.innerHTML = `${s.total_hours} h · <span class="${cls}">${sign}${d.minutes_pct}% vs. ${escapeHtml(d.prev_label)}</span>`;
    } else {
      els.kpiMinutesSub.textContent = agg
        ? `${s.total_hours} horas acumuladas (${(s.total_hours / 24).toFixed(1)} dias de música)`
        : `${s.total_hours} horas ouvidas no mês`;
    }

    els.kpiPlays.textContent = fmtNum(s.total_plays);
    if (!agg && d && d.plays_pct !== null) {
      const sign = d.plays_pct >= 0 ? "+" : "";
      const cls = d.plays_pct >= 0 ? "delta-pos" : "delta-neg";
      els.kpiPlaysSub.innerHTML = `${s.avg_minutes_per_active_day} min/dia ativo · <span class="${cls}">${sign}${d.plays_pct}%</span>`;
    } else {
      els.kpiPlaysSub.textContent = `Média de ${s.avg_minutes_per_active_day} min/dia ativo · Repeat ${(s.repeat_ratio || 1).toFixed(2)}x`;
    }

    els.kpiArtists.textContent = fmtNum(s.unique_artists);
    els.kpiArtistsSub.textContent = (!agg && d)
      ? `${fmtNum(d.new_artists_count)} inéditos · ${fmtNum(s.unique_tracks)} faixas · ${fmtNum(s.unique_albums)} álbuns`
      : `${fmtNum(s.unique_tracks)} músicas · ${fmtNum(s.unique_albums)} álbuns únicos`;

    const pd = s.peak_day || {};
    if (agg && s.peak_month) {
      els.kpiPeakLabel.textContent = yearly ? `Mês recorde de ${report.year}` : "Mês recorde do acervo";
      els.kpiPeakDay.textContent = s.peak_month.short_label || s.peak_month.label;
      els.kpiPeakDaySub.textContent = `${fmtNum(s.peak_month.minutes)} min · ${fmtNum(s.peak_month.plays)} plays`;
    } else {
      els.kpiPeakLabel.textContent = "Dia mais musical";
      els.kpiPeakDay.textContent = pd.day
        ? `${String(pd.day).padStart(2, "0")}/${String(pd.month || report.month_number).padStart(2, "0")} (${pd.weekday_label})`
        : "—";
      els.kpiPeakDaySub.textContent = pd.plays
        ? `${fmtNum(pd.plays)} plays · ${fmtNum(pd.minutes)} min`
        : "—";
    }

    renderFunStats(report, view);
  }

  function renderFunStats(report, view) {
    if (!els.funStatsGrid) return;
    const s = report.summary || {};
    const totalHours = Number(s.total_hours || 0);
    const totalPlays = Math.max(1, Number(s.total_plays || 0));
    const moviesEq = Math.max(1, Math.round(totalHours / 2));
    const flightsEq = (totalHours / 9.5).toFixed(1);
    const a1 = (view && view.artists && view.artists[0]) || (report.top_artists || [])[0];
    const t1 = (view && view.tracks && view.tracks[0]) || (report.top_tracks || [])[0];
    const top1Share = a1 && a1.plays ? ((a1.plays / totalPlays) * 100).toFixed(1) : "0.0";
    const top5ArtistsPlays = ((report.top_artists || []).slice(0, 5).reduce((acc, x) => acc + (x.plays || 0), 0));
    const top5Share = ((top5ArtistsPlays / totalPlays) * 100).toFixed(0);
    const avgTracksPerDay = s.active_days ? Math.round(totalPlays / s.active_days) : 0;
    const weekdays = report.weekday_distribution || [];
    const bestWd = weekdays.length
      ? weekdays.reduce((best, cur) => ((cur.plays || 0) > (best.plays || 0) ? cur : best), weekdays[0])
      : null;

    const cards = [
      {
        icon: "🎬",
        tag: "EQUIVALÊNCIA DE TEMPO",
        value: `${fmtNum(moviesEq)} filmes`,
        desc: `${totalHours}h equivalem a ${flightsEq} voos SP → Lisboa sem pausar.`
      },
      {
        icon: "💘",
        tag: "ÍNDICE DE OBSESSÃO",
        value: `${top1Share}% no #1`,
        desc: a1 ? `${a1.name} + Top 5 artistas somam ${top5Share}% de tudo que você ouviu.` : "Medindo fidelidade sonora."
      },
      {
        icon: "⚡",
        tag: "RITMO DIÁRIO",
        value: `${fmtNum(avgTracksPerDay)} faixas/dia`,
        desc: `Média de ${s.avg_minutes_per_active_day || 0} min por dia ativo · sequência de ${s.longest_streak_days || 0}d.`
      },
      {
        icon: "🎧",
        tag: "ASSINATURA DE HÁBITO",
        value: bestWd ? `${bestWd.label} · ${s.peak_hour ? s.peak_hour.label : "—"}` : (s.peak_hour ? s.peak_hour.label : "—"),
        desc: t1 ? `Seu hino #1 ("${t1.name}") tocou ${fmtNum(t1.plays || 0)} vezes.` : "Pico de energia musical."
      }
    ];

    els.funStatsGrid.innerHTML = cards
      .map(
        (c) => `
        <article class="fun-stat-card">
          <div class="fun-stat-top">
            <span class="fun-stat-icon" aria-hidden="true">${c.icon}</span>
            <span class="fun-stat-tag">${escapeHtml(c.tag)}</span>
          </div>
          <strong class="fun-stat-value">${escapeHtml(c.value)}</strong>
          <p class="fun-stat-desc">${escapeHtml(c.desc)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderSpotlightCard(cardEl, kicker, title, meta, imgUrl, spotifyUrl) {
    if (!cardEl) return;
    const mediaBox = cardEl.querySelector(".spotlight-media");
    const bodyBox = cardEl.querySelector(".spotlight-body");
    mediaBox.innerHTML = "";
    const wrapped = createCoverImage(imgUrl, title, title);
    while (wrapped.firstChild) mediaBox.appendChild(wrapped.firstChild);

    bodyBox.innerHTML = `
      <span class="spotlight-kicker">${escapeHtml(kicker)}</span>
      <h2 class="spotlight-name" title="${escapeHtml(title)}">${escapeHtml(title)}</h2>
      <p class="spotlight-meta" title="${escapeHtml(meta)}">${escapeHtml(meta)}</p>
      ${spotifyUrl ? `<a class="spotlight-link" href="${escapeHtml(spotifyUrl)}" target="_blank" rel="noopener noreferrer">Ouvir no Spotify</a>` : ""}
    `;
  }

  function formatDeltaBadge(rankDelta) {
    if (!rankDelta || rankDelta === "same") {
      return { text: "•", cls: "same" };
    }
    if (rankDelta === "new") {
      return { text: "NOVO", cls: "new" };
    }
    if (String(rankDelta).startsWith("+")) {
      return { text: `▲ ${rankDelta.slice(1)}`, cls: "up" };
    }
    return { text: `▼ ${String(rankDelta).replace("-", "")}`, cls: "down" };
  }

  function filterAndSortItems(items, kind, isSpotifyApi) {
    let list = [...(items || [])];
    const q = (state.rankSearch || "").trim().toLowerCase();
    if (q) {
      list = list.filter((item) => {
        const hay = [
          item.name,
          item.artist_names,
          item.artist_name,
          item.album && item.album.name,
          item.top_track_name,
          (item.genres || []).join(" ")
        ].join(" ").toLowerCase();
        return hay.includes(q);
      });
    }
    if (!isSpotifyApi && state.rankSort === "minutes") {
      list.sort((a, b) => (b.minutes || 0) - (a.minutes || 0) || (b.plays || 0) - (a.plays || 0));
    }
    return list;
  }

  function nextExpandLabel(currentLimit, totalAvailable) {
    if (totalAvailable <= 5) return "Top 5";
    if (currentLimit <= 5) return totalAvailable > 20 ? "Mostrar Top 20" : `Mostrar Top ${totalAvailable}`;
    if (currentLimit <= 20 && totalAvailable > 20) return `Mostrar Top ${Math.min(50, totalAvailable)}`;
    return "Recolher Top 5";
  }

  function cycleLimit(currentLimit, totalAvailable) {
    if (currentLimit <= 5) return Math.min(20, totalAvailable);
    if (currentLimit <= 20 && totalAvailable > 20) return Math.min(50, totalAvailable);
    return 5;
  }

  function renderRankings(report) {
    const view = getActiveRankings(report);
    const allTime = isAllTimeReport(report);
    els.rankingsKicker.textContent = allTime ? "HALL DA FAMA · TODOS OS TEMPOS" : "PARADA MENSAL";
    els.rankingsNote.textContent = view.isSpotifyApi
      ? (view.isLongTerm
        ? "Ranking oficial de Todos os Tempos retornado diretamente pela API do Spotify."
        : "Ranking oficial Top 4 Semanas retornado pela API do Spotify.")
      : (state.rankSort === "minutes"
        ? "Ordenado por minutos ouvidos. Clique em ▶ nas músicas para ouvir prévia de 30s."
        : "Ordenado por reproduções reais registradas (fuso de Brasília). Clique em ▶ para prévia de 30s.");

    const artistsAll = filterAndSortItems(view.artists, "artist", view.isSpotifyApi);
    const tracksAll = filterAndSortItems(view.tracks, "track", view.isSpotifyApi);
    const albumsAll = filterAndSortItems(view.albums, "album", view.isSpotifyApi);

    const hasQuery = Boolean((state.rankSearch || "").trim());
    const aLimit = hasQuery ? artistsAll.length : state.artistsLimit;
    const tLimit = hasQuery ? tracksAll.length : state.tracksLimit;
    const alLimit = hasQuery ? albumsAll.length : state.albumsLimit;

    els.btnToggleArtists.textContent = nextExpandLabel(state.artistsLimit, view.artists.length);
    els.btnToggleArtists.disabled = view.artists.length <= 5;
    els.btnToggleTracks.textContent = nextExpandLabel(state.tracksLimit, view.tracks.length);
    els.btnToggleTracks.disabled = view.tracks.length <= 5;
    els.btnToggleAlbums.textContent = nextExpandLabel(state.albumsLimit, view.albums.length);
    els.btnToggleAlbums.disabled = view.albums.length <= 5;

    renderRankList(els.topArtistsList, artistsAll.slice(0, aLimit), "artist", view.isSpotifyApi, allTime);
    renderRankList(els.topTracksList, tracksAll.slice(0, tLimit), "track", view.isSpotifyApi, allTime);
    renderRankList(els.topAlbumsList, albumsAll.slice(0, alLimit), "album", view.isSpotifyApi, allTime);
  }

  function renderRankList(container, items, kind, isSpotifyApi, isAllTime) {
    container.innerHTML = "";
    if (!items.length) {
      container.innerHTML = `<li class="empty-note">Nenhum item encontrado com este filtro.</li>`;
      return;
    }
    const metricOf = (x, idx) => {
      if (isSpotifyApi) return Math.max(1, 51 - (x.rank || idx + 1));
      return state.rankSort === "minutes" ? (x.minutes || 1) : (x.plays || 1);
    };
    const maxVal = Math.max(1, ...items.map((x, idx) => metricOf(x, idx)));

    items.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = `rank-row${idx === 0 ? " is-top1" : ""}${kind === "track" ? " has-preview" : ""}`;

      const posDiv = document.createElement("div");
      posDiv.className = "rank-pos";
      const numSpan = document.createElement("span");
      numSpan.className = "rank-num";
      numSpan.textContent = `${state.rankSort === "minutes" || state.rankSearch ? idx + 1 : (item.rank || idx + 1)}`;
      posDiv.appendChild(numSpan);

      if (!isSpotifyApi && !isAllTime && kind !== "album" && !state.rankSearch && state.rankSort === "plays") {
        const d = formatDeltaBadge(item.rank_delta);
        const dSpan = document.createElement("span");
        dSpan.className = `rank-delta ${d.cls}`;
        dSpan.textContent = d.text;
        posDiv.appendChild(dSpan);
      }

      const imgUrl = kind === "track" ? (item.album && item.album.image) : item.image;
      const coverBox = document.createElement("div");
      coverBox.className = "rank-cover";
      const coverInner = createCoverImage(imgUrl, item.name, item.name);
      while (coverInner.firstChild) coverBox.appendChild(coverInner.firstChild);

      const info = document.createElement("div");
      info.className = "rank-info";

      const titleEl = document.createElement(item.url ? "a" : "span");
      titleEl.className = "rank-title";
      titleEl.textContent = item.name;
      titleEl.title = item.name;
      if (item.url) {
        titleEl.href = item.url;
        titleEl.target = "_blank";
        titleEl.rel = "noopener noreferrer";
      }

      const subEl = document.createElement("span");
      subEl.className = "rank-sub";
      if (kind === "track") {
        subEl.textContent = item.artist_names || "";
      } else if (kind === "album") {
        const hitPart = item.top_track_name ? ` · Hit: ${item.top_track_name}` : "";
        subEl.textContent = `${item.artist_name || "Artista"}${hitPart}`;
      } else {
        subEl.textContent = (item.genres && item.genres.length)
          ? item.genres.slice(0, 2).join(" · ")
          : (item.top_track_name ? `Hit: ${item.top_track_name}` : `${item.unique_tracks || 1} faixas`);
      }

      const barTrack = document.createElement("div");
      barTrack.className = "rank-bar-track";
      const barFill = document.createElement("div");
      barFill.className = "rank-bar-fill";
      const val = metricOf(item, idx);
      barFill.style.width = `${Math.max(8, Math.round((val / maxVal) * 100))}%`;
      barTrack.appendChild(barFill);

      info.append(titleEl, subEl, barTrack);

      const metrics = document.createElement("div");
      metrics.className = "rank-metrics";
      if (isSpotifyApi) {
        metrics.innerHTML = kind === "album"
          ? `<strong>${item.unique_tracks || 1} faixas</strong><span>Top Spotify</span>`
          : `<strong>#${item.rank || idx + 1}</strong><span>Spotify</span>`;
      } else if (state.rankSort === "minutes") {
        metrics.innerHTML = `<strong>${fmtNum(item.minutes)} min</strong><span>${fmtNum(item.plays)}x</span>`;
      } else {
        metrics.innerHTML = `<strong>${fmtNum(item.plays)}x</strong><span>${fmtNum(item.minutes)} min</span>`;
      }

      li.append(posDiv, coverBox, info, metrics);

      if (kind === "track") {
        const trackKey = `${item.name}::${item.artist_names || ""}`;
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = `rank-play-btn${state.audioTrackKey === trackKey ? " is-playing" : ""}`;
        playBtn.title = "Ouvir prévia de 30 segundos";
        playBtn.setAttribute("aria-label", `Ouvir prévia de ${item.name}`);
        playBtn.textContent = state.audioTrackKey === trackKey && state.audio && !state.audio.paused ? "❚❚" : "▶";
        playBtn.addEventListener("click", () => toggleTrackPreview(item, playBtn));
        li.appendChild(playBtn);
      }

      container.appendChild(li);
    });
  }

  // Prévia de 30 segundos via Deezer JSONP (sem chave de API)
  function lookupDeezerPreview(trackName, artistName) {
    return new Promise((resolve) => {
      const cbName = `__dzCb_${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
      const script = document.createElement("script");
      const timer = setTimeout(() => {
        cleanup();
        resolve(null);
      }, 6500);

      function cleanup() {
        clearTimeout(timer);
        delete window[cbName];
        if (script.parentNode) script.remove();
      }

      window[cbName] = (payload) => {
        cleanup();
        const item = payload && payload.data && payload.data.find((d) => d.preview);
        resolve(item ? item.preview : null);
      };

      const primaryArtist = String(artistName || "").split(",")[0].trim();
      const q = encodeURIComponent(`${trackName} ${primaryArtist}`.trim());
      script.src = `https://api.deezer.com/search?q=${q}&limit=5&output=jsonp&callback=${cbName}`;
      script.onerror = () => {
        cleanup();
        resolve(null);
      };
      document.head.appendChild(script);
    });
  }

  function updateAudioPlayButtons() {
    document.querySelectorAll(".rank-play-btn").forEach((b) => {
      b.classList.remove("is-playing");
      b.textContent = "▶";
    });
    if (els.btnAudioToggle && state.audio) {
      els.btnAudioToggle.textContent = state.audio.paused ? "Tocar" : "Pausar";
    }
  }

  function stopAudioPreview() {
    if (state.audio) {
      state.audio.pause();
      state.audio = null;
    }
    state.audioTrackKey = null;
    if (els.previewAudioBar) els.previewAudioBar.hidden = true;
    updateAudioPlayButtons();
  }

  async function toggleTrackPreview(track, btnEl) {
    const trackKey = `${track.name}::${track.artist_names || ""}`;
    if (state.audio && state.audioTrackKey === trackKey) {
      if (state.audio.paused) {
        state.audio.play().catch(() => {});
        btnEl.textContent = "❚❚";
        btnEl.classList.add("is-playing");
      } else {
        state.audio.pause();
        btnEl.textContent = "▶";
      }
      if (els.btnAudioToggle) els.btnAudioToggle.textContent = state.audio.paused ? "Tocar" : "Pausar";
      return;
    }

    stopAudioPreview();
    btnEl.textContent = "…";
    const previewUrl = await lookupDeezerPreview(track.name, track.artist_names);
    if (!previewUrl) {
      btnEl.textContent = "▶";
      setStatusBanner(`Prévia de 30s não disponível para "${track.name}" — abra diretamente no Spotify.`);
      setTimeout(() => setStatusBanner(""), 4200);
      return;
    }

    const audio = new Audio(previewUrl);
    audio.volume = 0.78;
    state.audio = audio;
    state.audioTrackKey = trackKey;

    if (els.previewAudioBar) {
      els.previewAudioBar.hidden = false;
      els.previewAudioTitle.textContent = track.name;
      els.previewAudioArtist.textContent = track.artist_names || "";
      els.previewAudioCover.innerHTML = "";
      const cov = createCoverImage(track.album && track.album.image, track.name, track.name);
      while (cov.firstChild) els.previewAudioCover.appendChild(cov.firstChild);
      els.btnAudioToggle.textContent = "Pausar";
    }

    btnEl.textContent = "❚❚";
    btnEl.classList.add("is-playing");

    audio.addEventListener("ended", () => {
      btnEl.textContent = "▶";
      btnEl.classList.remove("is-playing");
      if (els.btnAudioToggle) els.btnAudioToggle.textContent = "Tocar";
    });
    audio.play().catch(() => {
      btnEl.textContent = "▶";
    });
  }

  function renderCuradoria(report) {
    const allTime = isAllTimeReport(report);
    els.curadoriaKicker.textContent = allTime ? "MARCOS DO ACERVO COMPLETO" : "RECORTES DO MÊS";

    // Obsession
    const obs = report.obsession || {};
    els.obsessionBadge.textContent = obs.plays
      ? `${fmtNum(obs.plays)} plays ${allTime ? "no acervo" : "no mês"}`
      : "—";
    els.obsessionContent.innerHTML = "";
    const obsCover = document.createElement("div");
    obsCover.className = "obsession-cover";
    const ci = createCoverImage(obs.album_image, obs.name, obs.name);
    while (ci.firstChild) obsCover.appendChild(ci.firstChild);

    const obsInfo = document.createElement("div");
    obsInfo.className = "obsession-info";
    const peakDateBr = obs.max_day_date ? obs.max_day_date.split("-").reverse().join("/") : "—";
    obsInfo.innerHTML = `
      <h4>${escapeHtml(obs.name || "—")}</h4>
      <p>${escapeHtml(obs.artist_names || "—")} · ${escapeHtml(obs.album_name || "")}</p>
      <span class="obsession-stat">Recorde: ${fmtNum(obs.max_day_plays || 0)} plays em ${escapeHtml(peakDateBr)} (${fmtNum(obs.minutes || 0)} min no total)</span>
    `;
    els.obsessionContent.append(obsCover, obsInfo);

    // Genres or profile fallback
    els.repeatBadge.textContent = `Repeat ${(report.summary.repeat_ratio || 1).toFixed(2)}x`;
    const genres = report.top_genres || [];
    els.genresBody.innerHTML = "";
    if (genres.length > 0) {
      const maxPct = Math.max(1, ...genres.map((g) => g.pct));
      genres.slice(0, 6).forEach((g) => {
        const row = document.createElement("div");
        row.className = "genre-row";
        row.innerHTML = `
          <span class="genre-name" title="${escapeHtml(g.label)}">${escapeHtml(g.label)}</span>
          <div class="genre-track"><div class="genre-fill" style="width:${Math.max(10, Math.round((g.pct / maxPct) * 100))}%"></div></div>
          <span class="genre-pct">${g.pct}%</span>
        `;
        els.genresBody.appendChild(row);
      });
    } else {
      const s = report.summary;
      els.genresBody.innerHTML = `
        <p class="empty-note">
          Os gêneros detalhados da Spotify API são acumulados nas execuções automáticas.
          Neste período, você girou <strong>${fmtNum(s.unique_albums)} álbuns</strong>,
          <strong>${fmtNum(s.unique_tracks)} faixas</strong> e manteve índice de repetição de
          <strong>${(s.repeat_ratio || 1).toFixed(2)}x por música</strong>.
        </p>
      `;
    }

    // Vitrine Top Álbuns
    const albums = (report.top_albums || []).slice(0, 6);
    els.albumsCountBadge.textContent = `${fmtNum(report.summary.unique_albums)} no total`;
    els.topAlbumsGrid.innerHTML = "";
    albums.forEach((al) => {
      const card = document.createElement("div");
      card.className = "album-card";
      const cov = document.createElement("div");
      cov.className = "album-cover";
      const ac = createCoverImage(al.image, al.name, al.name);
      while (ac.firstChild) cov.appendChild(ac.firstChild);

      const meta = document.createElement("div");
      meta.className = "album-meta";
      meta.innerHTML = `
        <p class="album-title" title="${escapeHtml(al.name)}">${escapeHtml(al.name)}</p>
        <p class="album-artist" title="${escapeHtml(al.artist_name)}">${escapeHtml(al.artist_name)}</p>
        <span class="album-plays">${fmtNum(al.plays)} plays · ${fmtNum(al.minutes)} min</span>
      `;
      card.append(cov, meta);
      els.topAlbumsGrid.appendChild(card);
    });

    // Descobertas ou Campeões de cada Mês (em All-Time)
    els.discoveriesGrid.innerHTML = "";
    if (allTime) {
      els.discoveriesTitle.textContent = "👑 Campeões mês a mês";
      const months = [...((state.index && state.index.months) || [])];
      els.discoveriesBadge.textContent = `${months.length} edições mensais`;
      months.forEach((m) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "discovery-card";
        card.style.textAlign = "left";
        card.style.cursor = "pointer";
        const av = document.createElement("div");
        av.className = "discovery-avatar";
        const ai = createCoverImage(m.top_artist && m.top_artist.image, m.label, (m.top_artist && m.top_artist.name) || m.label);
        while (ai.firstChild) av.appendChild(ai.firstChild);

        const info = document.createElement("div");
        info.className = "discovery-info";
        info.innerHTML = `
          <span class="discovery-name">${escapeHtml(m.label)} · ${escapeHtml((m.top_artist && m.top_artist.name) || "—")}</span>
          <span class="discovery-plays">${fmtNum(m.total_plays)} plays · ${m.total_hours}h · Hit: ${escapeHtml((m.top_track && m.top_track.name) || "—")}</span>
        `;
        card.append(av, info);
        card.addEventListener("click", () => selectMonth(m.month));
        els.discoveriesGrid.appendChild(card);
      });
    } else {
      els.discoveriesTitle.textContent = "Descobertas do mês";
      const discoveries = report.new_discoveries || [];
      if (!discoveries.length) {
        els.discoveriesBadge.textContent = "Mês inicial do acervo";
        els.discoveriesGrid.innerHTML = `<p class="empty-note span-2">Agosto de 2026 é o marco inicial do seu arquivo; descobertas inéditas passam a ser comparadas a partir de setembro.</p>`;
      } else {
        els.discoveriesBadge.textContent = `${report.summary.delta_vs_prev ? report.summary.delta_vs_prev.new_artists_count : discoveries.length} inéditos`;
        discoveries.forEach((d) => {
          const card = document.createElement(d.url ? "a" : "div");
          card.className = "discovery-card";
          if (d.url) {
            card.href = d.url;
            card.target = "_blank";
            card.rel = "noopener noreferrer";
          }
          const av = document.createElement("div");
          av.className = "discovery-avatar";
          const ai = createCoverImage(d.image, d.name, d.name);
          while (ai.firstChild) av.appendChild(ai.firstChild);

          const info = document.createElement("div");
          info.className = "discovery-info";
          info.innerHTML = `
            <span class="discovery-name" title="${escapeHtml(d.name)}">${escapeHtml(d.name)}</span>
            <span class="discovery-plays">${fmtNum(d.plays)} plays · ${fmtNum(d.minutes)} min</span>
          `;
          card.append(av, info);
          els.discoveriesGrid.appendChild(card);
        });
      }
    }
  }

  function renderRhythm(report) {
    const pal = getUiPalette();
    const allTime = isAllTimeReport(report);
    const yearly = isYearlyReport(report);
    const agg = allTime || yearly;

    // 1. Gráfico 24h SVG
    const hourly = report.hourly_distribution || new Array(24).fill(0);
    const maxH = Math.max(1, ...hourly);
    const peakHour = report.summary.peak_hour || { hour: 0, label: "00h", plays: 0 };
    els.peakHourBadge.textContent = `Pico ${peakHour.label} (${fmtNum(peakHour.plays)} plays)`;

    const svgW = 640;
    const svgH = 210;
    const padL = 12;
    const padR = 12;
    const plotW = svgW - padL - padR;
    const slotW = plotW / 24;
    const barW = slotW - 5;
    const plotTop = 18;
    const plotH = 152;

    const barsSvg = hourly
      .map((val, h) => {
        const bh = Math.max(4, Math.round((val / maxH) * plotH));
        const x = (padL + h * slotW + 2.5).toFixed(1);
        const y = plotTop + plotH - bh;
        const fill = h === peakHour.hour ? pal.barAmber : pal.barAccent;
        const lbl = h % 3 === 0 || h === peakHour.hour
          ? `<text x="${(Number(x) + barW / 2).toFixed(1)}" y="${svgH - 12}" text-anchor="middle" fill="${h === peakHour.hour ? pal.barAmber : pal.muted}" font-family="JetBrains Mono, monospace" font-size="11">${String(h).padStart(2, "0")}h</text>`
          : "";
        return `
          <g>
            <title>${String(h).padStart(2, "0")}h: ${fmtNum(val)} reproduções</title>
            <rect x="${x}" y="${y}" width="${barW.toFixed(1)}" height="${bh}" rx="3" fill="${fill}" opacity="${val === 0 ? 0.22 : 0.92}"></rect>
            ${lbl}
          </g>
        `;
      })
      .join("");

    els.hourlyChartWrap.innerHTML = `<svg viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Gráfico de reproduções por hora do dia">${barsSvg}</svg>`;

    // Periods chips
    els.periodsRow.innerHTML = "";
    ["madrugada", "manha", "tarde", "noite"].forEach((pk) => {
      const p = report.summary.periods[pk];
      if (!p) return;
      const div = document.createElement("div");
      div.className = `period-chip${pk === report.summary.dominant_period ? " is-dominant" : ""}`;
      div.innerHTML = `<strong>${escapeHtml(p.label)}</strong><span>${p.pct}%</span>`;
      els.periodsRow.appendChild(div);
    });

    // 2. Gráfico Dias da Semana (Seg–Dom)
    const weekdays = report.weekday_distribution || [];
    if (weekdays.length && els.weekdayChartWrap) {
      const maxWd = Math.max(1, ...weekdays.map((w) => w.plays || 0));
      const bestWd = weekdays.reduce((best, cur) => ((cur.plays || 0) > (best.plays || 0) ? cur : best), weekdays[0]);
      els.peakWeekdayBadge.textContent = `Forte: ${bestWd.label} (${fmtNum(bestWd.plays)} plays)`;
      els.weekdayNote.textContent = `${bestWd.label} concentra ${fmtNum(bestWd.minutes)} min (${fmtNum(bestWd.plays)} reproduções) neste período.`;

      const wSvgW = 560;
      const wSvgH = 210;
      const wSlot = wSvgW / 7;
      const wBarW = 46;
      const wTop = 30;
      const wPlotH = 132;
      const wdSvg = weekdays
        .map((w, i) => {
          const cx = i * wSlot + wSlot / 2;
          const bh = Math.max(8, Math.round(((w.plays || 0) / maxWd) * wPlotH));
          const by = wTop + wPlotH - bh;
          const isBest = w.key === bestWd.key;
          const fill = isBest ? pal.barAmber : pal.barAccent;
          return `
            <g>
              <title>${w.label}: ${fmtNum(w.plays)} plays (${fmtNum(w.minutes)} min)</title>
              <rect x="${(cx - wBarW / 2).toFixed(1)}" y="${by}" width="${wBarW}" height="${bh}" rx="8" fill="${fill}" opacity="${isBest ? 1 : 0.82}"></rect>
              <text x="${cx.toFixed(1)}" y="${by - 8}" text-anchor="middle" fill="${isBest ? pal.barAmber : pal.ink}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">${fmtNum(w.plays)}</text>
              <text x="${cx.toFixed(1)}" y="${wSvgH - 18}" text-anchor="middle" fill="${isBest ? pal.ink : pal.muted}" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="${isBest ? "700" : "500"}">${escapeHtml(w.label)}</text>
            </g>
          `;
        })
        .join("");
      els.weekdayChartWrap.innerHTML = `<svg viewBox="0 0 ${wSvgW} ${wSvgH}" role="img" aria-label="Reproduções por dia da semana">${wdSvg}</svg>`;
    }

    // 3. Calendário Diário (ou Mapa de Meses quando em Todos os Tempos)
    els.streakBadge.textContent = `Sequência ${report.summary.longest_streak_days || 0}d`;
    els.calendarGrid.innerHTML = "";

    if (agg) {
      els.calendarTitle.textContent = yearly
        ? `Meses de ${report.year} arquivados`
        : "Resumo de todos os meses arquivados";
      els.calendarWeekdays.hidden = true;
      els.calendarGrid.className = "alltime-months-grid";
      const allMonths = [...((state.index && state.index.months) || [])].reverse();
      const months = yearly
        ? allMonths.filter((m) => String(m.month).startsWith(`${report.year}-`))
        : allMonths;
      months.forEach((m) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "alltime-month-tile";
        tile.innerHTML = `
          <strong>${escapeHtml(m.label)}</strong>
          <span>${fmtNum(m.total_minutes)} min · ${fmtNum(m.total_plays)} plays</span>
          <small>👑 ${escapeHtml((m.top_artist && m.top_artist.name) || "—")} · ${m.active_days} dias ativos</small>
        `;
        tile.addEventListener("click", () => selectMonth(m.month));
        els.calendarGrid.appendChild(tile);
      });
      const pd = report.summary.peak_day || {};
      els.calendarInspector.innerHTML = pd.date
        ? `Recorde absoluto em um único dia: <strong>${pd.date.split("-").reverse().join("/")} (${escapeHtml(pd.weekday_label)})</strong> com <strong>${fmtNum(pd.plays)} plays (${fmtNum(pd.minutes)} min)</strong> · Mais tocada: <strong>${escapeHtml(pd.top_track || "—")}</strong>`
        : "Clique em qualquer mês acima para abrir o calendário diário completo.";
    } else {
      els.calendarTitle.textContent = "Calendário do mês";
      els.calendarWeekdays.hidden = false;
      els.calendarGrid.className = "calendar-grid";
      const cal = report.daily_calendar || [];
      const maxDayPlays = Math.max(1, ...cal.map((c) => c.plays));

      if (cal.length > 0) {
        const leadingEmpty = cal[0].weekday || 0;
        for (let i = 0; i < leadingEmpty; i++) {
          const empty = document.createElement("div");
          empty.className = "cal-empty";
          els.calendarGrid.appendChild(empty);
        }
      }

      const defaultDay = state.selectedDay || (report.summary.peak_day && report.summary.peak_day.day) || (cal[0] && cal[0].day);
      cal.forEach((dayObj) => {
        const ratio = dayObj.plays / maxDayPlays;
        let lvl = 0;
        if (dayObj.plays > 0) {
          if (ratio >= 0.78) lvl = 4;
          else if (ratio >= 0.52) lvl = 3;
          else if (ratio >= 0.26) lvl = 2;
          else lvl = 1;
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `cal-day lvl-${lvl}${dayObj.day === defaultDay ? " is-selected" : ""}`;
        btn.title = `${dayObj.day}/${report.month_number}: ${dayObj.plays} plays`;
        btn.innerHTML = `<span class="cal-day-num">${dayObj.day}</span><span class="cal-day-plays">${dayObj.plays || "·"}</span>`;
        btn.addEventListener("click", () => {
          state.selectedDay = dayObj.day;
          els.calendarGrid.querySelectorAll(".cal-day").forEach((b) => b.classList.remove("is-selected"));
          btn.classList.add("is-selected");
          updateCalendarInspector(dayObj, report.month_number);
        });
        els.calendarGrid.appendChild(btn);
        if (dayObj.day === defaultDay) {
          updateCalendarInspector(dayObj, report.month_number);
        }
      });
    }

    // 4. Multi-month evolution
    renderEvolutionChart();

    // 5. Trimestres do Ano (Q1–Q4) quando em Anual / All-Time
    renderQuartersPanel(report, agg);
  }

  function updateCalendarInspector(dayObj, monthNum) {
    if (!dayObj || dayObj.plays === 0) {
      els.calendarInspector.textContent = `${String(dayObj.day).padStart(2, "0")}/${String(monthNum).padStart(2, "0")} (${dayObj.weekday_label}): sem reproduções registradas.`;
      return;
    }
    els.calendarInspector.innerHTML =
      `<strong>${String(dayObj.day).padStart(2, "0")}/${String(monthNum).padStart(2, "0")} (${escapeHtml(dayObj.weekday_label)})</strong> · ` +
      `${fmtNum(dayObj.plays)} plays (${fmtNum(dayObj.minutes)} min) · Mais tocada: <strong>${escapeHtml(dayObj.top_track || "—")}</strong>`;
  }

  function renderEvolutionChart() {
    const pal = getUiPalette();
    const months = [...((state.index && state.index.months) || [])].reverse();
    if (!months.length) {
      els.evolutionChartWrap.innerHTML = "";
      return;
    }
    const maxMin = Math.max(1, ...months.map((m) => m.total_minutes || 1));
    const svgW = 920;
    const svgH = 210;
    const slotW = svgW / months.length;
    const barW = Math.min(110, slotW * 0.56);
    const plotTop = 30;
    const plotH = 128;

    const items = months
      .map((m, idx) => {
        const cx = idx * slotW + slotW / 2;
        const bh = Math.max(14, Math.round((m.total_minutes / maxMin) * plotH));
        const by = plotTop + plotH - bh;
        const isCurrent = m.month === state.currentMonthKey || state.currentMonthKey === "all_time";
        const fill = isCurrent ? pal.barAccent : pal.barIdle;
        return `
          <g class="evo-bar" data-month="${m.month}" style="cursor:pointer">
            <title>${m.label}: ${fmtNum(m.total_minutes)} min (${fmtNum(m.total_plays)} plays)</title>
            <rect x="${(cx - barW / 2).toFixed(1)}" y="${by}" width="${barW.toFixed(1)}" height="${bh}" rx="8" fill="${fill}"></rect>
            <text x="${cx.toFixed(1)}" y="${by - 8}" text-anchor="middle" fill="${isCurrent ? pal.barAccent : pal.ink}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">${fmtNum(m.total_minutes)}m</text>
            <text x="${cx.toFixed(1)}" y="${svgH - 22}" text-anchor="middle" fill="${isCurrent ? pal.ink : pal.muted}" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="${isCurrent ? "700" : "500"}">${escapeHtml(m.short_label)}</text>
            <text x="${cx.toFixed(1)}" y="${svgH - 6}" text-anchor="middle" fill="${pal.muted}" font-family="JetBrains Mono, monospace" font-size="10">${fmtNum(m.total_plays)} plays</text>
          </g>
        `;
      })
      .join("");

    els.evolutionChartWrap.innerHTML = `<svg viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Evolução de minutos ouvidos por mês">${items}</svg>`;
    els.evolutionChartWrap.querySelectorAll(".evo-bar").forEach((g) => {
      g.addEventListener("click", () => selectMonth(g.dataset.month));
    });
  }

  function renderQuartersPanel(report, agg) {
    if (!els.quartersPanel || !els.quartersGrid) return;
    const quarters = report.quarters || [];
    if (agg && quarters.length) {
      els.quartersPanel.hidden = false;
      const maxQ = Math.max(1, ...quarters.map((q) => q.plays || 0));
      const peakQ = quarters.reduce((b, c) => ((c.plays || 0) > (b.plays || 0) ? c : b), quarters[0]);
      if (els.quartersBadge) {
        els.quartersBadge.textContent = `Pico: ${peakQ.label} (${peakQ.hours}h)`;
      }
      els.quartersGrid.innerHTML = quarters
        .map((q) => {
          const isPeak = q.key === peakQ.key && q.plays > 0;
          return `
            <div class="quarter-card${isPeak ? " is-peak" : ""}">
              <div class="quarter-head">
                <span>${escapeHtml(q.label)}</span>
                <span>${q.pct}%</span>
              </div>
              <strong class="quarter-hours">${q.hours} h</strong>
              <span class="quarter-meta">${fmtNum(q.plays)} plays · ${fmtNum(q.minutes)} min</span>
              <div class="rank-bar-track" style="margin-top:4px"><div class="rank-bar-fill" style="width:${Math.round(((q.plays || 0) / maxQ) * 100)}%"></div></div>
            </div>
          `;
        })
        .join("");
    } else {
      els.quartersPanel.hidden = true;
    }
  }

  function getExportOptions() {
    const isCarousel = state.exportFormat === "carousel";
    const slide = window.SpotifyExporter.CAROUSEL_SLIDES[state.carouselSlideIdx] || window.SpotifyExporter.CAROUSEL_SLIDES[0];
    return {
      format: isCarousel ? state.carouselRatio : state.exportFormat,
      mode: isCarousel ? slide.key : state.exportMode,
      theme: state.exportTheme,
      cardShape: state.exportCardShape,
      fontStyle: state.exportFontStyle,
      finish: state.exportFinish,
      dataSource: state.exportSource,
      handle: state.handle,
      customQuote: state.customQuote,
      showMetrics: state.showMetrics,
      badgeRightText: isCarousel ? slide.title : null
    };
  }

  function syncExportControlsUI() {
    const isCarousel = state.exportFormat === "carousel";
    els.groupCarouselRatio.hidden = !isCarousel;
    els.groupCardMode.hidden = isCarousel;
    els.carouselStrip.hidden = !isCarousel;
    els.btnDownloadSlide.hidden = !isCarousel;

    const effFormat = isCarousel ? state.carouselRatio : state.exportFormat;
    let dims = "1080 × 1920 px · Story 9:16";
    let downloadLabel = "Baixar PNG (1080×1920)";
    if (effFormat === "feed") {
      dims = "1080 × 1350 px · Feed 4:5";
      downloadLabel = "Baixar PNG (1080×1350)";
    } else if (effFormat === "playlist") {
      dims = "1080 × 1080 px · Capa Playlist 1:1";
      downloadLabel = "Baixar Capa Playlist (1080×1080)";
    }
    const totalSlides = (window.SpotifyExporter && window.SpotifyExporter.CAROUSEL_SLIDES.length) || 6;
    els.previewMeta.textContent = isCarousel ? `${dims} · Slide ${state.carouselSlideIdx + 1}/${totalSlides}` : dims;
    els.btnDownloadMain.textContent = isCarousel
      ? `Baixar Carrossel Completo (${totalSlides} PNGs .zip)`
      : downloadLabel;
  }

  async function refreshPreview() {
    if (!state.currentReport || !window.SpotifyExporter) return;
    syncExportControlsUI();

    const token = ++state.renderToken;
    els.previewStatus.textContent = "Renderizando capas...";
    try {
      const opts = getExportOptions();
      const exportRep = buildExportReport(state.currentReport);
      await window.SpotifyExporter.renderInstagramCanvas(els.previewCanvas, exportRep, opts);
      if (token === state.renderToken) {
        els.previewStatus.textContent = "Pronto em 1080px";
      }
    } catch (err) {
      console.error(err);
      if (token === state.renderToken) {
        els.previewStatus.textContent = "Erro ao renderizar";
      }
    }
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function handleDownloadMain() {
    if (!state.currentReport) return;
    els.btnDownloadMain.disabled = true;
    els.exportFeedback.textContent = "";

    try {
      const report = buildExportReport(state.currentReport);
      if (state.exportFormat === "carousel") {
        const slides = window.SpotifyExporter.CAROUSEL_SLIDES;
        const offscreen = document.createElement("canvas");
        const entries = [];
        for (let i = 0; i < slides.length; i++) {
          els.exportFeedback.textContent = `Gerando slide ${i + 1} de ${slides.length}...`;
          const slide = slides[i];
          await window.SpotifyExporter.renderInstagramCanvas(offscreen, report, {
            format: state.carouselRatio,
            mode: slide.key,
            theme: state.exportTheme,
            cardShape: state.exportCardShape,
            fontStyle: state.exportFontStyle,
            finish: state.exportFinish,
            dataSource: state.exportSource,
            handle: state.handle,
            customQuote: state.customQuote,
            showMetrics: state.showMetrics,
            badgeRightText: slide.title
          });
          const blob = await window.SpotifyExporter.canvasToBlob(offscreen);
          entries.push({
            name: `spotify-${report.month}-${slide.label}-${state.carouselRatio}.png`,
            data: blob
          });
        }
        const zipBlob = await window.SpotifyExporter.buildZipBlob(entries);
        triggerDownload(zipBlob, `spotify-carrossel-${report.month}-${state.carouselRatio}.zip`);
        els.exportFeedback.textContent = `Carrossel (.zip com ${slides.length} PNGs em 1080px) baixado com sucesso.`;
      } else {
        const opts = getExportOptions();
        await window.SpotifyExporter.renderInstagramCanvas(els.previewCanvas, report, opts);
        const blob = await window.SpotifyExporter.canvasToBlob(els.previewCanvas);
        const isPl = opts.format === "playlist";
        const suffix = isPl ? "playlist-1080x1080" : opts.format;
        triggerDownload(blob, `spotify-${report.month}-${opts.mode}-${suffix}.png`);
        const labelSize = isPl ? "1080×1080 (Capa Playlist)" : opts.format === "feed" ? "1080×1350" : "1080×1920";
        els.exportFeedback.textContent = `Imagem ${labelSize} baixada em PNG com sucesso.`;
      }
    } catch (err) {
      console.error(err);
      els.exportFeedback.textContent = `Não foi possível exportar: ${err.message}`;
    } finally {
      els.btnDownloadMain.disabled = false;
    }
  }

  async function handleDownloadCurrentSlide() {
    if (!state.currentReport) return;
    try {
      const opts = getExportOptions();
      const report = buildExportReport(state.currentReport);
      await window.SpotifyExporter.renderInstagramCanvas(els.previewCanvas, report, opts);
      const blob = await window.SpotifyExporter.canvasToBlob(els.previewCanvas);
      const slide = window.SpotifyExporter.CAROUSEL_SLIDES[state.carouselSlideIdx];
      triggerDownload(blob, `spotify-${report.month}-${slide.label}-${opts.format}.png`);
      els.exportFeedback.textContent = `Slide ${state.carouselSlideIdx + 1} baixado em PNG.`;
    } catch (err) {
      els.exportFeedback.textContent = `Erro ao baixar slide: ${err.message}`;
    }
  }

  async function handleCopyImage() {
    if (!state.currentReport) return;
    try {
      const opts = getExportOptions();
      const report = buildExportReport(state.currentReport);
      await window.SpotifyExporter.renderInstagramCanvas(els.previewCanvas, report, opts);
      const blob = await window.SpotifyExporter.canvasToBlob(els.previewCanvas);
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        els.exportFeedback.textContent = "Imagem PNG copiada! Cole diretamente nos Stories, WhatsApp ou Instagram.";
      } else {
        triggerDownload(blob, `spotify-${report.month}-${opts.mode}-${opts.format}.png`);
        els.exportFeedback.textContent = "Seu navegador não permite copiar imagem direta — fizemos o download do PNG.";
      }
    } catch (err) {
      els.exportFeedback.textContent = `Não foi possível copiar a imagem: ${err.message}`;
    }
  }

  async function handleCopyCaption() {
    if (!state.currentReport) return;
    const rep = buildExportReport(state.currentReport);
    const s = rep.summary || {};
    const allTime = isAllTimeReport(rep);
    const topArtists = (rep.top_artists || []).slice(0, 3).map((a, i) => `${i + 1}. ${a.name}`).join(" · ");
    const topTracks = (rep.top_tracks || []).slice(0, 3).map((t, i) => `${i + 1}. ${t.name} (${t.artist_names})`).join("\n");
    const al1 = (rep.top_albums || [])[0];
    const yearly = isYearlyReport(rep);
    const header = allTime
      ? `🏆 Minha Retrospectiva Spotify · TODOS OS TEMPOS`
      : (yearly
        ? `📅 Minha Retrospectiva Anual Spotify · ${rep.year}`
        : `🎧 Minha Máquina do Tempo Spotify · ${rep.label}`);
    const caption = [
      header,
      `⏱️ ${fmtNum(s.total_minutes)} min (${s.total_hours}h) · ${fmtNum(s.total_plays)} reproduções · ${fmtNum(s.unique_artists)} artistas`,
      ``,
      `👑 Top 3 Artistas: ${topArtists || "—"}`,
      `💿 Álbum #1: ${al1 ? `${al1.name} — ${al1.artist_name}` : "—"}`,
      ``,
      `🎵 Top 3 Músicas:`,
      topTracks || "—",
      ``,
      state.customQuote ? `“${state.customQuote}”` : `✨ Perfil sonoro: ${s.personality_tag || "Spotify"}`,
      `Feito na Máquina do Tempo · ${(state.handle || "@Antuness.matheus").trim()} #Spotify #MaquinaDoTempo #RetrospectivaSpotify`
    ].join("\n");

    try {
      await navigator.clipboard.writeText(caption);
      els.exportFeedback.textContent = "Legenda pronta copiada! Só colar no post do Instagram.";
    } catch (_) {
      els.exportFeedback.textContent = "Não foi possível copiar automaticamente — verifique permissões da área de transferência.";
    }
  }

  async function handleShareImage() {
    if (!state.currentReport) return;
    try {
      const opts = getExportOptions();
      const report = buildExportReport(state.currentReport);
      await window.SpotifyExporter.renderInstagramCanvas(els.previewCanvas, report, opts);
      const blob = await window.SpotifyExporter.canvasToBlob(els.previewCanvas);
      const file = new File([blob], `spotify-${report.month}-${opts.mode}.png`, {
        type: "image/png"
      });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Minha Máquina do Tempo · ${report.label}`,
          text: `Retrospectiva Spotify · ${report.label}`
        });
        els.exportFeedback.textContent = "Compartilhamento iniciado.";
      } else {
        triggerDownload(blob, `spotify-${report.month}-${opts.mode}-${opts.format}.png`);
        els.exportFeedback.textContent =
          "Seu navegador atual não suporta envio direto de arquivo via Share API — baixamos o PNG para você postar no Instagram.";
      }
    } catch (err) {
      if (err && err.name !== "AbortError") {
        els.exportFeedback.textContent = `Falha ao compartilhar: ${err.message}`;
      }
    }
  }

  function renderMatheusProLab(report) {
    if (!report || !els.labDominantPeriodBadge) return;
    const s = report.summary || {};
    const d = s.delta_vs_prev || {};
    const allTime = isAllTimeReport(report);

    // 1. Radar de Vibe & Turnos
    const periodMap = {
      madrugada: "Madrugada (00h–06h)",
      manha: "Manhã (06h–12h)",
      tarde: "Tarde (12h–18h)",
      noite: "Noite (18h–24h)"
    };
    els.labDominantPeriodBadge.textContent = periodMap[s.dominant_period] || "Turno Equilibrado";
    els.labVibeTag.textContent = s.personality_tag || "ASSINATURA SONORA";
    els.labVibeDesc.textContent = s.personality_subtitle || "Padrão de reprodução e imersão musical analisado.";

    if (s.periods && els.labPeriodsProgress) {
      els.labPeriodsProgress.innerHTML = Object.entries(s.periods).map(([k, p]) => {
        const isDom = k === s.dominant_period;
        return `
          <div class="vibe-bar-item${isDom ? " is-dominant" : ""}">
            <div class="vibe-bar-meta">
              <span class="vibe-bar-name">${escapeHtml(p.label)}</span>
              <span class="vibe-bar-pct"><strong>${p.pct}%</strong> · ${fmtNum(p.plays)} plays</span>
            </div>
            <div class="vibe-bar-track">
              <div class="vibe-bar-fill" style="width: ${Math.max(4, Math.min(100, p.pct))}%"></div>
            </div>
          </div>
        `;
      }).join("");
    }

    if (s.repeat_ratio) {
      els.labRepeatRatio.textContent = `${s.repeat_ratio.toFixed(2)}x`;
      if (s.repeat_ratio >= 2.0) {
        els.labExplorationScore.textContent = "Hiperfoco / Repeat Pesado";
      } else if (s.repeat_ratio >= 1.5) {
        els.labExplorationScore.textContent = "Equilíbrio Focado";
      } else {
        els.labExplorationScore.textContent = "Alta Exploração";
      }
    } else {
      els.labRepeatRatio.textContent = "1.00x";
      els.labExplorationScore.textContent = "Exploratório";
    }

    // 2. Comparativo vs Mês Anterior (ou Recordes do Acervo em All-Time)
    if (allTime) {
      els.labDeltaTitle.textContent = "Recordes Históricos do Acervo";
      els.labDeltaRef.textContent = `${s.months_count || 0} meses somados`;
      els.labDeltaMinLabel.textContent = "Mês Recorde";
      els.labDeltaMinVal.textContent = s.peak_month ? s.peak_month.short_label : "—";
      els.labDeltaMinPct.className = "delta-pill delta-pos";
      els.labDeltaMinPct.textContent = s.peak_month ? `${fmtNum(s.peak_month.minutes)} min` : "—";

      els.labDeltaPlaysLabel.textContent = "Maior Sequência";
      els.labDeltaPlaysVal.textContent = `${s.longest_streak_days || 0} dias seguidos`;
      els.labDeltaPlaysPct.className = "delta-pill delta-pos";
      els.labDeltaPlaysPct.textContent = `${s.active_days || 0} ativos`;

      els.labInsight1Title.textContent = "Catálogo Completo Explorado:";
      els.labNewArtistsText.textContent = `${fmtNum(s.unique_artists)} artistas, ${fmtNum(s.unique_tracks)} faixas e ${fmtNum(s.unique_albums)} álbuns diferentes`;
    } else {
      els.labDeltaTitle.textContent = "Comparativo vs Mês Anterior";
      els.labDeltaRef.textContent = d.prev_label ? `vs. ${d.prev_label}` : "vs. Mês Anterior";
      els.labDeltaMinLabel.textContent = "Minutos Ouvidos";
      els.labDeltaPlaysLabel.textContent = "Total de Reproduções";
      els.labInsight1Title.textContent = "Artistas Inéditos Descobertos:";

      if (d.minutes_diff !== null && d.minutes_diff !== undefined) {
        const minSign = d.minutes_diff >= 0 ? "+" : "";
        const minPctSign = d.minutes_pct >= 0 ? "+" : "";
        const cls = d.minutes_diff >= 0 ? "delta-pos" : "delta-neg";
        els.labDeltaMinVal.textContent = `${minSign}${fmtNum(d.minutes_diff)} min`;
        els.labDeltaMinPct.className = `delta-pill ${cls}`;
        els.labDeltaMinPct.textContent = `${minPctSign}${d.minutes_pct}%`;
      } else {
        els.labDeltaMinVal.textContent = "Mês inicial";
        els.labDeltaMinPct.className = "delta-pill";
        els.labDeltaMinPct.textContent = "—";
      }

      if (d.plays_diff !== null && d.plays_diff !== undefined) {
        const playSign = d.plays_diff >= 0 ? "+" : "";
        const playPctSign = d.plays_pct >= 0 ? "+" : "";
        const cls = d.plays_diff >= 0 ? "delta-pos" : "delta-neg";
        els.labDeltaPlaysVal.textContent = `${playSign}${fmtNum(d.plays_diff)} plays`;
        els.labDeltaPlaysPct.className = `delta-pill ${cls}`;
        els.labDeltaPlaysPct.textContent = `${playPctSign}${d.plays_pct}%`;
      } else {
        els.labDeltaPlaysVal.textContent = "Mês inicial";
        els.labDeltaPlaysPct.className = "delta-pill";
        els.labDeltaPlaysPct.textContent = "—";
      }

      els.labNewArtistsText.textContent = d.new_artists_count
        ? `${fmtNum(d.new_artists_count)} artistas ouvidos pela 1ª vez neste mês`
        : "Catálogo consolidado";
    }

    const pd = s.peak_day || {};
    els.labPeakRecordText.textContent = pd.day
      ? `${String(pd.day).padStart(2, "0")}/${String(pd.month || report.month_number).padStart(2, "0")}${pd.year ? "/" + pd.year : ""} com recorde de ${fmtNum(pd.minutes)} min (${fmtNum(pd.plays)} plays)`
      : "—";

    const ph = s.peak_hour;
    let peakHourStr = "";
    if (ph) {
      if (typeof ph === "object") {
        peakHourStr = ph.label || (ph.hour !== undefined ? `${String(ph.hour).padStart(2, "0")}h` : "");
        if (ph.plays) peakHourStr += ` (${fmtNum(ph.plays)} plays no pico)`;
      } else {
        peakHourStr = `${String(ph).padStart(2, "0")}:00h`;
      }
    }
    els.labPeakHourText.textContent = peakHourStr
      ? `Concentração máxima às ${peakHourStr}`
      : "Distribuição homogênea ao longo do dia";

    // 3. Conquistas & Troféus
    renderMatheusAchievements(report);

    // 4. Batalha / Comparador de 2 Meses
    populateCompareSelectors(allTime ? (state.index && state.index.default_month) : report.month);

    // 5. Mosaico de Capas 3×3
    refreshMatheusMosaic();
  }

  function renderMatheusAchievements(report) {
    if (!report || !els.labAchievementsGrid) return;
    const s = report.summary || {};
    const d = s.delta_vs_prev || {};
    const allTime = isAllTimeReport(report);
    const madPct = (s.periods && s.periods.madrugada && s.periods.madrugada.pct) || 0;
    const peakMin = (s.peak_day && s.peak_day.minutes) || 0;

    els.labAchievementsTitle.textContent = allTime
      ? "🏆 Conquistas & Troféus de Todos os Tempos"
      : "🏆 Conquistas & Troféus do Mês";

    const badges = [
      {
        icon: "🌙",
        title: "Coruja da Madrugada",
        desc: `${madPct}% das músicas entre 00h e 06h`,
        unlocked: s.dominant_period === "madrugada" || madPct >= 25
      },
      {
        icon: "⏱️",
        title: allTime ? "Lenda 250h+" : "Maratonista 50h+",
        desc: `${fmtNum(s.total_minutes)} min (${s.total_hours || 0}h)`,
        unlocked: allTime ? (s.total_hours || 0) >= 250 : (s.total_minutes || 0) >= 3000
      },
      {
        icon: "🧭",
        title: allTime ? "Enciclopédia 1.000+" : "Caçador de Sons",
        desc: (!allTime && d.new_artists_count)
          ? `${fmtNum(d.new_artists_count)} artistas inéditos`
          : `${fmtNum(s.unique_artists)} artistas distintos`,
        unlocked: allTime
          ? (s.unique_artists || 0) >= 1000
          : (d.new_artists_count || 0) >= 150 || (s.unique_artists || 0) >= 350
      },
      {
        icon: "🔁",
        title: "Fiel ao Repeat",
        desc: `Taxa de repetição ${(s.repeat_ratio || 1).toFixed(2)}x`,
        unlocked: (s.repeat_ratio || 0) >= 1.6
      },
      {
        icon: "🔥",
        title: allTime ? "Maratona 30+ Dias" : "Sequência Imbatível",
        desc: `${s.longest_streak_days || 0} dias seguidos ouvindo`,
        unlocked: allTime ? (s.longest_streak_days || 0) >= 30 : (s.longest_streak_days || 0) >= 14
      },
      {
        icon: "⚡",
        title: "Dia Lendário",
        desc: `Pico diário de ${fmtNum(peakMin)} min`,
        unlocked: peakMin >= 240
      }
    ];

    const unlockedCount = badges.filter((b) => b.unlocked).length;
    if (els.labAchievementsBadge) {
      els.labAchievementsBadge.textContent = `${unlockedCount}/${badges.length} Desbloqueadas`;
    }

    els.labAchievementsGrid.innerHTML = badges
      .map(
        (b) => `
          <div class="achievement-pill ${b.unlocked ? "is-unlocked" : "is-locked"}">
            <div class="ach-icon">${b.icon}</div>
            <div class="ach-body">
              <div class="ach-title-row">
                <strong>${escapeHtml(b.title)}</strong>
                <span class="ach-state">${b.unlocked ? "✓ DESBLOQUEADA" : "BLOQUEADA"}</span>
              </div>
              <span class="ach-desc">${escapeHtml(b.desc)}</span>
            </div>
          </div>
        `
      )
      .join("");
  }

  function populateCompareSelectors(currentMonthKey) {
    if (!els.compareMonthA || !els.compareMonthB || !state.index) return;
    const months = state.index.months || [];
    if (months.length < 2) {
      if (els.labCompareResults) {
        els.labCompareResults.innerHTML = `<p class="compare-empty">Aguardando pelo menos 2 meses arquivados para comparar lado a lado.</p>`;
      }
      return;
    }

    const prevA = els.compareMonthA.value;
    const prevB = els.compareMonthB.value;
    const curIdx = months.findIndex((m) => m.month === currentMonthKey);
    const defaultA = (curIdx >= 0 && currentMonthKey) || months[0].month;
    const defaultB = months[curIdx + 1] ? months[curIdx + 1].month : months[0].month === defaultA ? months[1].month : months[0].month;

    const valA = months.some((m) => m.month === prevA) ? prevA : defaultA;
    let valB = months.some((m) => m.month === prevB) ? prevB : defaultB;
    if (valA === valB) valB = defaultB;

    const optsHtml = months
      .map((m) => `<option value="${escapeHtml(m.month)}">${escapeHtml(m.label)} (${fmtNum(m.total_minutes)} min)</option>`)
      .join("");

    els.compareMonthA.innerHTML = optsHtml;
    els.compareMonthB.innerHTML = optsHtml;
    els.compareMonthA.value = valA;
    els.compareMonthB.value = valB;

    renderMonthComparison();
  }

  async function renderMonthComparison() {
    if (!els.compareMonthA || !els.compareMonthB || !els.labCompareResults) return;
    const keyA = els.compareMonthA.value;
    const keyB = els.compareMonthB.value;
    if (!keyA || !keyB) return;

    els.labCompareResults.innerHTML = `<p class="compare-empty">Comparando ${escapeHtml(keyA)} vs ${escapeHtml(keyB)}...</p>`;
    try {
      const [repA, repB] = await Promise.all([loadMonthReport(keyA), loadMonthReport(keyB)]);
      const sA = repA.summary || {};
      const sB = repB.summary || {};

      const rows = [
        { label: "Minutos Ouvidos", vA: sA.total_minutes || 0, vB: sB.total_minutes || 0, fmt: (v) => `${fmtNum(v)} min` },
        { label: "Reproduções Reais", vA: sA.total_plays || 0, vB: sB.total_plays || 0, fmt: (v) => `${fmtNum(v)} plays` },
        { label: "Artistas Únicos", vA: sA.unique_artists || 0, vB: sB.unique_artists || 0, fmt: (v) => `${fmtNum(v)} artistas` },
        { label: "Taxa de Repeat", vA: Number(sA.repeat_ratio || 1), vB: Number(sB.repeat_ratio || 1), fmt: (v) => `${v.toFixed(2)}x` }
      ];

      let winsA = 0;
      let winsB = 0;
      rows.forEach((r) => {
        if (r.vA > r.vB) winsA++;
        else if (r.vB > r.vA) winsB++;
      });

      if (els.labCompareBadge) {
        els.labCompareBadge.textContent =
          winsA > winsB
            ? `🏆 ${repA.short_label || repA.label} venceu (${winsA}×${winsB})`
            : winsB > winsA
              ? `🏆 ${repB.short_label || repB.label} venceu (${winsB}×${winsA})`
              : `🤝 Empate técnico (${winsA}×${winsB})`;
      }

      const topArtA = (repA.top_artists && repA.top_artists[0] && repA.top_artists[0].name) || "—";
      const topArtB = (repB.top_artists && repB.top_artists[0] && repB.top_artists[0].name) || "—";
      const topTrkA = (repA.top_tracks && repA.top_tracks[0] && repA.top_tracks[0].name) || "—";
      const topTrkB = (repB.top_tracks && repB.top_tracks[0] && repB.top_tracks[0].name) || "—";

      const rowsHtml = rows
        .map((r) => {
          const maxV = Math.max(1, r.vA, r.vB);
          const pctA = Math.round((r.vA / maxV) * 100);
          const pctB = Math.round((r.vB / maxV) * 100);
          const aWins = r.vA > r.vB;
          const bWins = r.vB > r.vA;
          return `
            <div class="compare-metric-row">
              <div class="compare-side left ${aWins ? "is-winner" : ""}">
                <span class="compare-val">${aWins ? "🏆 " : ""}${escapeHtml(r.fmt(r.vA))}</span>
                <div class="compare-bar-track"><div class="compare-bar-fill" style="width:${pctA}%"></div></div>
              </div>
              <div class="compare-center-label">${escapeHtml(r.label)}</div>
              <div class="compare-side right ${bWins ? "is-winner" : ""}">
                <span class="compare-val">${bWins ? "🏆 " : ""}${escapeHtml(r.fmt(r.vB))}</span>
                <div class="compare-bar-track"><div class="compare-bar-fill" style="width:${pctB}%"></div></div>
              </div>
            </div>
          `;
        })
        .join("");

      els.labCompareResults.innerHTML = `
        <div class="compare-duel-grid">${rowsHtml}</div>
        <div class="compare-champions-row">
          <div class="champ-box">
            <span class="mini-label">${escapeHtml(repA.label)} · Líderes</span>
            <strong>🎤 ${escapeHtml(topArtA)}</strong>
            <span>🎵 ${escapeHtml(topTrkA)}</span>
          </div>
          <div class="champ-box">
            <span class="mini-label">${escapeHtml(repB.label)} · Líderes</span>
            <strong>🎤 ${escapeHtml(topArtB)}</strong>
            <span>🎵 ${escapeHtml(topTrkB)}</span>
          </div>
        </div>
      `;
    } catch (err) {
      els.labCompareResults.innerHTML = `<p class="compare-empty">Não foi possível comparar: ${escapeHtml(err.message)}</p>`;
    }
  }

  async function refreshMatheusMosaic() {
    if (!state.currentReport || !els.matheusMosaicCanvas || !window.SpotifyExporter || !window.SpotifyExporter.renderMosaicCanvas) return;
    if (els.labMosaicStatus) els.labMosaicStatus.textContent = "Renderizando 3×3...";
    try {
      await window.SpotifyExporter.renderMosaicCanvas(els.matheusMosaicCanvas, buildExportReport(state.currentReport), {
        theme: state.exportTheme,
        cardShape: state.exportCardShape,
        fontStyle: state.exportFontStyle,
        finish: state.exportFinish,
        handle: state.handle,
        customQuote: state.customQuote
      });
      if (els.labMosaicStatus) els.labMosaicStatus.textContent = "1080×1080 HD Pronto";
    } catch (err) {
      console.error(err);
      if (els.labMosaicStatus) els.labMosaicStatus.textContent = "Erro no mosaico";
    }
  }

  function exportMonthCsv(report) {
    if (!report) return;
    const view = getActiveRankings(report);
    const tracks = view.tracks || [];
    const headers = ["Posição", "Música", "Artista", "Álbum", "Reproduções", "Minutos", "Duração Segundos", "Spotify URL"];
    const rows = tracks.map((t) => [
      t.rank || 0,
      `"${String(t.name || "").replace(/"/g, '""')}"`,
      `"${String(t.artist_names || "").replace(/"/g, '""')}"`,
      `"${String((t.album && t.album.name) || "").replace(/"/g, '""')}"`,
      t.plays || 0,
      t.minutes || 0,
      t.duration_ms ? Math.round(t.duration_ms / 1000) : 0,
      t.url || ""
    ]);
    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    triggerDownload(blob, `spotify-${report.month}-top-musicas.csv`);
  }

  function applyThemeCategoryFilter(cat) {
    state.exportThemeCat = cat;
    els.ctrlThemeCat.querySelectorAll("[data-cat]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.cat === cat);
    });
    els.ctrlTheme.querySelectorAll("[data-theme]").forEach((btn) => {
      const cats = (btn.dataset.cat || "").split(/\s+/);
      const visible = cat === "all" || cats.includes(cat);
      btn.classList.toggle("is-hidden-cat", !visible);
    });
  }

  async function selectMonth(monthKey) {
    if (!monthKey) return;
    state.currentMonthKey = monthKey;
    state.selectedDay = null;
    state.tracksLimit = 5;
    state.artistsLimit = 5;
    state.albumsLimit = 5;

    const url = new URL(window.location.href);
    url.searchParams.set("mes", monthKey);
    window.history.replaceState({}, "", url.toString());

    renderArchiveBar();
    setStatusBanner("");

    try {
      const report = await loadMonthReport(monthKey);
      state.currentReport = report;
      renderHero(report);
      renderRankings(report);
      renderCuradoria(report);
      renderRhythm(report);
      renderMatheusProLab(report);
      await refreshPreview();
    } catch (err) {
      console.error(err);
      setStatusBanner(`Não foi possível carregar os dados de ${monthKey}: ${err.message}`);
    }
  }

  function bindEvents() {
    // 10 estilos visuais da UI + toggle orgânico
    if (els.uiThemeSwitcher) {
      els.uiThemeSwitcher.querySelectorAll("[data-ui-theme]").forEach((btn) => {
        btn.addEventListener("click", () => applyUiTheme(btn.dataset.uiTheme, true));
      });
    }

    if (els.btnUiShape) {
      els.btnUiShape.addEventListener("click", () => {
        const order = ["organic", "tech", "default"];
        const next = order[(order.indexOf(state.uiShape) + 1) % order.length];
        applyUiShape(next, true);
      });
    }

    // Navegação entre períodos (Todos os Tempos + Meses)
    els.btnPrevMonth.addEventListener("click", () => {
      const keys = getPeriodKeys();
      const idx = keys.findIndex((k) => k === state.currentMonthKey);
      if (idx >= 0 && idx < keys.length - 1) selectMonth(keys[idx + 1]);
    });

    els.btnNextMonth.addEventListener("click", () => {
      const keys = getPeriodKeys();
      const idx = keys.findIndex((k) => k === state.currentMonthKey);
      if (idx > 0) selectMonth(keys[idx - 1]);
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft") els.btnPrevMonth.click();
      if (e.key === "ArrowRight") els.btnNextMonth.click();
    });

    // Alternar fonte dos dados
    els.btnSourceReal.addEventListener("click", () => {
      state.dataSource = "real";
      if (state.currentReport) {
        renderHero(state.currentReport);
        renderRankings(state.currentReport);
      }
    });

    els.btnSourceShort.addEventListener("click", () => {
      if (els.btnSourceShort.disabled) return;
      state.dataSource = "spotify_api";
      if (state.currentReport) {
        renderHero(state.currentReport);
        renderRankings(state.currentReport);
      }
    });

    // Busca & ordenação dos rankings
    if (els.inputRankSearch) {
      els.inputRankSearch.addEventListener("input", () => {
        state.rankSearch = els.inputRankSearch.value;
        if (state.currentReport) renderRankings(state.currentReport);
      });
    }

    if (els.ctrlRankSort) {
      els.ctrlRankSort.querySelectorAll("[data-sort]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.rankSort = btn.dataset.sort;
          els.ctrlRankSort.querySelectorAll("[data-sort]").forEach((b) => b.classList.toggle("is-active", b === btn));
          if (state.currentReport) renderRankings(state.currentReport);
        });
      });
    }

    // Expandir Top 5 -> Top 20 -> Top 50
    els.btnToggleArtists.addEventListener("click", () => {
      if (!state.currentReport) return;
      const view = getActiveRankings(state.currentReport);
      state.artistsLimit = cycleLimit(state.artistsLimit, view.artists.length);
      renderRankings(state.currentReport);
    });

    els.btnToggleTracks.addEventListener("click", () => {
      if (!state.currentReport) return;
      const view = getActiveRankings(state.currentReport);
      state.tracksLimit = cycleLimit(state.tracksLimit, view.tracks.length);
      renderRankings(state.currentReport);
    });

    els.btnToggleAlbums.addEventListener("click", () => {
      if (!state.currentReport) return;
      const view = getActiveRankings(state.currentReport);
      state.albumsLimit = cycleLimit(state.albumsLimit, view.albums.length);
      renderRankings(state.currentReport);
    });

    // Controles do Estúdio Instagram
    els.ctrlFormat.querySelectorAll("[data-format]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.exportFormat = btn.dataset.format;
        els.ctrlFormat.querySelectorAll("[data-format]").forEach((b) => b.classList.toggle("is-active", b === btn));
        refreshPreview();
      });
    });

    els.ctrlCarouselRatio.querySelectorAll("[data-ratio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.carouselRatio = btn.dataset.ratio;
        els.ctrlCarouselRatio.querySelectorAll("[data-ratio]").forEach((b) => b.classList.toggle("is-active", b === btn));
        refreshPreview();
      });
    });

    els.ctrlMode.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.exportMode = btn.dataset.mode;
        els.ctrlMode.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("is-active", b === btn));
        refreshPreview();
      });
    });

    if (els.ctrlThemeCat) {
      els.ctrlThemeCat.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => applyThemeCategoryFilter(btn.dataset.cat));
      });
    }

    els.ctrlTheme.querySelectorAll("[data-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.exportTheme = btn.dataset.theme;
        els.ctrlTheme.querySelectorAll("[data-theme]").forEach((b) => b.classList.toggle("is-active", b === btn));
        refreshPreview();
        refreshMatheusMosaic();
      });
    });

    if (els.btnRandomTheme) {
      els.btnRandomTheme.addEventListener("click", () => {
        const allBtns = Array.from(els.ctrlTheme.querySelectorAll("[data-theme]:not(.is-hidden-cat)"));
        const pool = allBtns.filter((b) => b.dataset.theme !== state.exportTheme);
        const pick = (pool.length ? pool : allBtns)[Math.floor(Math.random() * (pool.length || allBtns.length))];
        if (pick) pick.click();
      });
    }

    if (els.ctrlCardShape) {
      els.ctrlCardShape.querySelectorAll("[data-card-shape]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.exportCardShape = btn.dataset.cardShape;
          els.ctrlCardShape.querySelectorAll("[data-card-shape]").forEach((b) => b.classList.toggle("is-active", b === btn));
          refreshPreview();
          refreshMatheusMosaic();
        });
      });
    }

    if (els.ctrlFontStyle) {
      els.ctrlFontStyle.querySelectorAll("[data-font-style]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.exportFontStyle = btn.dataset.fontStyle;
          els.ctrlFontStyle.querySelectorAll("[data-font-style]").forEach((b) => b.classList.toggle("is-active", b === btn));
          refreshPreview();
          refreshMatheusMosaic();
        });
      });
    }

    if (els.ctrlFinish) {
      els.ctrlFinish.querySelectorAll("[data-finish]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.exportFinish = btn.dataset.finish;
          els.ctrlFinish.querySelectorAll("[data-finish]").forEach((b) => b.classList.toggle("is-active", b === btn));
          refreshPreview();
          refreshMatheusMosaic();
        });
      });
    }

    els.ctrlExportSource.querySelectorAll("[data-export-source]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        state.exportSource = btn.dataset.exportSource;
        els.ctrlExportSource.querySelectorAll("[data-export-source]").forEach((b) => b.classList.toggle("is-active", b === btn));
        refreshPreview();
        refreshMatheusMosaic();
      });
    });

    els.carouselStrip.querySelectorAll("[data-slide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.carouselSlideIdx = Number(btn.dataset.slide) || 0;
        els.carouselStrip.querySelectorAll("[data-slide]").forEach((b) => b.classList.toggle("is-active", b === btn));
        refreshPreview();
      });
    });

    let handleTimer = null;
    els.inputHandle.addEventListener("input", () => {
      state.handle = els.inputHandle.value;
      try {
        localStorage.setItem(HANDLE_STORAGE_KEY, state.handle);
      } catch (_) {}
      clearTimeout(handleTimer);
      handleTimer = setTimeout(() => {
        refreshPreview();
        refreshMatheusMosaic();
      }, 220);
    });

    let quoteTimer = null;
    if (els.inputCustomQuote) {
      els.inputCustomQuote.addEventListener("input", () => {
        state.customQuote = els.inputCustomQuote.value;
        clearTimeout(quoteTimer);
        quoteTimer = setTimeout(refreshPreview, 220);
      });
    }

    els.chkShowMetrics.addEventListener("change", () => {
      state.showMetrics = els.chkShowMetrics.checked;
      refreshPreview();
    });

    els.btnDownloadMain.addEventListener("click", handleDownloadMain);
    els.btnDownloadSlide.addEventListener("click", handleDownloadCurrentSlide);
    if (els.btnCopyImage) els.btnCopyImage.addEventListener("click", handleCopyImage);
    if (els.btnCopyCaption) els.btnCopyCaption.addEventListener("click", handleCopyCaption);
    els.btnShareImage.addEventListener("click", handleShareImage);

    // Mini-player 30s
    if (els.btnAudioToggle) {
      els.btnAudioToggle.addEventListener("click", () => {
        if (!state.audio) return;
        if (state.audio.paused) {
          state.audio.play().catch(() => {});
          els.btnAudioToggle.textContent = "Pausar";
        } else {
          state.audio.pause();
          els.btnAudioToggle.textContent = "Tocar";
        }
      });
    }
    if (els.btnAudioClose) {
      els.btnAudioClose.addEventListener("click", stopAudioPreview);
    }

    // Ferramentas Pro Matheus
    if (els.btnMatheusDlJson) {
      els.btnMatheusDlJson.addEventListener("click", () => {
        if (!state.currentReport) return;
        const blob = new Blob([JSON.stringify(state.currentReport, null, 2)], { type: "application/json" });
        triggerDownload(blob, `spotify-${state.currentReport.month}-relatorio-completo.json`);
      });
    }

    if (els.btnMatheusDlCsv) {
      els.btnMatheusDlCsv.addEventListener("click", () => {
        if (!state.currentReport) return;
        exportMonthCsv(state.currentReport);
      });
    }

    if (els.btnMatheusCoverPlaylist) {
      els.btnMatheusCoverPlaylist.addEventListener("click", () => {
        state.exportFormat = "playlist";
        state.exportMode = "poster";
        els.ctrlFormat.querySelectorAll("[data-format]").forEach((b) => b.classList.toggle("is-active", b.dataset.format === "playlist"));
        els.ctrlMode.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("is-active", b.dataset.mode === "poster"));
        const sec = qs("estudio-instagram");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
        refreshPreview();
      });
    }

    if (els.compareMonthA) els.compareMonthA.addEventListener("change", renderMonthComparison);
    if (els.compareMonthB) els.compareMonthB.addEventListener("change", renderMonthComparison);
    if (els.btnMatheusRefreshMosaic) els.btnMatheusRefreshMosaic.addEventListener("click", refreshMatheusMosaic);
    if (els.btnMatheusDlMosaic) {
      els.btnMatheusDlMosaic.addEventListener("click", async () => {
        if (!state.currentReport || !els.matheusMosaicCanvas) return;
        await refreshMatheusMosaic();
        const blob = await window.SpotifyExporter.canvasToBlob(els.matheusMosaicCanvas);
        triggerDownload(blob, `spotify-${state.currentReport.month}-mosaico-3x3.png`);
      });
    }
  }

  function cacheElements() {
    els.uiThemeSwitcher = qs("ui-theme-switcher");
    els.btnUiShape = qs("btn-ui-shape");
    els.archiveStats = qs("archive-stats");
    els.monthPills = qs("month-pills");
    els.btnPrevMonth = qs("btn-prev-month");
    els.btnNextMonth = qs("btn-next-month");
    els.statusBanner = qs("status-banner");
    els.editionBadge = qs("edition-badge");
    els.personalityPill = qs("personality-pill");
    els.coverageNote = qs("coverage-note");
    els.monthTitle = qs("month-title");
    els.personalitySubtitle = qs("personality-subtitle");
    els.btnSourceReal = qs("btn-source-real");
    els.btnSourceShort = qs("btn-source-short");
    els.spotlightArtist = qs("spotlight-artist");
    els.spotlightTrack = qs("spotlight-track");
    els.spotlightAlbum = qs("spotlight-album");
    els.kpiMinutes = qs("kpi-minutes");
    els.kpiMinutesSub = qs("kpi-minutes-sub");
    els.kpiPlays = qs("kpi-plays");
    els.kpiPlaysSub = qs("kpi-plays-sub");
    els.kpiArtists = qs("kpi-artists");
    els.kpiArtistsSub = qs("kpi-artists-sub");
    els.kpiPeakLabel = qs("kpi-peak-label");
    els.kpiPeakDay = qs("kpi-peak-day");
    els.kpiPeakDaySub = qs("kpi-peak-day-sub");
    els.funStatsGrid = qs("fun-stats-grid");
    els.quartersPanel = qs("quarters-panel");
    els.quartersBadge = qs("quarters-badge");
    els.quartersGrid = qs("quarters-grid");
    els.rankingsKicker = qs("rankings-kicker");
    els.rankingsNote = qs("rankings-note");
    els.inputRankSearch = qs("input-rank-search");
    els.ctrlRankSort = qs("ctrl-rank-sort");
    els.topTracksList = qs("top-tracks-list");
    els.topArtistsList = qs("top-artists-list");
    els.topAlbumsList = qs("top-albums-list");
    els.btnToggleTracks = qs("btn-toggle-tracks");
    els.btnToggleArtists = qs("btn-toggle-artists");
    els.btnToggleAlbums = qs("btn-toggle-albums");
    els.curadoriaKicker = qs("curadoria-kicker");
    els.obsessionBadge = qs("obsession-badge");
    els.obsessionContent = qs("obsession-content");
    els.repeatBadge = qs("repeat-badge");
    els.genresBody = qs("genres-body");
    els.albumsCountBadge = qs("albums-count-badge");
    els.topAlbumsGrid = qs("top-albums-grid");
    els.discoveriesTitle = qs("discoveries-title");
    els.discoveriesBadge = qs("discoveries-badge");
    els.discoveriesGrid = qs("discoveries-grid");
    els.peakHourBadge = qs("peak-hour-badge");
    els.hourlyChartWrap = qs("hourly-chart-wrap");
    els.periodsRow = qs("periods-row");
    els.peakWeekdayBadge = qs("peak-weekday-badge");
    els.weekdayChartWrap = qs("weekday-chart-wrap");
    els.weekdayNote = qs("weekday-note");
    els.calendarTitle = qs("calendar-title");
    els.calendarWeekdays = qs("calendar-weekdays");
    els.streakBadge = qs("streak-badge");
    els.calendarGrid = qs("calendar-grid");
    els.calendarInspector = qs("calendar-inspector");
    els.evolutionChartWrap = qs("evolution-chart-wrap");
    els.ctrlFormat = qs("ctrl-format");
    els.groupCarouselRatio = qs("group-carousel-ratio");
    els.ctrlCarouselRatio = qs("ctrl-carousel-ratio");
    els.groupCardMode = qs("group-card-mode");
    els.ctrlMode = qs("ctrl-mode");
    els.ctrlThemeCat = qs("ctrl-theme-cat");
    els.ctrlTheme = qs("ctrl-theme");
    els.btnRandomTheme = qs("btn-random-theme");
    els.ctrlCardShape = qs("ctrl-card-shape");
    els.ctrlFontStyle = qs("ctrl-font-style");
    els.ctrlFinish = qs("ctrl-finish");
    els.ctrlExportSource = qs("ctrl-export-source");
    els.btnExportShort = qs("btn-export-short");
    els.inputHandle = qs("input-handle");
    els.inputCustomQuote = qs("input-custom-quote");
    els.chkShowMetrics = qs("chk-show-metrics");
    els.btnDownloadMain = qs("btn-download-main");
    els.btnDownloadSlide = qs("btn-download-slide");
    els.btnCopyImage = qs("btn-copy-image");
    els.btnCopyCaption = qs("btn-copy-caption");
    els.btnShareImage = qs("btn-share-image");
    els.exportFeedback = qs("export-feedback");
    els.previewMeta = qs("preview-meta");
    els.previewStatus = qs("preview-status");
    els.carouselStrip = qs("carousel-strip");
    els.previewCanvas = qs("export-preview-canvas");

    // Mini-player 30s
    els.previewAudioBar = qs("preview-audio-bar");
    els.previewAudioCover = qs("preview-audio-cover");
    els.previewAudioTitle = qs("preview-audio-title");
    els.previewAudioArtist = qs("preview-audio-artist");
    els.btnAudioToggle = qs("btn-audio-toggle");
    els.btnAudioClose = qs("btn-audio-close");

    // Elementos Exclusivos Laboratório Matheus Edition
    els.labDominantPeriodBadge = qs("lab-dominant-period-badge");
    els.labVibeTag = qs("lab-vibe-tag");
    els.labVibeDesc = qs("lab-vibe-desc");
    els.labPeriodsProgress = qs("lab-periods-progress");
    els.labRepeatRatio = qs("lab-repeat-ratio");
    els.labExplorationScore = qs("lab-exploration-score");
    els.labDeltaTitle = qs("lab-delta-title");
    els.labDeltaRef = qs("lab-delta-ref");
    els.labDeltaMinLabel = qs("lab-delta-min-label");
    els.labDeltaMinVal = qs("lab-delta-min-val");
    els.labDeltaMinPct = qs("lab-delta-min-pct");
    els.labDeltaPlaysLabel = qs("lab-delta-plays-label");
    els.labDeltaPlaysVal = qs("lab-delta-plays-val");
    els.labDeltaPlaysPct = qs("lab-delta-plays-pct");
    els.labInsight1Title = qs("lab-insight-1-title");
    els.labNewArtistsText = qs("lab-new-artists-text");
    els.labPeakRecordText = qs("lab-peak-record-text");
    els.labPeakHourText = qs("lab-peak-hour-text");
    els.btnMatheusDlJson = qs("btn-matheus-dl-json");
    els.btnMatheusDlCsv = qs("btn-matheus-dl-csv");
    els.btnMatheusCoverPlaylist = qs("btn-matheus-cover-playlist");
    els.labAchievementsTitle = qs("lab-achievements-title");
    els.labAchievementsBadge = qs("lab-achievements-badge");
    els.labAchievementsGrid = qs("lab-achievements-grid");
    els.labCompareBadge = qs("lab-compare-badge");
    els.compareMonthA = qs("compare-month-a");
    els.compareMonthB = qs("compare-month-b");
    els.labCompareResults = qs("lab-compare-results");
    els.labMosaicStatus = qs("lab-mosaic-status");
    els.matheusMosaicCanvas = qs("matheus-mosaic-canvas");
    els.btnMatheusDlMosaic = qs("btn-matheus-dl-mosaic");
    els.btnMatheusRefreshMosaic = qs("btn-matheus-refresh-mosaic");
  }

  async function init() {
    cacheElements();
    try {
      const savedTheme = localStorage.getItem(UI_THEME_STORAGE_KEY);
      if (savedTheme && UI_THEME_META[savedTheme]) {
        applyUiTheme(savedTheme, false);
      } else {
        applyUiTheme("obsidian", false);
      }
      const savedShape = localStorage.getItem(UI_SHAPE_STORAGE_KEY);
      applyUiShape(savedShape || "organic", false);
      const savedHandle = localStorage.getItem(HANDLE_STORAGE_KEY);
      if (savedHandle) {
        state.handle = savedHandle;
        els.inputHandle.value = savedHandle;
      }
    } catch (_) {
      applyUiTheme("obsidian", false);
      applyUiShape("organic", false);
    }

    bindEvents();

    try {
      const index = await fetchJson(`${DATA_BASE}/index.json`);
      state.index = index;
      const params = new URLSearchParams(window.location.search);
      const requested = params.get("mes");
      const validSet = new Set(getPeriodKeys());
      const initialMonth = requested && validSet.has(requested)
        ? requested
        : (index.has_all_time ? "all_time" : index.default_month);
      if (!initialMonth) {
        setStatusBanner("Nenhum período foi arquivado ainda em spotify/monthly/index.json.");
        return;
      }
      await selectMonth(initialMonth);
    } catch (err) {
      console.error(err);
      setStatusBanner(`Erro ao inicializar Máquina do Tempo: ${err.message}`);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
