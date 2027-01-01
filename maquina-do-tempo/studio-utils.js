(function (global) {
  "use strict";

  const noiseCache = new Map();

  function fmtNum(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return "0";
    return Math.round(v).toLocaleString("pt-BR");
  }

  function safeStr(v, fallback = "—") {
    if (v === null || v === undefined) return fallback;
    const s = String(v).trim();
    return s.length ? s : fallback;
  }

  function getPeriodLabel(report) {
    if (!report) return "Retrospectiva";
    return safeStr(report.label, "Retrospectiva");
  }

  function getShortPeriod(report) {
    if (!report) return "ACERVO";
    return safeStr(report.short_label, String(report.year || "2026"));
  }

  function getHandle(options) {
    const h = (options && options.handle ? String(options.handle) : "@Antuness.matheus").trim();
    return h || "@Antuness.matheus";
  }

  function getHourlyArray(report) {
    const arr = report && Array.isArray(report.hourly_distribution) ? report.hourly_distribution : [];
    const out = [];
    for (let i = 0; i < 24; i++) {
      const val = Number(arr[i] || 0);
      out.push(Number.isFinite(val) ? val : 0);
    }
    return out;
  }

  function truncateText(ctx, text, maxWidth) {
    const raw = String(text ?? "");
    if (maxWidth <= 4) return "";
    if (ctx.measureText(raw).width <= maxWidth) return raw;
    let out = raw;
    while (out.length > 1 && ctx.measureText(out + "…").width > maxWidth) {
      out = out.slice(0, -1);
    }
    return out + "…";
  }

  function drawTruncatedText(ctx, text, x, y, maxWidth, align = "left", baseline = "alphabetic") {
    ctx.save();
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    ctx.fillText(truncateText(ctx, text, maxWidth), x, y);
    ctx.restore();
  }

  function drawFitText(ctx, text, x, y, maxWidth, maxSize, minSize, fontBuilder, align = "left", baseline = "alphabetic") {
    const raw = String(text ?? "");
    let size = maxSize;
    while (size > minSize) {
      ctx.font = fontBuilder(size);
      if (ctx.measureText(raw).width <= maxWidth) break;
      size -= 2;
    }
    ctx.save();
    ctx.font = fontBuilder(size);
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    ctx.fillText(truncateText(ctx, raw, maxWidth), x, y);
    ctx.restore();
    return size;
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines, align = "left") {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return 0;
    const lines = [];
    let current = "";
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = w;
        if (lines.length >= maxLines) break;
      }
    }
    if (current && lines.length < maxLines) lines.push(current);
    if (lines.length === maxLines) {
      lines[maxLines - 1] = truncateText(ctx, lines[maxLines - 1], maxWidth);
    }
    ctx.save();
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    lines.forEach((line, idx) => {
      ctx.fillText(line, x, y + idx * lineHeight);
    });
    ctx.restore();
    return lines.length * lineHeight;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function archPath(ctx, x, y, w, h) {
    const r = w / 2;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + r);
    ctx.arc(x + r, y + r, r, Math.PI, 0, false);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, x, y, w, h, opts = {}) {
    const {
      shape = "rect", // rect | round | circle | arch | torn
      radius = 0,
      filter = "none",
      fallbackBg = "#1C1F1D",
      fallbackColor = "#EAE6DF",
      label = "♪",
      borderColor = null,
      borderWidth = 1.5,
      tint = null,
      tintAlpha = 0.25,
      halftone = false
    } = opts;

    const trace = () => {
      if (shape === "circle") {
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
        ctx.closePath();
      } else if (shape === "arch") {
        archPath(ctx, x, y, w, h);
      } else if (shape === "round" && radius > 0) {
        roundRectPath(ctx, x, y, w, h, radius);
      } else if (shape === "torn") {
        ctx.beginPath();
        ctx.moveTo(x, y + 4);
        const steps = 10;
        for (let i = 1; i <= steps; i++) {
          ctx.lineTo(x + (w * i) / steps, y + (i % 2 === 0 ? 5 : 0));
        }
        ctx.lineTo(x + w, y + h - 4);
        for (let i = steps - 1; i >= 0; i--) {
          ctx.lineTo(x + (w * i) / steps, y + h - (i % 2 === 0 ? 5 : 0));
        }
        ctx.closePath();
      } else {
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.closePath();
      }
    };

    ctx.save();
    trace();
    ctx.clip();

    if (img) {
      if (filter && filter !== "none") ctx.filter = filter;
      const scale = Math.max(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      ctx.filter = "none";
    } else {
      ctx.fillStyle = fallbackBg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = fallbackColor;
      ctx.font = `700 ${Math.max(18, Math.round(Math.min(w, h) * 0.28))}px "Space Grotesk", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const initials = String(label || "♪").trim().slice(0, 2).toUpperCase();
      ctx.fillText(initials, x + w / 2, y + h / 2);
    }

    if (tint) {
      ctx.globalAlpha = tintAlpha;
      ctx.fillStyle = tint;
      ctx.fillRect(x, y, w, h);
      ctx.globalAlpha = 1;
    }

    if (halftone) {
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      const step = 8;
      for (let py = y; py < y + h; py += step) {
        for (let px = x + ((py / step) % 2) * (step / 2); px < x + w; px += step) {
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();

    if (borderColor) {
      ctx.save();
      trace();
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = borderWidth;
      ctx.stroke();
      ctx.restore();
    }
  }

  function getNoiseCanvas(size = 180, alpha = 22) {
    const key = `${size}_${alpha}`;
    if (noiseCache.has(key)) return noiseCache.get(key);
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const octx = off.getContext("2d");
    const imgData = octx.createImageData(size, size);
    const d = imgData.data;
    let seed = 1337;
    for (let i = 0; i < d.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const v = seed & 255;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = alpha;
    }
    octx.putImageData(imgData, 0, 0);
    noiseCache.set(key, off);
    return off;
  }

  function drawGrainOverlay(ctx, W, H, alpha = 0.08) {
    const tile = getNoiseCanvas(180, Math.round(alpha * 255));
    ctx.save();
    const pat = ctx.createPattern(tile, "repeat");
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  function drawBarcode(ctx, x, y, w, h, color, labelText) {
    ctx.save();
    ctx.fillStyle = color;
    const pattern = [2, 4, 1.5, 3, 5, 2, 1.5, 4, 2.5, 3.5, 2, 4.5, 1.5, 3, 2, 5, 2.5, 1.5, 4, 3];
    let cx = x;
    let idx = 0;
    const barH = labelText ? h - 18 : h;
    while (cx < x + w - 4) {
      const bw = pattern[idx % pattern.length];
      if (idx % 2 === 0) ctx.fillRect(cx, y, Math.min(bw, x + w - cx), barH);
      cx += bw + 1.8;
      idx++;
    }
    if (labelText) {
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(labelText, x + w / 2, y + h);
    }
    ctx.restore();
  }

  function drawCassette(ctx, cx, cy, w, h, opts = {}) {
    const {
      shellColor = "#1F2224",
      labelBg = "#F5EED8",
      accentColor = "#EA580C",
      inkColor = "#18181B",
      title = "MIXTAPE",
      sub = "SIDE A",
      translucent = false
    } = opts;

    const x = cx - w / 2;
    const y = cy - h / 2;
    ctx.save();

    // Corpo da fita K7
    roundRectPath(ctx, x, y, w, h, 24);
    ctx.fillStyle = translucent ? "rgba(35, 38, 44, 0.86)" : shellColor;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.stroke();

    // Parafusos nos 4 cantos
    const screwPos = [
      [x + 24, y + 24],
      [x + w - 24, y + 24],
      [x + 24, y + h - 24],
      [x + w - 24, y + h - 24]
    ];
    screwPos.forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#8A8F94";
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(sx - 4, sy - 4);
      ctx.lineTo(sx + 4, sy + 4);
      ctx.strokeStyle = "#222";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Etiqueta adesiva
    const lx = x + w * 0.08;
    const ly = y + h * 0.11;
    const lw = w * 0.84;
    const lh = h * 0.58;
    roundRectPath(ctx, lx, ly, lw, lh, 12);
    ctx.fillStyle = labelBg;
    ctx.fill();

    // Faixa superior da etiqueta
    ctx.fillStyle = accentColor;
    ctx.fillRect(lx, ly + 18, lw, 14);
    ctx.fillStyle = "#18181B";
    ctx.fillRect(lx, ly + 36, lw, 4);

    // Título manuscrito na etiqueta
    ctx.fillStyle = inkColor;
    ctx.font = `700 ${Math.round(w * 0.048)}px "Permanent Marker", cursive, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(truncateText(ctx, title, lw - 40), cx, ly + 86);

    ctx.font = `700 ${Math.round(w * 0.025)}px "Courier Prime", monospace`;
    ctx.fillStyle = accentColor;
    ctx.fillText(sub, cx, ly + 114);

    // Janela dos carretéis
    const winW = lw * 0.62;
    const winH = lh * 0.36;
    const winX = cx - winW / 2;
    const winY = ly + lh - winH - 16;
    roundRectPath(ctx, winX, winY, winW, winH, 10);
    ctx.fillStyle = "#111315";
    ctx.fill();
    ctx.strokeStyle = "#444";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Fita magnética interna
    ctx.fillStyle = "#3B281E";
    ctx.fillRect(winX + 20, winY + winH * 0.25, winW - 40, winH * 0.5);

    // Dois carretéis dentados
    const reelR = winH * 0.36;
    [cx - winW * 0.28, cx + winW * 0.28].forEach((rx) => {
      const ry = winY + winH / 2;
      ctx.beginPath();
      ctx.arc(rx, ry, reelR, 0, Math.PI * 2);
      ctx.fillStyle = "#EAE6DF";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rx, ry, reelR * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = "#111315";
      ctx.fill();
      for (let t = 0; t < 6; t++) {
        const ang = (t * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(rx + Math.cos(ang) * reelR * 0.45, ry + Math.sin(ang) * reelR * 0.45);
        ctx.lineTo(rx + Math.cos(ang) * reelR * 0.85, ry + Math.sin(ang) * reelR * 0.85);
        ctx.strokeStyle = "#111315";
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    });

    // Trapézio inferior da fita
    ctx.beginPath();
    ctx.moveTo(x + w * 0.22, y + h);
    ctx.lineTo(x + w * 0.28, y + h * 0.78);
    ctx.lineTo(x + w * 0.72, y + h * 0.78);
    ctx.lineTo(x + w * 0.78, y + h);
    ctx.closePath();
    ctx.fillStyle = "#121417";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
  }

  function drawRadial24hChart(ctx, cx, cy, maxR, innerR, hourly, opts = {}) {
    const {
      barColor = "#00F5D4",
      peakColor = "#B8FF3C",
      ringColor = "rgba(255,255,255,0.18)",
      labelColor = "#94A3B8",
      mode = "bars" // bars | radar | constellation | clock
    } = opts;

    const maxVal = Math.max(1, ...hourly);
    ctx.save();

    // Anéis concêntricos
    [0.35, 0.68, 1].forEach((frac) => {
      ctx.beginPath();
      ctx.arc(cx, cy, innerR + (maxR - innerR) * frac, 0, Math.PI * 2);
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = frac === 1 ? 1.8 : 1;
      ctx.stroke();
    });

    // Linhas de quadrante 00h, 06h, 12h, 18h
    for (let h = 0; h < 24; h += 6) {
      const ang = (h / 24) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * innerR, cy + Math.sin(ang) * innerR);
      ctx.lineTo(cx + Math.cos(ang) * maxR, cy + Math.sin(ang) * maxR);
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    const pts = [];
    for (let h = 0; h < 24; h++) {
      const ang = (h / 24) * Math.PI * 2 - Math.PI / 2;
      const ratio = hourly[h] / maxVal;
      const r = innerR + (maxR - innerR) * Math.max(0.08, ratio);
      pts.push({ h, ang, ratio, r, x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r });
    }

    if (mode === "radar") {
      ctx.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      ctx.fillStyle = barColor;
      ctx.globalAlpha = 0.25;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = barColor;
      ctx.lineWidth = 3;
      ctx.stroke();
      pts.forEach((p) => {
        if (p.ratio >= 0.72) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
          ctx.fillStyle = peakColor;
          ctx.fill();
        }
      });
    } else if (mode === "constellation") {
      ctx.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      ctx.strokeStyle = barColor;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.globalAlpha = 1;
      pts.forEach((p) => {
        const starR = 2.5 + p.ratio * 6.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, starR, 0, Math.PI * 2);
        ctx.fillStyle = p.ratio >= 0.72 ? peakColor : "#FFFFFF";
        ctx.fill();
      });
    } else {
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(p.ang) * innerR, cy + Math.sin(p.ang) * innerR);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = p.ratio >= 0.75 ? peakColor : barColor;
        ctx.lineWidth = mode === "clock" ? 8 : 10;
        ctx.lineCap = "round";
        ctx.stroke();
      });
    }

    // Rótulos cardeais
    ctx.fillStyle = labelColor;
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("00h", cx, cy - maxR - 22);
    ctx.fillText("06h", cx + maxR + 30, cy);
    ctx.fillText("12h", cx, cy + maxR + 24);
    ctx.fillText("18h", cx - maxR - 30, cy);

    ctx.restore();
  }

  function draw24hBars(ctx, x, y, w, h, hourly, opts = {}) {
    const {
      barColor = "#1ED760",
      peakColor = "#F59E0B",
      trackColor = "rgba(255,255,255,0.1)",
      labelColor = "#94A3B8",
      rounded = 4
    } = opts;

    const maxVal = Math.max(1, ...hourly);
    const gap = 6;
    const bw = (w - gap * 23) / 24;
    const chartH = h - 28;
    ctx.save();
    for (let i = 0; i < 24; i++) {
      const bx = x + i * (bw + gap);
      const ratio = hourly[i] / maxVal;
      const bh = Math.max(6, ratio * chartH);
      if (trackColor) {
        ctx.fillStyle = trackColor;
        if (rounded > 0) roundRectPath(ctx, bx, y, bw, chartH, rounded);
        else { ctx.beginPath(); ctx.rect(bx, y, bw, chartH); }
        ctx.fill();
      }
      ctx.fillStyle = ratio >= 0.78 ? peakColor : barColor;
      if (rounded > 0) roundRectPath(ctx, bx, y + chartH - bh, bw, bh, rounded);
      else { ctx.beginPath(); ctx.rect(bx, y + chartH - bh, bw, bh); }
      ctx.fill();

      if (i % 6 === 0 || i === 23) {
        ctx.fillStyle = labelColor;
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(`${String(i).padStart(2, "0")}h`, bx + bw / 2, y + h);
      }
    }
    ctx.restore();
  }

  function draw24hWave(ctx, x, y, w, h, hourly, opts = {}) {
    const {
      strokeColor = "#22D3EE",
      fillColor = "rgba(34,211,238,0.18)",
      gridColor = "rgba(255,255,255,0.1)",
      labelColor = "#94A3B8"
    } = opts;

    const maxVal = Math.max(1, ...hourly);
    const chartH = h - 28;
    const step = w / 23;
    ctx.save();

    // Grade horizontal
    [0.25, 0.5, 0.75, 1].forEach((f) => {
      const gy = y + chartH * (1 - f);
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x + w, gy);
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    const pts = hourly.map((val, i) => ({
      px: x + i * step,
      py: y + chartH - (val / maxVal) * (chartH - 12) - 4
    }));

    ctx.beginPath();
    ctx.moveTo(pts[0].px, y + chartH);
    pts.forEach((p, idx) => {
      if (idx === 0) ctx.lineTo(p.px, p.py);
      else {
        const prev = pts[idx - 1];
        const mx = (prev.px + p.px) / 2;
        ctx.bezierCurveTo(mx, prev.py, mx, p.py, p.px, p.py);
      }
    });
    ctx.lineTo(pts[pts.length - 1].px, y + chartH);
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();

    ctx.beginPath();
    pts.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.px, p.py);
      else {
        const prev = pts[idx - 1];
        const mx = (prev.px + p.px) / 2;
        ctx.bezierCurveTo(mx, prev.py, mx, p.py, p.px, p.py);
      }
    });
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = labelColor;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    [0, 6, 12, 18, 23].forEach((i) => {
      ctx.fillText(`${String(i).padStart(2, "0")}h`, x + i * step, y + h);
    });

    ctx.restore();
  }

  function getSlideData(report, options) {
    const s = (report && report.summary) || {};
    const artists = (report && report.top_artists) || [];
    const tracks = (report && report.top_tracks) || [];
    const albums = (report && report.top_albums) || [];
    const discoveries = (report && report.new_discoveries) || [];
    const hourly = getHourlyArray(report);
    const periods = s.periods || {};
    const domKey = s.dominant_period || "noite";
    const domPeriod = periods[domKey] || { label: "Noite", pct: 0 };
    const peakHour = s.peak_hour || { label: "—", plays: 0 };
    const peakDay = s.peak_day || null;
    const handle = getHandle(options);
    const periodLabel = getPeriodLabel(report);
    const shortPeriod = getShortPeriod(report);
    const quote = (options && options.customQuote ? String(options.customQuote).trim() : "") || safeStr(s.personality_subtitle, "");
    return {
      s, artists, tracks, albums, discoveries, hourly, periods, domKey, domPeriod,
      peakHour, peakDay, handle, periodLabel, shortPeriod, quote,
      a1: artists[0] || {},
      t1: tracks[0] || {},
      al1: albums[0] || {},
      showMetrics: options ? options.showMetrics !== false : true
    };
  }

  global.SpotifyStudioUtils = {
    fmtNum,
    safeStr,
    getPeriodLabel,
    getShortPeriod,
    getHandle,
    getHourlyArray,
    truncateText,
    drawTruncatedText,
    drawFitText,
    drawWrappedText,
    roundRectPath,
    archPath,
    drawCoverImage,
    drawGrainOverlay,
    drawBarcode,
    drawCassette,
    drawRadial24hChart,
    draw24hBars,
    draw24hWave,
    getSlideData
  };
})(window);
