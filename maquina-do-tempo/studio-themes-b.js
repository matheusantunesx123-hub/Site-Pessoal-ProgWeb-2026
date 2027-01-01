(function (global) {
  "use strict";

  const U = () => global.SpotifyStudioUtils;
  const normMode = (m) => global.SpotifyStudioThemesA.normMode(m);
  const drawFooterLine = (...args) => global.SpotifyStudioThemesA.drawFooterLine(...args);

  // =========================================================================
  // TEMA 13 — JORNAL ANTIGO / NEWSPAPER EDITORIAL
  // =========================================================================
  function renderNewspaper(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Papel jornal envelhecido
    ctx.fillStyle = "#EFE7D6";
    ctx.fillRect(0, 0, W, H);
    u.drawGrainOverlay(ctx, W, H, 0.06);

    const pad = 54;
    // Cabeçalho clássico de jornal
    ctx.fillStyle = "#1A1815";
    ctx.textAlign = "center";
    u.drawFitText(ctx, "GAZETA MUSICAL", W / 2, isStory ? 130 : 104, W - pad * 2, isStory ? 104 : 84, 48, (sz) => `800 ${sz}px "Playfair Display", Georgia, serif`, "center");

    ctx.lineWidth = 3;
    ctx.strokeStyle = "#1A1815";
    ctx.beginPath(); ctx.moveTo(pad, isStory ? 150 : 122); ctx.lineTo(W - pad, isStory ? 150 : 122); ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(pad, isStory ? 158 : 130); ctx.lineTo(W - pad, isStory ? 158 : 130); ctx.stroke();

    ctx.font = '700 18px "Courier Prime", monospace';
    ctx.fillText(`EDIÇÃO: ${d.periodLabel.toUpperCase()}   •   TIRAGEM: ${u.fmtNum(d.s.total_plays)} PLAYS   •   ${d.handle.toUpperCase()}`, W / 2, isStory ? 186 : 156);
    ctx.beginPath(); ctx.moveTo(pad, isStory ? 202 : 172); ctx.lineTo(W - pad, isStory ? 202 : 172); ctx.stroke();
    ctx.textAlign = "left";

    const topY = isStory ? 235 : 198;
    if (mode === "capa") {
      ctx.fillStyle = "#1A1815";
      u.drawFitText(ctx, `${u.safeStr(d.a1.name).toUpperCase()} DOMINA AS PARADAS`, pad, topY + 56, W - pad * 2, isStory ? 66 : 52, 28, (sz) => `800 ${sz}px "Playfair Display", serif`);
      const imSz = isStory ? 520 : 370;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - imSz / 2, topY + 95, imSz, imSz, {
        filter: "grayscale(1) sepia(0.25) contrast(1.15)",
        borderColor: "#1A1815",
        borderWidth: 2,
        label: d.a1.name
      });
      ctx.font = 'italic 400 22px "Libre Baskerville", serif';
      ctx.textAlign = "center";
      ctx.fillText(`Fig. 1 — ${u.safeStr(d.a1.name)} acumulou ${u.fmtNum(d.a1.plays)} reproduções no período.`, W / 2, topY + imSz + 135);
      ctx.textAlign = "left";
      ctx.font = '400 26px "Libre Baskerville", serif';
      u.drawWrappedText(ctx, d.quote, pad, topY + imSz + 195, W - pad * 2, 36, 3);
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#1A1815";
      ctx.font = '800 48px "Playfair Display", serif';
      ctx.fillText("Boletim Horário de Audição", pad, topY + 40);
      u.draw24hBars(ctx, pad, topY + 90, W - pad * 2, isStory ? 540 : 370, d.hourly, {
        barColor: "#1A1815",
        peakColor: "#8B1E1E",
        trackColor: "rgba(26,24,21,0.08)",
        labelColor: "#1A1815",
        rounded: 0
      });
      ctx.font = '400 28px "Libre Baskerville", serif';
      ctx.fillText(`O pico de circulação ocorreu às ${u.safeStr(d.peakHour.label)} (${u.safeStr(d.domPeriod.label)}).`, pad, topY + (isStory ? 700 : 510));
    } else {
      // Poster / Músicas / Artistas em colunas de jornal
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);

      if (mode === "poster") {
        ctx.fillStyle = "#1A1815";
        u.drawFitText(ctx, `${u.fmtNum(d.s.total_minutes)} MINUTOS DE MÚSICA`, pad, topY + 52, W - pad * 2, 60, 32, (sz) => `800 ${sz}px "Playfair Display", serif`);
        const imW = 340;
        const imH = isStory ? 340 : 250;
        u.drawCoverImage(ctx, imgs.get(d.a1.image), pad, topY + 86, imW, imH, {
          filter: "grayscale(1) sepia(0.25)",
          borderColor: "#1A1815",
          borderWidth: 2,
          label: d.a1.name
        });
        ctx.font = '700 20px "Courier Prime", monospace';
        ctx.fillText("DESTAQUE DA REDAÇÃO", pad + imW + 30, topY + 115);
        ctx.font = '800 42px "Playfair Display", serif';
        u.drawTruncatedText(ctx, u.safeStr(d.a1.name), pad + imW + 30, topY + 170, W - pad * 2 - imW - 30);
        ctx.font = '400 22px "Libre Baskerville", serif';
        u.drawWrappedText(ctx, d.quote, pad + imW + 30, topY + 220, W - pad * 2 - imW - 30, 32, 4);

        // Filete separador
        const listTop = topY + imH + 135;
        ctx.beginPath(); ctx.moveTo(pad, listTop - 25); ctx.lineTo(W - pad, listTop - 25); ctx.stroke();
        ctx.font = '700 22px "Courier Prime", monospace';
        ctx.fillText("COLUNA MUSICAL // TOP 5", pad, listTop + 8);
        let ly = listTop + 56;
        const step = isStory ? 118 : 74;
        items.forEach((it, i) => {
          ctx.font = '700 26px "Playfair Display", serif';
          u.drawTruncatedText(ctx, `${i + 1}. ${it.name}`, pad, ly, W - pad * 2 - 140);
          ctx.textAlign = "right";
          ctx.font = '700 20px "Courier Prime", monospace';
          ctx.fillText(`${u.fmtNum(it.plays)}×`, W - pad, ly);
          ctx.textAlign = "left";
          ly += step;
        });
      } else {
        ctx.fillStyle = "#1A1815";
        ctx.font = '800 48px "Playfair Display", serif';
        ctx.fillText(isArt ? "Personalidades da Edição" : "Parada Editorial", pad, topY + 42);
        let y = topY + 92;
        const step = isStory ? 265 : 180;
        items.forEach((it, i) => {
          const imSz = step - 38;
          u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, {
            filter: "grayscale(1) sepia(0.25)",
            borderColor: "#1A1815",
            borderWidth: 2,
            label: it.name
          });
          ctx.fillStyle = "#8B1E1E";
          ctx.font = '700 20px "Courier Prime", monospace';
          ctx.fillText(`ARTIGO 0${i + 1}`, pad + imSz + 26, y + 36);
          ctx.fillStyle = "#1A1815";
          ctx.font = `700 ${isStory ? 36 : 28}px "Playfair Display", serif`;
          u.drawTruncatedText(ctx, it.name, pad + imSz + 26, y + 82, W - pad * 2 - imSz - 36);
          ctx.font = '400 22px "Libre Baskerville", serif';
          u.drawTruncatedText(ctx, `${u.fmtNum(it.plays)} reproduções · ${u.fmtNum(it.minutes)} min`, pad + imSz + 26, y + 122, W - pad * 2 - imSz - 36);
          y += step;
        });
      }
    }

    drawFooterLine(ctx, W, H, `GAZETA MUSICAL · ${d.shortPeriod}`, d.handle, "#1A1815", '700 18px "Courier Prime", monospace');
  }

  // =========================================================================
  // TEMA 14 — CONSTELAÇÕES / ATLAS CELESTE
  // =========================================================================
  function renderConstellations(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Céu espacial profundo + nebulosa
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.38, 40, W * 0.5, H * 0.5, H * 0.75);
    bg.addColorStop(0, "#191E46");
    bg.addColorStop(0.55, "#0B1026");
    bg.addColorStop(1, "#050711");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Campo de estrelas determinístico
    ctx.save();
    let seed = 42;
    for (let i = 0; i < 120; i++) {
      seed = (seed * 16807) % 2147483647;
      const sx = (seed % W);
      seed = (seed * 16807) % 2147483647;
      const sy = (seed % H);
      const r = (i % 5 === 0) ? 2.4 : 1.1;
      ctx.fillStyle = i % 7 === 0 ? "#FDE047" : "rgba(255,255,255,0.65)";
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    const pad = 64;
    ctx.textAlign = "center";
    ctx.fillStyle = "#F5D061";
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(`ATLAS CELESTE // ${d.periodLabel.toUpperCase()}`, W / 2, isStory ? 105 : 80);

    if (mode === "ritmo") {
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 50px "Playfair Display", serif';
      ctx.fillText("Constelação das 24 Horas", W / 2, isStory ? 175 : 140);
      const cy = isStory ? 720 : 530;
      u.drawRadial24hChart(ctx, W / 2, cy, isStory ? 340 : 240, 72, d.hourly, {
        barColor: "#93C5FD",
        peakColor: "#F5D061",
        ringColor: "rgba(245, 208, 97, 0.25)",
        labelColor: "#F5D061",
        mode: "constellation"
      });
      ctx.fillStyle = "#F5D061";
      ctx.font = '600 26px "JetBrains Mono", monospace';
      ctx.fillText(`ESTRELA ZÊNITE: ${u.safeStr(d.peakHour.label)} BRT`, W / 2, isStory ? 1200 : 870);
    } else if (mode === "capa") {
      const cx = W / 2;
      const cy = isStory ? 560 : 410;
      const sz = isStory ? 440 : 320;
      ctx.strokeStyle = "rgba(245, 208, 97, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, sz / 2 + 40, 0, Math.PI * 2); ctx.stroke();
      u.drawCoverImage(ctx, imgs.get(d.a1.image), cx - sz / 2, cy - sz / 2, sz, sz, {
        shape: "circle",
        borderColor: "#F5D061",
        borderWidth: 3,
        label: d.a1.name
      });
      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, u.safeStr(d.a1.name), W / 2, cy + sz / 2 + 120, W - pad * 2, 74, 34, (s) => `700 ${s}px "Playfair Display", serif`, "center");
      ctx.fillStyle = "#93C5FD";
      ctx.font = '600 24px "JetBrains Mono", monospace';
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MINUTOS SOB AS ESTRELAS`, W / 2, cy + sz / 2 + 175);
    } else {
      // Poster / Artistas / Músicas com nós estelares conectados
      const isArt = mode === "musicas" ? false : true;
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 48px "Playfair Display", serif';
      ctx.fillText(mode === "musicas" ? "Constelação de Faixas" : "Estrelas Principais", W / 2, isStory ? 175 : 140);
      ctx.textAlign = "left";

      const coords = isStory
        ? [[220, 420], [740, 540], [280, 820], [720, 1080], [320, 1340]]
        : [[220, 320], [740, 410], [280, 620], [720, 810], [320, 990]];

      // Linhas da constelação conectando ranking 1 -> 5
      ctx.save();
      ctx.strokeStyle = "rgba(245, 208, 97, 0.48)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      coords.forEach(([cx, cy], idx) => (idx === 0 ? ctx.moveTo(cx, cy) : ctx.lineTo(cx, cy)));
      ctx.stroke();
      ctx.restore();

      items.forEach((it, idx) => {
        const [cx, cy] = coords[idx];
        const r = idx === 0 ? 115 : 74;
        const imUrl = isArt ? it.image : (it.album && it.album.image);
        u.drawCoverImage(ctx, imgs.get(imUrl), cx - r, cy - r, r * 2, r * 2, {
          shape: "circle",
          borderColor: idx === 0 ? "#F5D061" : "#93C5FD",
          borderWidth: idx === 0 ? 4 : 2,
          label: it.name
        });
        const onLeft = cx > W / 2;
        const tx = onLeft ? cx - r - 24 : cx + r + 24;
        ctx.textAlign = onLeft ? "right" : "left";
        ctx.fillStyle = "#F5D061";
        ctx.font = '700 18px "JetBrains Mono", monospace';
        ctx.fillText(`★ #0${idx + 1}`, tx, cy - 12);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `700 ${idx === 0 ? 34 : 26}px "Playfair Display", serif`;
        u.drawTruncatedText(ctx, it.name, tx, cy + 24, 380, onLeft ? "right" : "left");
      });
      ctx.textAlign = "left";
    }

    drawFooterLine(ctx, W, H, `ATLAS MUSICAL · ${d.shortPeriod}`, d.handle, "#F5D061");
  }

  // =========================================================================
  // TEMA 15 — VHS / ANALOG BROADCAST
  // =========================================================================
  function renderVHS(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#0C0D14";
    ctx.fillRect(0, 0, W, H);

    // Linhas de rastreamento CRT / VHS
    ctx.fillStyle = "rgba(255,255,255,0.035)";
    for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2);
    // Faixa de tracking analógico
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    ctx.fillRect(0, H * 0.78, W, 18);

    const pad = 64;
    // Indicadores REC ● e PLAY ▶
    ctx.fillStyle = "#EF4444";
    ctx.beginPath(); ctx.arc(pad + 14, isStory ? 105 : 80, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '400 38px "VT323", monospace';
    ctx.fillText("REC", pad + 38, isStory ? 116 : 92);
    ctx.textAlign = "right";
    ctx.fillStyle = "#22D3EE";
    ctx.fillText("PLAY ▶  SP  00:42:18", W - pad, isStory ? 116 : 92);
    ctx.textAlign = "left";

    // Título com leve aberração cromática RGB
    const titleY = isStory ? 215 : 170;
    const titleText = `FITA: ${d.periodLabel.toUpperCase()}`;
    ctx.font = `900 ${isStory ? 62 : 50}px "Archivo Black", sans-serif`;
    ctx.fillStyle = "rgba(239, 68, 68, 0.75)";
    u.drawTruncatedText(ctx, titleText, pad - 4, titleY, W - pad * 2);
    ctx.fillStyle = "rgba(34, 211, 238, 0.75)";
    u.drawTruncatedText(ctx, titleText, pad + 4, titleY, W - pad * 2);
    ctx.fillStyle = "#FFFFFF";
    u.drawTruncatedText(ctx, titleText, pad, titleY, W - pad * 2);

    if (mode === "capa") {
      const sz = isStory ? 540 : 390;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - sz / 2, isStory ? 310 : 230, sz, sz, {
        filter: "contrast(1.18) saturate(0.82)",
        borderColor: "#22D3EE",
        borderWidth: 3,
        label: d.a1.name
      });
      ctx.fillStyle = "#FACC15";
      ctx.font = '400 54px "VT323", monospace';
      ctx.textAlign = "center";
      u.drawTruncatedText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, isStory ? 935 : 685, W - pad * 2, "center");
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '400 36px "VT323", monospace';
      ctx.fillText(`GRAVAÇÃO: ${u.fmtNum(d.s.total_minutes)} MIN · ${u.fmtNum(d.s.total_plays)} PLAYS`, W / 2, isStory ? 990 : 735);
      ctx.textAlign = "left";
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#22D3EE";
      ctx.font = '400 42px "VT323", monospace';
      ctx.fillText("SINAL DE VÍDEO // 24H BRT", pad, isStory ? 310 : 240);
      u.draw24hBars(ctx, pad, isStory ? 355 : 275, W - pad * 2, isStory ? 540 : 380, d.hourly, {
        barColor: "#22D3EE",
        peakColor: "#EF4444",
        trackColor: "rgba(255,255,255,0.08)",
        labelColor: "#FACC15",
        rounded: 0
      });
      ctx.fillStyle = "#FACC15";
      ctx.font = '400 42px "VT323", monospace';
      ctx.fillText(`PICO DE TRANSMISSÃO: ${u.safeStr(d.peakHour.label)}`, pad, isStory ? 975 : 725);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      let y = isStory ? 290 : 225;
      const step = isStory ? 255 : 175;
      items.forEach((it, i) => {
        const imSz = step - 34;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, {
          filter: "contrast(1.15) saturate(0.85)",
          borderColor: "rgba(255,255,255,0.45)",
          borderWidth: 2,
          label: it.name
        });
        ctx.fillStyle = "#FACC15";
        ctx.font = '400 32px "VT323", monospace';
        ctx.fillText(`CENA 0${i + 1} // ${u.fmtNum(it.plays)}×`, pad + imSz + 26, y + 40);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `400 ${isStory ? 44 : 36}px "VT323", monospace`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), pad + imSz + 26, y + 92, W - pad * 2 - imSz - 40);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `CH-03 // ${d.shortPeriod}`, d.handle, "#FFFFFF", '400 32px "VT323", monospace');
  }

  // =========================================================================
  // TEMA 16 — POLAROID / SCRAPBOOK
  // =========================================================================
  function renderPolaroid(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Mesa / caderno creme texturizado
    ctx.fillStyle = "#EAE2D3";
    ctx.fillRect(0, 0, W, H);
    u.drawGrainOverlay(ctx, W, H, 0.05);

    const drawPolaroidCard = (img, cx, cy, sz, angle, caption, tapeColor = "rgba(217, 179, 130, 0.78)") => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      const pw = sz + 44;
      const ph = sz + 118;
      ctx.fillStyle = "rgba(0,0,0,0.14)";
      ctx.fillRect(-pw / 2 + 8, -ph / 2 + 10, pw, ph);
      ctx.fillStyle = "#FAF8F4";
      ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      u.drawCoverImage(ctx, img, -sz / 2, -ph / 2 + 22, sz, sz, { label: caption });
      // Fita adesiva no topo
      ctx.fillStyle = tapeColor;
      ctx.fillRect(-75, -ph / 2 - 14, 150, 32);
      ctx.fillStyle = "#1F2937";
      ctx.font = '700 26px "Permanent Marker", cursive';
      ctx.textAlign = "center";
      u.drawTruncatedText(ctx, caption, 0, ph / 2 - 30, sz, "center");
      ctx.restore();
    };

    const pad = 64;
    ctx.fillStyle = "#1F2937";
    ctx.font = '700 54px "Permanent Marker", cursive';
    ctx.fillText(`Diário · ${d.periodLabel}`, pad, isStory ? 115 : 90);

    if (mode === "capa") {
      drawPolaroidCard(imgs.get(d.a1.image), W / 2, isStory ? 720 : 520, isStory ? 600 : 420, -0.03, u.safeStr(d.a1.name));
      ctx.fillStyle = "#374151";
      ctx.font = '700 26px "Courier Prime", monospace';
      ctx.textAlign = "center";
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} min ouvidos · ${u.fmtNum(d.s.total_plays)} plays`, W / 2, isStory ? 1290 : 940);
      ctx.textAlign = "left";
    } else if (mode === "ritmo") {
      if (imgs.get(d.a1.image)) {
        drawPolaroidCard(imgs.get(d.a1.image), W - 260, isStory ? 350 : 280, 220, 0.06, u.safeStr(d.a1.name));
      } else {
        ctx.save();
        ctx.translate(W - 230, isStory ? 320 : 250);
        ctx.rotate(0.06);
        ctx.fillStyle = "#FAF8F4";
        ctx.fillRect(-130, -90, 260, 180);
        ctx.fillStyle = "rgba(217, 179, 130, 0.78)";
        ctx.fillRect(-60, -104, 120, 28);
        ctx.fillStyle = "#DC2626";
        ctx.font = '700 24px "Permanent Marker", cursive';
        ctx.textAlign = "center";
        ctx.fillText("TURNO PICO", 0, -16);
        ctx.fillStyle = "#1F2937";
        ctx.font = '700 44px "Courier Prime", monospace';
        ctx.fillText(u.safeStr(d.peakHour.label), 0, 42);
        ctx.restore();
      }
      ctx.fillStyle = "#1F2937";
      ctx.font = '700 30px "Courier Prime", monospace';
      ctx.fillText("ANOTAÇÕES DE HORÁRIO (24H)", pad, isStory ? 240 : 190);
      u.draw24hBars(ctx, pad, isStory ? 590 : 450, W - pad * 2, isStory ? 500 : 340, d.hourly, {
        barColor: "#1F2937",
        peakColor: "#DC2626",
        trackColor: "rgba(31,41,55,0.1)",
        labelColor: "#1F2937",
        rounded: 4
      });
      ctx.fillText(`Pico anotado: ${u.safeStr(d.peakHour.label)}`, pad, isStory ? 1180 : 860);
    } else if (mode === "poster") {
      drawPolaroidCard(imgs.get(d.a1.image), 300, isStory ? 440 : 345, isStory ? 360 : 260, -0.04, `#1 ${u.safeStr(d.a1.name)}`);
      drawPolaroidCard(imgs.get(d.t1.album && d.t1.album.image), 750, isStory ? 560 : 420, isStory ? 300 : 220, 0.05, `#1 ${u.safeStr(d.t1.name)}`);
      let y = isStory ? 890 : 665;
      ctx.fillStyle = "#DC2626";
      ctx.font = '700 28px "Permanent Marker", cursive';
      ctx.fillText("FAVORITAS DO MÊS:", pad, y);
      y += 50;
      d.tracks.slice(0, 5).forEach((t, i) => {
        ctx.fillStyle = "#1F2937";
        ctx.font = '700 26px "Courier Prime", monospace';
        u.drawTruncatedText(ctx, `${i + 1}. ${t.name} — ${u.safeStr(t.artist_names)}`, pad, y, W - pad * 2);
        y += isStory ? 66 : 48;
      });
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 4);
      const positions = isStory
        ? [[290, 470, -0.04], [780, 470, 0.04], [290, 1080, 0.03], [780, 1080, -0.03]]
        : [[290, 360, -0.04], [780, 360, 0.04], [290, 810, 0.03], [780, 810, -0.03]];
      items.forEach((it, idx) => {
        const [cx, cy, ang] = positions[idx];
        const imUrl = isArt ? it.image : (it.album && it.album.image);
        drawPolaroidCard(imgs.get(imUrl), cx, cy, isStory ? 320 : 230, ang, `#${idx + 1} ${it.name}`);
      });
    }

    drawFooterLine(ctx, W, H, `SCRAPBOOK · ${d.shortPeriod}`, d.handle, "#1F2937", '700 20px "Courier Prime", monospace');
  }

  // =========================================================================
  // TEMA 17 — ART DÉCO / GOLDEN AGE
  // =========================================================================
  function renderArtDeco(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#0B0D0C";
    ctx.fillRect(0, 0, W, H);

    // Moldura dupla dourada + cantos escalonados Art Déco
    const gold = "#D4AF37";
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(56, 56, W - 112, H - 112);

    // Raios solares geométricos sutis no topo
    ctx.save();
    ctx.strokeStyle = "rgba(212, 175, 55, 0.14)";
    ctx.lineWidth = 1.5;
    for (let a = -6; a <= 6; a++) {
      ctx.beginPath();
      ctx.moveTo(W / 2, 56);
      ctx.lineTo(W / 2 + a * 120, isStory ? 440 : 320);
      ctx.stroke();
    }
    ctx.restore();

    const pad = 84;
    ctx.textAlign = "center";
    ctx.fillStyle = gold;
    ctx.font = '700 20px "Montserrat", sans-serif';
    ctx.fillText(`SOIRÉE MUSICALE  ◆  ${d.periodLabel.toUpperCase()}`, W / 2, isStory ? 115 : 95);

    if (mode === "capa" || mode === "poster") {
      const sz = isStory ? 440 : 310;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - sz / 2, isStory ? 175 : 135, sz, sz, {
        shape: "arch",
        borderColor: gold,
        borderWidth: 4,
        label: d.a1.name
      });
      ctx.fillStyle = "#FAF5E8";
      u.drawFitText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, isStory ? 705 : 515, W - pad * 2, 72, 34, (s) => `700 ${s}px "Cinzel", "Playfair Display", serif`, "center");
      ctx.fillStyle = gold;
      ctx.font = '600 24px "Montserrat", sans-serif';
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MINUTOS  ◆  ${u.fmtNum(d.s.total_plays)} REPRODUÇÕES`, W / 2, isStory ? 755 : 558);

      if (mode === "poster") {
        let y = isStory ? 855 : 635;
        const step = isStory ? 128 : 88;
        d.tracks.slice(0, 5).forEach((t, i) => {
          ctx.fillStyle = gold;
          ctx.font = '700 22px "Cinzel", serif';
          ctx.fillText(`✦  0${i + 1}  ✦`, W / 2, y);
          ctx.fillStyle = "#FAF5E8";
          ctx.font = `600 ${isStory ? 30 : 24}px "Montserrat", sans-serif`;
          u.drawTruncatedText(ctx, `${t.name} — ${u.safeStr(t.artist_names)}`, W / 2, y + 36, W - pad * 2, "center");
          y += step;
        });
      }
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#FAF5E8";
      ctx.font = '700 46px "Cinzel", serif';
      ctx.fillText("CADÊNCIA NOTURNA", W / 2, isStory ? 190 : 155);
      u.drawRadial24hChart(ctx, W / 2, isStory ? 720 : 530, isStory ? 320 : 230, 80, d.hourly, {
        barColor: gold,
        peakColor: "#FAF5E8",
        ringColor: "rgba(212,175,55,0.28)",
        labelColor: gold,
        mode: "clock"
      });
      ctx.fillStyle = gold;
      ctx.font = '600 26px "Montserrat", sans-serif';
      ctx.fillText(`APOGEU ÀS ${u.safeStr(d.peakHour.label)} BRT`, W / 2, isStory ? 1175 : 855);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#FAF5E8";
      ctx.font = '700 48px "Cinzel", serif';
      ctx.fillText(isArt ? "GRANDES NOMES" : "REPERTÓRIO DE OURO", W / 2, isStory ? 185 : 150);
      ctx.textAlign = "left";
      let y = isStory ? 255 : 200;
      const step = isStory ? 255 : 175;
      items.forEach((it, i) => {
        const imSz = step - 34;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, {
          shape: "arch",
          borderColor: gold,
          borderWidth: 2.5,
          label: it.name
        });
        ctx.fillStyle = gold;
        ctx.font = '700 22px "Cinzel", serif';
        ctx.fillText(`NO. 0${i + 1}`, pad + imSz + 28, y + 44);
        ctx.fillStyle = "#FAF5E8";
        ctx.font = `700 ${isStory ? 34 : 26}px "Cinzel", serif`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), pad + imSz + 28, y + 92, W - pad * 2 - imSz - 36);
        ctx.fillStyle = "#C9B98A";
        ctx.font = '500 20px "Montserrat", sans-serif';
        ctx.fillText(`${u.fmtNum(it.plays)} plays · ${u.fmtNum(it.minutes)} min`, pad + imSz + 28, y + 132);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `GOLDEN AGE · ${d.shortPeriod}`, d.handle, gold, '600 16px "Montserrat", sans-serif', 74, 72);
  }

  // =========================================================================
  // TEMA 18 — MEMPHIS DESIGN / POP GEOMETRIC
  // =========================================================================
  function renderMemphis(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#FFF1D0";
    ctx.fillRect(0, 0, W, H);

    // Padrões Memphis (zigue-zagues, bolinhas, triângulos)
    ctx.save();
    ctx.fillStyle = "#FF4D8D";
    ctx.beginPath(); ctx.arc(120, 140, 80, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#06B6D4";
    ctx.fillRect(W - 220, 70, 150, 150);
    ctx.strokeStyle = "#18181B";
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let x = 60; x < 340; x += 28) {
      const y = H - 140 + ((x / 28) % 2 === 0 ? -16 : 16);
      if (x === 60) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    const pad = 64;
    const drawPopBox = (x, y, w, h, bg) => {
      ctx.fillStyle = "#18181B";
      ctx.fillRect(x + 10, y + 10, w, h);
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = 4;
      ctx.strokeRect(x, y, w, h);
    };

    drawPopBox(pad, isStory ? 90 : 65, W - pad * 2, 100, "#FACC15");
    ctx.fillStyle = "#18181B";
    u.drawFitText(ctx, `POP MIX // ${d.periodLabel.toUpperCase()}`, pad + 26, isStory ? 158 : 132, W - pad * 2 - 52, 46, 26, (s) => `800 ${s}px "Syne", sans-serif`);

    if (mode === "capa") {
      const sz = isStory ? 500 : 360;
      drawPopBox(W / 2 - sz / 2 - 16, (isStory ? 260 : 200) - 16, sz + 32, sz + 32, "#06B6D4");
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - sz / 2, isStory ? 260 : 200, sz, sz, { borderColor: "#18181B", borderWidth: 4, label: d.a1.name });
      drawPopBox(pad, isStory ? 860 : 620, W - pad * 2, 160, "#FF4D8D");
      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, isStory ? 955 : 715, W - pad * 2 - 40, 62, 30, (s) => `800 ${s}px "Syne", sans-serif`, "center");
    } else if (mode === "ritmo") {
      drawPopBox(pad, isStory ? 240 : 195, W - pad * 2, isStory ? 640 : 450, "#FFFFFF");
      u.draw24hBars(ctx, pad + 24, isStory ? 280 : 225, W - pad * 2 - 48, isStory ? 560 : 390, d.hourly, {
        barColor: "#06B6D4",
        peakColor: "#FF4D8D",
        trackColor: "rgba(24,24,27,0.08)",
        labelColor: "#18181B",
        rounded: 6
      });
      ctx.fillStyle = "#18181B";
      ctx.font = '800 32px "Space Grotesk", sans-serif';
      ctx.fillText(`PICO POP: ${u.safeStr(d.peakHour.label)} · ${u.safeStr(d.domPeriod.label).toUpperCase()}`, pad, isStory ? 960 : 710);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      const colors = ["#FFFFFF", "#A7F3D0", "#FDE047", "#FBCFE8", "#BAE6FD"];
      let y = isStory ? 240 : 195;
      const step = isStory ? 255 : 175;
      items.forEach((it, idx) => {
        drawPopBox(pad, y, W - pad * 2, step - 24, colors[idx % colors.length]);
        const imSz = step - 48;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad + 14, y + 12, imSz, imSz, { borderColor: "#18181B", borderWidth: 3, label: it.name });
        ctx.fillStyle = "#18181B";
        ctx.font = `800 ${isStory ? 34 : 26}px "Syne", sans-serif`;
        u.drawTruncatedText(ctx, `#${idx + 1} ${it.name}`, pad + imSz + 36, y + 66, W - pad * 2 - imSz - 60);
        ctx.font = '700 20px "Space Grotesk", sans-serif';
        ctx.fillText(`${u.fmtNum(it.plays)} PLAYS · ${u.fmtNum(it.minutes)} MIN`, pad + imSz + 36, y + 106);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `MEMPHIS STUDIO · ${d.shortPeriod}`, d.handle, "#18181B", '800 18px "Space Grotesk", sans-serif');
  }

  // =========================================================================
  // TEMA 19 — NEO-NOIR / CINEMA POSTER
  // =========================================================================
  function renderCinema(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#07080B";
    ctx.fillRect(0, 0, W, H);

    // Fotografia dramática com vinheta e contraste alto
    const bgImg = imgs.get(d.a1.image) || imgs.get(d.t1.album && d.t1.album.image);
    if (bgImg && (mode === "capa" || mode === "poster")) {
      u.drawCoverImage(ctx, bgImg, 0, 0, W, H * 0.72, { filter: "grayscale(1) contrast(1.35) brightness(0.68)", label: d.a1.name });
      const grad = ctx.createLinearGradient(0, H * 0.25, 0, H * 0.74);
      grad.addColorStop(0, "rgba(7,8,11,0)");
      grad.addColorStop(1, "rgba(7,8,11,1)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H * 0.75);
    }
    u.drawGrainOverlay(ctx, W, H, 0.08);

    const pad = 64;
    ctx.textAlign = "center";
    ctx.fillStyle = "#E11D48";
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText(`UM FILME DE ${d.handle.toUpperCase()}`, W / 2, isStory ? 95 : 75);

    if (mode === "capa" || mode === "poster") {
      const titleY = isStory ? 1140 : 810;
      ctx.fillStyle = "#F8FAFC";
      u.drawFitText(ctx, d.periodLabel.toUpperCase(), W / 2, titleY, W - pad * 2, isStory ? 124 : 96, 48, (s) => `700 ${s}px "Oswald", sans-serif`, "center");
      ctx.fillStyle = "#E11D48";
      ctx.font = '700 28px "Oswald", sans-serif';
      ctx.fillText(`ESTRELANDO: ${u.safeStr(d.a1.name).toUpperCase()}`, W / 2, titleY + 56);

      if (mode === "poster") {
        ctx.fillStyle = "#94A3B8";
        ctx.font = '500 22px "Oswald", sans-serif';
        const soundtrack = d.tracks.slice(0, 4).map((t) => t.name.toUpperCase()).join("  •  ");
        u.drawWrappedText(ctx, `TRILHA: ${soundtrack}`, W / 2, titleY + 125, W - pad * 2, 34, 2, "center");
      }
      // Bloco de créditos cinematográficos no rodapé
      ctx.fillStyle = "rgba(248,250,252,0.58)";
      ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.fillText(`DURAÇÃO ${u.fmtNum(d.s.total_minutes)} MIN  |  ${u.fmtNum(d.s.total_plays)} CENAS  |  PICO ${u.safeStr(d.peakHour.label)}`, W / 2, H - 85);
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#F8FAFC";
      ctx.font = '700 54px "Oswald", sans-serif';
      ctx.fillText("CRONOLOGIA NOTURNA", W / 2, isStory ? 185 : 145);
      u.draw24hWave(ctx, pad, isStory ? 280 : 215, W - pad * 2, isStory ? 560 : 400, d.hourly, {
        strokeColor: "#E11D48",
        fillColor: "rgba(225,29,72,0.22)",
        gridColor: "rgba(255,255,255,0.08)",
        labelColor: "#CBD5E1"
      });
      ctx.fillStyle = "#E11D48";
      ctx.font = '700 30px "Oswald", sans-serif';
      ctx.fillText(`CLÍMAX DO FILME: ${u.safeStr(d.peakHour.label)} BRT`, W / 2, isStory ? 940 : 695);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#F8FAFC";
      ctx.font = '700 54px "Oswald", sans-serif';
      ctx.fillText(isArt ? "ELENCO PRINCIPAL" : "CAPÍTULOS SONOROS", W / 2, isStory ? 180 : 145);
      ctx.textAlign = "left";
      let y = isStory ? 245 : 195;
      const step = isStory ? 260 : 180;
      items.forEach((it, i) => {
        const imSz = step - 38;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, {
          filter: "grayscale(1) contrast(1.25)",
          borderColor: i === 0 ? "#E11D48" : "rgba(255,255,255,0.28)",
          borderWidth: 2,
          label: it.name
        });
        ctx.fillStyle = "#E11D48";
        ctx.font = '700 20px "JetBrains Mono", monospace';
        ctx.fillText(`ATO 0${i + 1}`, pad + imSz + 28, y + 40);
        ctx.fillStyle = "#F8FAFC";
        ctx.font = `700 ${isStory ? 38 : 30}px "Oswald", sans-serif`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), pad + imSz + 28, y + 88, W - pad * 2 - imSz - 36);
        ctx.fillStyle = "#94A3B8";
        ctx.font = '600 18px "JetBrains Mono", monospace';
        ctx.fillText(`${u.fmtNum(it.plays)} PLAYS · ${u.fmtNum(it.minutes)} MIN`, pad + imSz + 28, y + 126);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `NEO-NOIR · ${d.shortPeriod}`, d.handle, "rgba(248,250,252,0.7)");
  }

  // =========================================================================
  // TEMA 20 — BOTANICAL / FIELD JOURNAL
  // =========================================================================
  function renderBotanical(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#F5EFE2";
    ctx.fillRect(0, 0, W, H);
    u.drawGrainOverlay(ctx, W, H, 0.04);

    // Moldura botânica delicada + ilustração de folha estilizada
    ctx.strokeStyle = "#3F5E3A";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    ctx.save();
    ctx.strokeStyle = "rgba(63, 94, 58, 0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W - 90, 90);
    ctx.quadraticCurveTo(W - 160, 170, W - 95, 280);
    ctx.stroke();
    [130, 175, 220].forEach((ly, i) => {
      ctx.beginPath();
      ctx.ellipse(W - 125 - i * 4, ly, 26, 10, -0.5, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();

    const pad = 80;
    ctx.fillStyle = "#3F5E3A";
    ctx.font = '700 20px "Courier Prime", monospace';
    ctx.fillText(`DIÁRIO DE CAMPO // ${d.periodLabel.toUpperCase()}`, pad, isStory ? 115 : 95);

    if (mode === "capa") {
      const sz = isStory ? 480 : 340;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - sz / 2, isStory ? 200 : 150, sz, sz, {
        shape: "arch",
        borderColor: "#3F5E3A",
        borderWidth: 3,
        label: d.a1.name
      });
      ctx.textAlign = "center";
      ctx.fillStyle = "#2E3B2B";
      u.drawFitText(ctx, u.safeStr(d.a1.name), W / 2, isStory ? 770 : 565, W - pad * 2, 68, 32, (s) => `700 ${s}px "Libre Baskerville", serif`, "center");
      ctx.fillStyle = "#6B4F35";
      ctx.font = 'italic 400 26px "Libre Baskerville", serif';
      ctx.fillText(`Espécime Principal · ${u.fmtNum(d.s.total_minutes)} min catalogados`, W / 2, isStory ? 825 : 615);
      ctx.textAlign = "left";
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#2E3B2B";
      ctx.font = '700 44px "Libre Baskerville", serif';
      ctx.fillText("Ciclo Natural (24h)", pad, isStory ? 190 : 150);
      u.draw24hWave(ctx, pad, isStory ? 270 : 205, W - pad * 2, isStory ? 540 : 380, d.hourly, {
        strokeColor: "#3F5E3A",
        fillColor: "rgba(63, 94, 58, 0.16)",
        gridColor: "rgba(63,94,58,0.12)",
        labelColor: "#3F5E3A"
      });
      ctx.fillStyle = "#6B4F35";
      ctx.font = '700 24px "Courier Prime", monospace';
      ctx.fillText(`HORA DE FLORESCIMENTO: ${u.safeStr(d.peakHour.label)} BRT`, pad, isStory ? 900 : 655);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#2E3B2B";
      ctx.font = '700 44px "Libre Baskerville", serif';
      ctx.fillText(isArt ? "Espécimes Catalogados" : "Registros da Coleção", pad, isStory ? 185 : 148);
      let y = isStory ? 250 : 195;
      const step = isStory ? 260 : 178;
      items.forEach((it, i) => {
        const imSz = step - 40;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, {
          shape: "round",
          radius: 12,
          borderColor: "#3F5E3A",
          borderWidth: 2,
          label: it.name
        });
        ctx.fillStyle = "#6B4F35";
        ctx.font = '700 18px "Courier Prime", monospace';
        ctx.fillText(`ESPÉCIME NO. 0${i + 1}`, pad + imSz + 26, y + 40);
        ctx.fillStyle = "#2E3B2B";
        ctx.font = `700 ${isStory ? 34 : 26}px "Libre Baskerville", serif`;
        u.drawTruncatedText(ctx, it.name, pad + imSz + 26, y + 86, W - pad * 2 - imSz - 36);
        ctx.fillStyle = "#3F5E3A";
        ctx.font = '400 20px "Courier Prime", monospace';
        ctx.fillText(`${u.fmtNum(it.plays)} observações · ${u.fmtNum(it.minutes)} min`, pad + imSz + 26, y + 124);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `HERBÁRIO MUSICAL · ${d.shortPeriod}`, d.handle, "#3F5E3A", '700 17px "Courier Prime", monospace', 74, 72);
  }

  // =========================================================================
  // TEMA 21 — MUSEUM ARCHIVE / ACERVO MUSICAL
  // =========================================================================
  function renderMuseum(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Parede de galeria minimalista
    ctx.fillStyle = "#F4F3EF";
    ctx.fillRect(0, 0, W, H);

    const pad = 76;
    ctx.fillStyle = "#18181B";
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(`ARQUIVO DO MUSEU  /  SALA ${d.shortPeriod}`, pad, isStory ? 96 : 76);
    ctx.fillStyle = "#D4D4D8";
    ctx.fillRect(pad, isStory ? 116 : 92, W - pad * 2, 1.5);

    if (mode === "capa" || mode === "poster") {
      // Obra principal emoldurada com amplo espaço negativo
      const sz = isStory ? 540 : 370;
      const fx = W / 2 - sz / 2;
      const fy = isStory ? 210 : 145;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(fx - 26, fy - 26, sz + 52, sz + 52);
      ctx.strokeStyle = "#27272A";
      ctx.lineWidth = 2;
      ctx.strokeRect(fx - 26, fy - 26, sz + 52, sz + 52);
      u.drawCoverImage(ctx, imgs.get(d.a1.image), fx, fy, sz, sz, { label: d.a1.name });

      // Plaqueta de museu
      const plY = fy + sz + (isStory ? 72 : 52);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(pad, plY, W - pad * 2, isStory ? 190 : 145);
      ctx.strokeStyle = "#D4D4D8";
      ctx.strokeRect(pad, plY, W - pad * 2, isStory ? 190 : 145);

      ctx.fillStyle = "#71717A";
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText(`INV. ${d.shortPeriod}-01  ·  OBRA PRINCIPAL`, pad + 28, plY + 42);
      ctx.fillStyle = "#18181B";
      u.drawFitText(ctx, u.safeStr(d.a1.name), pad + 28, plY + 96, W - pad * 2 - 56, 48, 28, (s) => `600 ${s}px "Libre Baskerville", serif`);
      ctx.fillStyle = "#52525B";
      ctx.font = '500 20px "JetBrains Mono", monospace';
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} min em exposição  ·  ${u.fmtNum(d.s.total_plays)} visitas`, pad + 28, plY + (isStory ? 148 : 126));

      if (mode === "poster") {
        let y = plY + (isStory ? 245 : 185);
        const step = isStory ? 105 : 70;
        d.tracks.slice(0, 4).forEach((t, i) => {
          ctx.fillStyle = "#71717A";
          ctx.font = '600 18px "JetBrains Mono", monospace';
          ctx.fillText(`PEÇA 0${i + 2}`, pad, y);
          ctx.fillStyle = "#18181B";
          ctx.font = '600 26px "Libre Baskerville", serif';
          u.drawTruncatedText(ctx, t.name, pad + 125, y, W - pad * 2 - 140);
          y += step;
        });
      }
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#18181B";
      ctx.font = '600 44px "Libre Baskerville", serif';
      ctx.fillText("Fluxo de Visitação (24h)", pad, isStory ? 200 : 155);
      u.draw24hBars(ctx, pad, isStory ? 280 : 215, W - pad * 2, isStory ? 540 : 380, d.hourly, {
        barColor: "#27272A",
        peakColor: "#991B1B",
        trackColor: "rgba(24,24,27,0.06)",
        labelColor: "#52525B",
        rounded: 0
      });
      ctx.fillStyle = "#52525B";
      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.fillText(`HORÁRIO DE PICO: ${u.safeStr(d.peakHour.label)} BRT`, pad, isStory ? 900 : 655);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      let y = isStory ? 190 : 145;
      const step = isStory ? 280 : 195;
      items.forEach((it, i) => {
        const imSz = step - 50;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, { borderColor: "#27272A", borderWidth: 1.5, label: it.name });
        ctx.fillStyle = "#71717A";
        ctx.font = '600 18px "JetBrains Mono", monospace';
        ctx.fillText(`CATÁLOGO ${d.shortPeriod}-0${i + 1}`, pad + imSz + 32, y + 40);
        ctx.fillStyle = "#18181B";
        ctx.font = `600 ${isStory ? 36 : 28}px "Libre Baskerville", serif`;
        u.drawTruncatedText(ctx, it.name, pad + imSz + 32, y + 88, W - pad * 2 - imSz - 40);
        ctx.fillStyle = "#52525B";
        ctx.font = '500 20px "JetBrains Mono", monospace';
        ctx.fillText(`${u.fmtNum(it.plays)} registros · ${u.fmtNum(it.minutes)} min`, pad + imSz + 32, y + 128);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `ACERVO CURADO · ${d.periodLabel.toUpperCase()}`, d.handle, "#52525B");
  }

  // =========================================================================
  // TEMA 22 — PIXEL ART / 8-BIT MUSIC WORLD
  // =========================================================================
  function renderPixel8Bit(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Arcade 8-bit escuro com borda pixelada dupla
    ctx.fillStyle = "#121024";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#4ADE80";
    ctx.lineWidth = 8;
    ctx.strokeRect(32, 32, W - 64, H - 64);
    ctx.strokeStyle = "#FACC15";
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    const pad = 74;
    ctx.fillStyle = "#FACC15";
    ctx.font = '700 24px "Silkscreen", monospace';
    ctx.fillText(`SCORE: ${u.fmtNum(d.s.total_minutes)} PTS`, pad, isStory ? 115 : 95);
    ctx.textAlign = "right";
    ctx.fillStyle = "#4ADE80";
    ctx.fillText(`LVL ${String(report.month_number || 1).padStart(2, "0")}`, W - pad, isStory ? 115 : 95);
    ctx.textAlign = "left";

    if (mode === "capa") {
      const sz = isStory ? 460 : 340;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - sz / 2, isStory ? 220 : 165, sz, sz, {
        borderColor: "#4ADE80",
        borderWidth: 8,
        label: d.a1.name
      });
      ctx.textAlign = "center";
      ctx.fillStyle = "#F43F5E";
      ctx.font = '700 26px "Silkscreen", monospace';
      ctx.fillText("★ FINAL BOSS ★", W / 2, isStory ? 750 : 565);
      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, isStory ? 830 : 635, W - pad * 2, 54, 26, (s) => `700 ${s}px "Silkscreen", monospace`, "center");
      ctx.fillStyle = "#4ADE80";
      ctx.font = '400 38px "VT323", monospace';
      ctx.fillText(`HP: ${u.fmtNum(d.s.total_plays)} PLAYS · STAGE: ${d.periodLabel.toUpperCase()}`, W / 2, isStory ? 895 : 690);
      ctx.textAlign = "left";
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 36px "Silkscreen", monospace';
      ctx.fillText("ENERGY BARS 24H", pad, isStory ? 200 : 165);
      u.draw24hBars(ctx, pad, isStory ? 270 : 215, W - pad * 2, isStory ? 540 : 380, d.hourly, {
        barColor: "#4ADE80",
        peakColor: "#F43F5E",
        trackColor: "rgba(255,255,255,0.08)",
        labelColor: "#FACC15",
        rounded: 0
      });
      ctx.fillStyle = "#FACC15";
      ctx.font = '400 40px "VT323", monospace';
      ctx.fillText(`POWER-UP HORA: ${u.safeStr(d.peakHour.label)} BRT`, pad, isStory ? 890 : 660);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 38px "Silkscreen", monospace';
      ctx.fillText(isArt ? "SELECT PLAYER" : "HIGH SCORES", pad, isStory ? 195 : 160);
      let y = isStory ? 260 : 205;
      const step = isStory ? 250 : 172;
      const maxPlays = Math.max(1, items[0] ? items[0].plays : 1);
      items.forEach((it, i) => {
        const imSz = step - 40;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, {
          borderColor: i === 0 ? "#FACC15" : "#4ADE80",
          borderWidth: 5,
          label: it.name
        });
        ctx.fillStyle = i === 0 ? "#FACC15" : "#4ADE80";
        ctx.font = '700 22px "Silkscreen", monospace';
        ctx.fillText(`STAGE 0${i + 1}`, pad + imSz + 26, y + 36);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `400 ${isStory ? 44 : 36}px "VT323", monospace`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), pad + imSz + 26, y + 84, W - pad * 2 - imSz - 36);
        // Barra de HP/EXP pixelada
        const bw = W - pad * 2 - imSz - 36;
        const fillW = Math.max(30, bw * ((it.plays || 1) / maxPlays));
        ctx.fillStyle = "#1E293B";
        ctx.fillRect(pad + imSz + 26, y + 104, bw, 20);
        ctx.fillStyle = i === 0 ? "#F43F5E" : "#4ADE80";
        ctx.fillRect(pad + imSz + 26, y + 104, fillW, 20);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `PRESS START · ${d.shortPeriod}`, d.handle, "#4ADE80", '700 18px "Silkscreen", monospace', 74, 74);
  }

  // =========================================================================
  // TEMA 23 — HOLOGRAPHIC / IRIDESCENT FUTURE
  // =========================================================================
  function renderHolographic(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#080714";
    ctx.fillRect(0, 0, W, H);

    // Reflexos iridescentes fluidos
    const holo = ctx.createLinearGradient(0, 0, W, H);
    holo.addColorStop(0, "rgba(56, 189, 248, 0.34)");
    holo.addColorStop(0.35, "rgba(232, 121, 249, 0.30)");
    holo.addColorStop(0.7, "rgba(52, 211, 153, 0.28)");
    holo.addColorStop(1, "rgba(250, 204, 21, 0.22)");
    ctx.fillStyle = holo;
    ctx.fillRect(0, 0, W, H);

    // Fita prismática curva
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 42;
    ctx.beginPath();
    ctx.moveTo(-60, H * 0.25);
    ctx.bezierCurveTo(W * 0.4, H * 0.12, W * 0.6, H * 0.45, W + 60, H * 0.30);
    ctx.stroke();
    ctx.restore();

    const pad = 64;
    const strokeHolo = (x, y, w, h, rad = 24) => {
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, "#67E8F9");
      g.addColorStop(0.5, "#F0ABFC");
      g.addColorStop(1, "#6EE7B7");
      ctx.save();
      u.roundRectPath(ctx, x, y, w, h, rad);
      ctx.fillStyle = "rgba(15, 14, 30, 0.72)";
      ctx.fill();
      ctx.strokeStyle = g;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    };

    ctx.fillStyle = "#E0F2FE";
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText(`PRISM // ${d.periodLabel.toUpperCase()}`, pad, isStory ? 105 : 80);

    if (mode === "capa" || mode === "poster") {
      // Número 3D suspenso
      ctx.fillStyle = "rgba(240, 171, 252, 0.35)";
      ctx.font = `800 ${isStory ? 124 : 94}px "Syne", sans-serif`;
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)}`, pad + 6, isStory ? 246 : 196);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)}`, pad, isStory ? 240 : 190);
      ctx.fillStyle = "#67E8F9";
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText(`MINUTOS IRIDESCENTES · ${u.fmtNum(d.s.total_plays)} PLAYS`, pad, isStory ? 286 : 228);

      const sz = isStory ? 440 : 310;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - sz / 2, isStory ? 340 : 265, sz, sz, {
        shape: "round",
        radius: 32,
        borderColor: "#F0ABFC",
        borderWidth: 4,
        label: d.a1.name
      });

      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, u.safeStr(d.a1.name), W / 2, isStory ? 865 : 640, W - pad * 2, 62, 30, (s) => `800 ${s}px "Syne", sans-serif`, "center");
      ctx.textAlign = "left";

      if (mode === "poster") {
        let y = isStory ? 940 : 695;
        const step = isStory ? 115 : 80;
        d.tracks.slice(0, 5).forEach((t, i) => {
          strokeHolo(pad, y, W - pad * 2, step - 16, 18);
          ctx.fillStyle = "#67E8F9";
          ctx.font = '700 22px "JetBrains Mono", monospace';
          ctx.fillText(`0${i + 1}`, pad + 24, y + (step - 16) * 0.62);
          ctx.fillStyle = "#FFFFFF";
          ctx.font = '700 26px "Space Grotesk", sans-serif';
          u.drawTruncatedText(ctx, t.name, pad + 82, y + (step - 16) * 0.62, W - pad * 2 - 200);
          y += step;
        });
      }
    } else if (mode === "ritmo") {
      strokeHolo(pad, isStory ? 160 : 125, W - pad * 2, isStory ? 820 : 600, 32);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '800 44px "Syne", sans-serif';
      ctx.fillText("Espectro Holográfico", pad + 36, isStory ? 235 : 190);
      u.draw24hWave(ctx, pad + 36, isStory ? 300 : 235, W - pad * 2 - 72, isStory ? 540 : 380, d.hourly, {
        strokeColor: "#F0ABFC",
        fillColor: "rgba(103, 232, 249, 0.24)",
        gridColor: "rgba(255,255,255,0.12)",
        labelColor: "#67E8F9"
      });
      ctx.fillStyle = "#6EE7B7";
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillText(`PICO REFRATIVO: ${u.safeStr(d.peakHour.label)} BRT`, pad + 36, isStory ? 920 : 675);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      let y = isStory ? 185 : 145;
      const step = isStory ? 275 : 190;
      items.forEach((it, i) => {
        strokeHolo(pad, y, W - pad * 2, step - 22, 24);
        const imSz = step - 58;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad + 18, y + 18, imSz, imSz, {
          shape: "round",
          radius: 16,
          borderColor: "#67E8F9",
          borderWidth: 2,
          label: it.name
        });
        ctx.fillStyle = "#F0ABFC";
        ctx.font = '700 20px "JetBrains Mono", monospace';
        ctx.fillText(`#0${i + 1}`, pad + imSz + 42, y + 52);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `800 ${isStory ? 34 : 26}px "Syne", sans-serif`;
        u.drawTruncatedText(ctx, it.name, pad + imSz + 42, y + 96, W - pad * 2 - imSz - 68);
        ctx.fillStyle = "#67E8F9";
        ctx.font = '600 20px "Space Grotesk", sans-serif';
        ctx.fillText(`${u.fmtNum(it.plays)} plays · ${u.fmtNum(it.minutes)} min`, pad + imSz + 42, y + 136);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `HOLOGRAPHIC · ${d.shortPeriod}`, d.handle, "#E0F2FE");
  }

  // =========================================================================
  // TEMA 24 — JAPANESE EDITORIAL / TOKYO CULTURE
  // =========================================================================
  function renderTokyo(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#F7F4EC";
    ctx.fillRect(0, 0, W, H);

    // Faixa lateral vertical assimétrica (Tokyo Editorial)
    const stripW = 92;
    ctx.fillStyle = "#111111";
    ctx.fillRect(0, 0, stripW, H);
    ctx.fillStyle = "#E11D2E";
    ctx.fillRect(0, 0, stripW, 240);

    // Texto vertical na faixa lateral
    ctx.save();
    ctx.translate(46, H - 90);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#F7F4EC";
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillText(`TOKYO EDITORIAL // ${d.periodLabel.toUpperCase()} // ${d.handle.toUpperCase()}`, 0, 8);
    ctx.restore();

    const leftX = stripW + 52;
    const contentW = W - leftX - 56;

    // Círculo vermelho minimalista no canto superior direito
    ctx.fillStyle = "#E11D2E";
    ctx.beginPath();
    ctx.arc(W - 110, isStory ? 115 : 95, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#111111";
    u.drawFitText(ctx, d.shortPeriod.toUpperCase(), leftX, isStory ? 140 : 115, contentW - 130, 82, 40, (s) => `900 ${s}px "Archivo Black", sans-serif`);

    if (mode === "capa") {
      const sz = isStory ? 560 : 400;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), leftX, isStory ? 230 : 175, sz, sz, {
        borderColor: "#111111",
        borderWidth: 3,
        label: d.a1.name
      });
      ctx.fillStyle = "#E11D2E";
      ctx.fillRect(leftX, isStory ? 830 : 610, 260, 44);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText("ARTISTA Nº 1", leftX + 18, isStory ? 859 : 639);

      ctx.fillStyle = "#111111";
      u.drawFitText(ctx, u.safeStr(d.a1.name).toUpperCase(), leftX, isStory ? 950 : 715, contentW, 74, 34, (s) => `900 ${s}px "Archivo Black", sans-serif`);
      ctx.font = '700 26px "Space Grotesk", sans-serif';
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MIN  ·  ${u.fmtNum(d.s.total_plays)} PLAYS`, leftX, isStory ? 1015 : 770);
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#111111";
      ctx.font = '700 44px "Space Grotesk", sans-serif';
      ctx.fillText("PULSO URBANO 24H", leftX, isStory ? 240 : 195);
      u.draw24hBars(ctx, leftX, isStory ? 310 : 240, contentW, isStory ? 540 : 380, d.hourly, {
        barColor: "#111111",
        peakColor: "#E11D2E",
        trackColor: "rgba(17,17,17,0.08)",
        labelColor: "#111111",
        rounded: 0
      });
      ctx.fillStyle = "#E11D2E";
      ctx.font = '700 28px "JetBrains Mono", monospace';
      ctx.fillText(`PICO BRT: ${u.safeStr(d.peakHour.label)} · ${u.safeStr(d.domPeriod.label).toUpperCase()}`, leftX, isStory ? 930 : 685);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      let y = isStory ? 220 : 175;
      const step = isStory ? 275 : 188;
      items.forEach((it, i) => {
        const imSz = step - 42;
        ctx.fillStyle = i === 0 ? "#E11D2E" : "#111111";
        ctx.font = '900 48px "Archivo Black", sans-serif';
        ctx.fillText(`0${i + 1}`, leftX, y + 50);

        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), leftX + 86, y, imSz, imSz, {
          borderColor: "#111111",
          borderWidth: 2,
          label: it.name
        });

        const tx = leftX + 86 + imSz + 24;
        const maxTW = W - 56 - tx;
        ctx.fillStyle = "#111111";
        ctx.font = `700 ${isStory ? 32 : 25}px "Space Grotesk", sans-serif`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), tx, y + 52, maxTW);
        ctx.fillStyle = "#52525B";
        ctx.font = '600 19px "JetBrains Mono", monospace';
        ctx.fillText(`${u.fmtNum(it.plays)}× · ${u.fmtNum(it.minutes)} MIN`, tx, y + 92);

        ctx.fillStyle = "#D4D4D8";
        ctx.fillRect(leftX, y + step - 18, contentW, 1.5);
        y += step;
      });
    }

    ctx.fillStyle = "#111111";
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.textAlign = "right";
    ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MINUTOS · ${d.handle}`, W - 56, H - 42);
    ctx.textAlign = "left";
  }

  global.SpotifyStudioThemesB = {
    gazette: renderNewspaper,
    constellations: renderConstellations,
    vhs: renderVHS,
    polaroid: renderPolaroid,
    artdeco: renderArtDeco,
    memphis: renderMemphis,
    cinema: renderCinema,
    botanical: renderBotanical,
    museum: renderMuseum,
    gameboy: renderPixel8Bit,
    holographic: renderHolographic,
    tokyo: renderTokyo
  };
})(window);
