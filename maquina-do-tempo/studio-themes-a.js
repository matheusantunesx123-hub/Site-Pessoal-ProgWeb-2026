(function (global) {
  "use strict";

  const U = () => global.SpotifyStudioUtils;

  function normMode(mode) {
    if (mode === "capa" || mode === "musicas" || mode === "artistas" || mode === "ritmo" || mode === "poster") return mode;
    if (mode === "albuns" || mode === "mosaico") return "artistas";
    if (mode === "dna" || mode === "aura" || mode === "anual") return "poster";
    return "poster";
  }

  // Helper comum para rodapé editorial limpo quando necessário
  function drawFooterLine(ctx, W, H, textLeft, textRight, color, font = '600 16px "JetBrains Mono", monospace', pad = 64, bottomOffset = 44) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.fillText(textLeft, pad, H - bottomOffset);
    ctx.textAlign = "right";
    ctx.fillText(textRight, W - pad, H - bottomOffset);
    ctx.restore();
  }

  // =========================================================================
  // TEMA 01 — WRAPPED MAXIMALISTA / KINETIC TYPOGRAPHY
  // =========================================================================
  function renderWrappedKinetic(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;
    const isFeed = H >= 1200 && H < 1600;

    // Fundo preto profundo + formas cinéticas ácido/roxo/laranja
    ctx.fillStyle = "#09090B";
    ctx.fillRect(0, 0, W, H);

    // Onda / bloco diagonal roxo elétrico
    ctx.save();
    ctx.fillStyle = "#6D28D9";
    ctx.beginPath();
    ctx.moveTo(0, H * 0.62);
    ctx.bezierCurveTo(W * 0.35, H * 0.52, W * 0.68, H * 0.78, W, H * 0.66);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Faixa diagonal laranja vibrante
    ctx.fillStyle = "#FF5C00";
    ctx.beginPath();
    ctx.moveTo(-40, H * 0.14);
    ctx.lineTo(W + 40, H * 0.06);
    ctx.lineTo(W + 40, H * 0.12);
    ctx.lineTo(-40, H * 0.20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Tipografia monumental sangrando nas bordas (fundo)
    ctx.save();
    ctx.fillStyle = "rgba(184, 255, 60, 0.13)";
    ctx.font = `900 ${isStory ? 220 : 175}px "Anton", "Archivo Black", sans-serif`;
    ctx.textAlign = "left";
    ctx.fillText(d.shortPeriod.toUpperCase(), -18, isStory ? 210 : 165);
    ctx.restore();

    // Selo circular verde ácido
    const sealX = W - 128;
    const sealY = isStory ? 132 : 112;
    ctx.save();
    ctx.beginPath();
    ctx.arc(sealX, sealY, 64, 0, Math.PI * 2);
    ctx.fillStyle = "#B8FF3C";
    ctx.fill();
    ctx.fillStyle = "#09090B";
    ctx.font = '800 17px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(d.s.peak_hour ? d.s.peak_hour.label : "SPOTIFY", sealX, sealY - 10);
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText("PICO BRT", sealX, sealY + 12);
    ctx.restore();

    const pad = 64;
    if (mode === "capa") {
      // Capa maximalista: foto gigante + número monumental de minutos
      const imgSize = isStory ? 620 : (isFeed ? 470 : 400);
      u.drawCoverImage(ctx, imgs.get(d.a1.image), pad, isStory ? 250 : 190, imgSize, imgSize, {
        shape: "rect",
        filter: "contrast(1.12) saturate(1.15)",
        label: d.a1.name,
        borderColor: "#B8FF3C",
        borderWidth: 5
      });

      // Bloco de minutos sobreposto na diagonal
      ctx.save();
      ctx.fillStyle = "#B8FF3C";
      ctx.fillRect(pad + 40, isStory ? 810 : 610, W - pad * 2 - 20, isStory ? 170 : 135);
      ctx.fillStyle = "#09090B";
      u.drawFitText(ctx, `${u.fmtNum(d.s.total_minutes)} MIN`, pad + 66, isStory ? 925 : 705, W - pad * 2 - 70, isStory ? 120 : 96, 56, (sz) => `900 ${sz}px "Anton", sans-serif`);
      ctx.restore();

      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, d.periodLabel.toUpperCase(), pad, isStory ? 1120 : 860, W - pad * 2, isStory ? 98 : 78, 48, (sz) => `800 ${sz}px "Syne", "Archivo Black", sans-serif`);

      ctx.fillStyle = "#B8FF3C";
      ctx.font = '700 28px "JetBrains Mono", monospace';
      u.drawTruncatedText(ctx, `#1 ${u.safeStr(d.a1.name).toUpperCase()}`, pad, isStory ? 1200 : 925, W - pad * 2);

      ctx.fillStyle = "#F4F4F5";
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      u.drawWrappedText(ctx, d.quote, pad, isStory ? 1270 : 980, W - pad * 2, 34, 3);
    } else if (mode === "musicas" || mode === "artistas") {
      const isArtists = mode === "artistas";
      const items = (isArtists ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#B8FF3C";
      u.drawFitText(ctx, isArtists ? "TOP 5 ARTISTAS" : "TOP 5 MÚSICAS", pad, isStory ? 230 : 185, W - pad * 2 - 140, isStory ? 88 : 72, 42, (sz) => `900 ${sz}px "Anton", sans-serif`);

      let y = isStory ? 290 : 230;
      const rowH = isStory ? 270 : (isFeed ? 186 : 145);
      items.forEach((it, idx) => {
        const isFirst = idx === 0;
        const imgUrl = isArtists ? it.image : (it.album && it.album.image);
        const boxBg = isFirst ? "#B8FF3C" : (idx % 2 === 0 ? "#18181B" : "#1F1638");
        const ink = isFirst ? "#09090B" : "#FFFFFF";
        const subInk = isFirst ? "#27272A" : "#D4D4D8";
        const imgSz = rowH - 28;

        ctx.save();
        ctx.fillStyle = boxBg;
        ctx.fillRect(pad, y, W - pad * 2, rowH - 16);
        if (!isFirst) {
          ctx.strokeStyle = "#B8FF3C";
          ctx.lineWidth = 2;
          ctx.strokeRect(pad, y, W - pad * 2, rowH - 16);
        }
        ctx.restore();

        u.drawCoverImage(ctx, imgs.get(imgUrl), pad + 14, y + 8, imgSz, imgSz, { label: it.name });

        // Número gigante sem sobrepor o título
        ctx.fillStyle = isFirst ? "#09090B" : "#FF5C00";
        const numSize = Math.round(rowH * 0.34);
        ctx.font = `900 ${numSize}px "Anton", sans-serif`;
        const numStr = `0${idx + 1}`;
        const numW = ctx.measureText("05").width;
        ctx.fillText(numStr, pad + imgSz + 22, y + rowH * 0.56);

        const textX = pad + imgSz + 22 + numW + 22;
        const maxTW = W - pad - textX - 20;
        ctx.fillStyle = ink;
        ctx.font = `800 ${isStory ? 34 : 27}px "Syne", sans-serif`;
        u.drawTruncatedText(ctx, it.name, textX, y + (isStory ? 84 : 62), maxTW);

        ctx.fillStyle = subInk;
        ctx.font = `600 ${isStory ? 21 : 18}px "JetBrains Mono", monospace`;
        const sub = isArtists
          ? `${u.fmtNum(it.plays)} PLAYS · ${u.fmtNum(it.minutes)} MIN`
          : `${u.safeStr(it.artist_names)} · ${u.fmtNum(it.plays)} PLAYS`;
        u.drawTruncatedText(ctx, sub, textX, y + (isStory ? 130 : 98), maxTW);

        y += rowH;
      });
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#B8FF3C";
      u.drawFitText(ctx, "RITMO CINÉTICO", pad, isStory ? 240 : 190, W - pad * 2 - 120, isStory ? 92 : 74, 42, (sz) => `900 ${sz}px "Anton", sans-serif`);

      const chartY = isStory ? 340 : 255;
      const chartH = isStory ? 560 : 390;
      ctx.save();
      ctx.fillStyle = "#111115";
      ctx.fillRect(pad, chartY, W - pad * 2, chartH);
      ctx.strokeStyle = "#B8FF3C";
      ctx.lineWidth = 3;
      ctx.strokeRect(pad, chartY, W - pad * 2, chartH);
      ctx.restore();

      u.draw24hBars(ctx, pad + 26, chartY + 36, W - pad * 2 - 52, chartH - 64, d.hourly, {
        barColor: "#B8FF3C",
        peakColor: "#FF5C00",
        trackColor: "rgba(255,255,255,0.08)",
        labelColor: "#FFFFFF",
        rounded: 0
      });

      const statsY = chartY + chartH + 44;
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `900 ${isStory ? 84 : 64}px "Anton", sans-serif`;
      ctx.fillText(`${u.safeStr(d.domPeriod.label).toUpperCase()} · ${d.domPeriod.pct || 0}%`, pad, statsY + 70);
      ctx.fillStyle = "#B8FF3C";
      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillText(`HORA PICO: ${u.safeStr(d.peakHour.label)} (${u.fmtNum(d.peakHour.plays)} PLAYS)`, pad, statsY + 124);
    } else {
      // Poster completo
      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, d.periodLabel.toUpperCase(), pad, isStory ? 230 : 185, W - pad * 2 - 140, isStory ? 90 : 72, 42, (sz) => `900 ${sz}px "Anton", sans-serif`);

      // Número monumental de minutos
      ctx.fillStyle = "#B8FF3C";
      u.drawFitText(ctx, u.fmtNum(d.s.total_minutes), pad, isStory ? 440 : 345, W - pad * 2, isStory ? 210 : 155, 80, (sz) => `900 ${sz}px "Anton", sans-serif`);
      ctx.fillStyle = "#FF5C00";
      ctx.font = '800 26px "JetBrains Mono", monospace';
      ctx.fillText(`MINUTOS OUVINDO · ${u.fmtNum(d.s.total_plays)} PLAYS · ${u.fmtNum(d.s.unique_artists)} ARTISTAS`, pad, isStory ? 492 : 386);

      // Bloco Artista #1 monumental
      const heroY = isStory ? 540 : 420;
      const heroH = isStory ? 340 : 250;
      ctx.fillStyle = "#141418";
      ctx.fillRect(pad, heroY, W - pad * 2, heroH);
      const hImg = heroH - 36;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), pad + 18, heroY + 18, hImg, hImg, { borderColor: "#B8FF3C", borderWidth: 3, label: d.a1.name });
      ctx.fillStyle = "#B8FF3C";
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText("ARTISTA Nº 1", pad + hImg + 40, heroY + 60);
      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, d.a1.name || "—", pad + hImg + 40, heroY + 135, W - pad * 2 - hImg - 64, isStory ? 62 : 48, 28, (sz) => `800 ${sz}px "Syne", sans-serif`);
      ctx.fillStyle = "#D4D4D8";
      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.fillText(`${u.fmtNum(d.a1.plays)} PLAYS · ${u.fmtNum(d.a1.minutes)} MIN`, pad + hImg + 40, heroY + 190);

      // Lista editorial Top 5 Músicas
      let ly = heroY + heroH + (isStory ? 54 : 36);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '800 24px "JetBrains Mono", monospace';
      ctx.fillText("TOP 5 MÚSICAS", pad, ly);
      ly += 38;
      const step = isStory ? 115 : 82;
      d.tracks.slice(0, 5).forEach((t, i) => {
        ctx.fillStyle = i === 0 ? "#B8FF3C" : "#FFFFFF";
        ctx.font = `900 ${isStory ? 40 : 32}px "Anton", sans-serif`;
        ctx.fillText(`0${i + 1}`, pad, ly + 30);
        ctx.font = `700 ${isStory ? 30 : 24}px "Plus Jakarta Sans", sans-serif`;
        u.drawTruncatedText(ctx, t.name, pad + 64, ly + 28, W - pad * 2 - 220);
        ctx.fillStyle = "#E4E4E7";
        ctx.font = '600 18px "JetBrains Mono", monospace';
        ctx.textAlign = "right";
        ctx.fillText(`${u.fmtNum(t.plays)}×`, W - pad, ly + 28);
        ctx.textAlign = "left";
        ly += step;
      });
    }

    drawFooterLine(ctx, W, H, `MÁQUINA DO TEMPO · ${d.shortPeriod}`, d.handle, "#FFFFFF");
  }

  // =========================================================================
  // TEMA 02 — FESTIVAL MUSIC POSTER / INSTAFEST
  // =========================================================================
  function renderFestival(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Gradiente pôr do sol atmosférico (céu azul -> coral -> dourado)
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#1E2952");
    grad.addColorStop(0.38, "#6D3B68");
    grad.addColorStop(0.72, "#E86A58");
    grad.addColorStop(1, "#F6B966");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Sol / horizonte de festival
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.84, 210, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 236, 179, 0.25)";
    ctx.fill();
    ctx.restore();

    // Silhueta de montanhas/palco na base
    ctx.save();
    ctx.fillStyle = "rgba(19, 17, 36, 0.85)";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, H - 140);
    ctx.lineTo(W * 0.22, H - 190);
    ctx.lineTo(W * 0.48, H - 135);
    ctx.lineTo(W * 0.76, H - 205);
    ctx.lineTo(W, H - 145);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    u.drawGrainOverlay(ctx, W, H, 0.05);

    const pad = 64;
    // Cabeçalho do Festival
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFE8B6";
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(`EDIÇÃO ESPECIAL · ${d.periodLabel.toUpperCase()}`, W / 2, isStory ? 115 : 88);

    ctx.fillStyle = "#FFFFFF";
    u.drawFitText(ctx, `${d.handle.replace(/^@/, "").toUpperCase()} FEST`, W / 2, isStory ? 195 : 155, W - pad * 2, isStory ? 84 : 68, 40, (sz) => `700 ${sz}px "Oswald", sans-serif`, "center");
    ctx.restore();

    if (mode === "capa") {
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - (isStory ? 230 : 175), isStory ? 260 : 200, isStory ? 460 : 350, isStory ? 460 : 350, {
        shape: "arch",
        borderColor: "#FFE8B6",
        borderWidth: 5,
        label: d.a1.name
      });
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFE8B6";
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillText("★ HEADLINER PRINCIPAL ★", W / 2, isStory ? 790 : 605);
      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, isStory ? 895 : 695, W - pad * 2, isStory ? 102 : 82, 42, (sz) => `700 ${sz}px "Oswald", sans-serif`, "center");

      const line2 = d.artists.slice(1, 4).map((a) => a.name.toUpperCase()).join("  •  ");
      ctx.fillStyle = "#FFF5E1";
      ctx.font = `600 ${isStory ? 34 : 28}px "Oswald", sans-serif`;
      u.drawWrappedText(ctx, line2, W / 2, isStory ? 995 : 770, W - pad * 2, 44, 2, "center");

      ctx.fillStyle = "#FFE8B6";
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MINUTOS DE SOM · ${u.fmtNum(d.s.total_plays)} PLAYS`, W / 2, isStory ? 1160 : 900);
    } else if (mode === "musicas") {
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFE8B6";
      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillText("SETLIST PRINCIPAL DO PALCO", W / 2, isStory ? 265 : 210);
      let y = isStory ? 340 : 265;
      const step = isStory ? 225 : 155;
      d.tracks.slice(0, 5).forEach((t, i) => {
        const imgSz = isStory ? 140 : 104;
        u.drawCoverImage(ctx, imgs.get(t.album && t.album.image), pad, y, imgSz, imgSz, { shape: "round", radius: 14, borderColor: "#FFE8B6", borderWidth: 2, label: t.name });
        ctx.textAlign = "left";
        ctx.fillStyle = "#FFE8B6";
        ctx.font = '700 20px "JetBrains Mono", monospace';
        ctx.fillText(`FAIXA 0${i + 1} · ${u.fmtNum(t.plays)} PLAYS`, pad + imgSz + 26, y + 36);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `700 ${isStory ? 46 : 34}px "Oswald", sans-serif`;
        u.drawTruncatedText(ctx, t.name.toUpperCase(), pad + imgSz + 26, y + (isStory ? 88 : 74), W - pad * 2 - imgSz - 32);
        ctx.fillStyle = "#FDE68A";
        ctx.font = `500 ${isStory ? 24 : 20}px "Plus Jakarta Sans", sans-serif`;
        u.drawTruncatedText(ctx, u.safeStr(t.artist_names), pad + imgSz + 26, y + (isStory ? 124 : 102), W - pad * 2 - imgSz - 32);
        y += step;
      });
    } else if (mode === "ritmo") {
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFE8B6";
      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillText("PROGRAMAÇÃO DE HORÁRIOS DOS PALCOS", W / 2, isStory ? 270 : 210);
      const cy = isStory ? 760 : 540;
      const maxR = isStory ? 330 : 240;
      u.drawRadial24hChart(ctx, W / 2, cy, maxR, 88, d.hourly, {
        barColor: "#FFE8B6",
        peakColor: "#FFFFFF",
        ringColor: "rgba(255,255,255,0.28)",
        labelColor: "#FFFFFF",
        mode: "bars"
      });
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 ${isStory ? 54 : 42}px "Oswald", sans-serif`;
      ctx.fillText(`PICO NO PALCO: ${u.safeStr(d.peakHour.label)} · TURNO ${u.safeStr(d.domPeriod.label).toUpperCase()}`, W / 2, isStory ? 1240 : 880);
    } else {
      // Poster & Artistas: Lineup oficial por palcos!
      const head = d.artists[0] || {};
      const row2 = d.artists.slice(1, 3);
      const row3 = d.artists.slice(3, 6);
      const row4 = d.artists.slice(6, 10);

      u.drawCoverImage(ctx, imgs.get(head.image), W / 2 - (isStory ? 170 : 125), isStory ? 235 : 185, isStory ? 340 : 250, isStory ? 340 : 250, {
        shape: "circle",
        borderColor: "#FFE8B6",
        borderWidth: 5,
        label: head.name
      });

      ctx.textAlign = "center";
      ctx.fillStyle = "#FFE8B6";
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText("PALCO PRINCIPAL · HEADLINER", W / 2, isStory ? 625 : 472);

      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, u.safeStr(head.name).toUpperCase(), W / 2, isStory ? 720 : 548, W - pad * 2, isStory ? 106 : 84, 42, (sz) => `700 ${sz}px "Oswald", sans-serif`, "center");

      if (row2.length) {
        ctx.fillStyle = "#FFF7E6";
        ctx.font = `700 ${isStory ? 58 : 44}px "Oswald", sans-serif`;
        u.drawTruncatedText(ctx, row2.map((a) => a.name.toUpperCase()).join("  •  "), W / 2, isStory ? 840 : 635, W - pad * 2, "center");
      }
      if (row3.length) {
        ctx.fillStyle = "#FFE4B5";
        ctx.font = `600 ${isStory ? 42 : 34}px "Oswald", sans-serif`;
        u.drawTruncatedText(ctx, row3.map((a) => a.name.toUpperCase()).join(" · "), W / 2, isStory ? 930 : 700, W - pad * 2, "center");
      }
      if (row4.length) {
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        ctx.font = `500 ${isStory ? 30 : 24}px "Oswald", sans-serif`;
        u.drawWrappedText(ctx, row4.map((a) => a.name.toUpperCase()).join(" · "), W / 2, isStory ? 1010 : 755, W - pad * 2, 38, 2, "center");
      }

      // Bloco inferior: Hino do festival + Minutos
      const boxY = isStory ? 1180 : 865;
      ctx.fillStyle = "rgba(19, 17, 36, 0.45)";
      u.roundRectPath(ctx, pad, boxY, W - pad * 2, isStory ? 220 : 165, 16);
      ctx.fill();
      ctx.fillStyle = "#FFE8B6";
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText("HINO OFICIAL DO FESTIVAL", W / 2, boxY + 46);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 ${isStory ? 44 : 34}px "Oswald", sans-serif`;
      u.drawTruncatedText(ctx, u.safeStr(d.t1.name).toUpperCase(), W / 2, boxY + (isStory ? 108 : 88), W - pad * 2 - 40, "center");
      ctx.fillStyle = "#FDE68A";
      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MINUTOS · ${u.fmtNum(d.s.total_plays)} REPRODUÇÕES`, W / 2, boxY + (isStory ? 165 : 132));
    }

    drawFooterLine(ctx, W, H, "SPOTIFY FESTIVAL EDITION", d.handle, "#FFFFFF");
  }

  // =========================================================================
  // TEMA 03 — BRUTALISMO URBANO / ZINE UNDERGROUND
  // =========================================================================
  function renderZine(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Papel xerox off-white + textura
    ctx.fillStyle = "#ECE8DF";
    ctx.fillRect(0, 0, W, H);
    u.drawGrainOverlay(ctx, W, H, 0.09);

    // Faixa preta brutalista no topo
    ctx.fillStyle = "#111111";
    ctx.fillRect(0, 0, W, isStory ? 170 : 140);
    ctx.fillStyle = "#E11D2E";
    ctx.fillRect(0, isStory ? 170 : 140, W, 14);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = '900 44px "Archivo Black", sans-serif';
    ctx.fillText("ZINE // SOM UNDERGROUND", 48, isStory ? 92 : 76);
    ctx.fillStyle = "#FACC15";
    ctx.font = '700 20px "Space Mono", monospace';
    ctx.fillText(`ISSUE #${String(report.month_number || 1).padStart(2, "0")} · ${d.periodLabel.toUpperCase()}`, 48, isStory ? 136 : 114);

    const pad = 48;
    if (mode === "capa") {
      // Foto recortada com borda rasgada + tratamento xerox P&B
      ctx.save();
      ctx.translate(W / 2, isStory ? 650 : 480);
      ctx.rotate(-0.03);
      const sz = isStory ? 640 : 460;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), -sz / 2, -sz / 2, sz, sz, {
        shape: "torn",
        filter: "grayscale(1) contrast(1.45)",
        halftone: true,
        borderColor: "#111111",
        borderWidth: 6,
        label: d.a1.name
      });
      // Fita adesiva amarela
      ctx.fillStyle = "rgba(250, 204, 21, 0.85)";
      ctx.fillRect(-110, -sz / 2 - 20, 220, 42);
      ctx.restore();

      // Etiqueta vermelha inclinada
      ctx.save();
      ctx.translate(pad + 20, isStory ? 1050 : 755);
      ctx.rotate(0.02);
      ctx.fillStyle = "#E11D2E";
      ctx.fillRect(0, 0, W - pad * 2 - 40, 110);
      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, u.safeStr(d.a1.name).toUpperCase(), 24, 76, W - pad * 2 - 90, 68, 32, (sz) => `900 ${sz}px "Archivo Black", sans-serif`);
      ctx.restore();

      ctx.fillStyle = "#111111";
      ctx.font = '700 28px "Space Mono", monospace';
      ctx.fillText(`> ${u.fmtNum(d.s.total_minutes)} MINUTOS GRAVADOS`, pad, isStory ? 1270 : 945);
      ctx.fillText(`> ${u.fmtNum(d.s.total_plays)} PLAYS · ${u.fmtNum(d.s.unique_artists)} BANDAS/ARTISTAS`, pad, isStory ? 1318 : 988);
    } else if (mode === "musicas" || mode === "artistas") {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#111111";
      ctx.font = '900 54px "Archivo Black", sans-serif';
      ctx.fillText(isArt ? "RANKING // ARTISTAS" : "PLAYLIST // FAIXAS", pad, isStory ? 260 : 215);

      let y = isStory ? 310 : 250;
      const step = isStory ? 255 : 172;
      items.forEach((it, idx) => {
        ctx.save();
        ctx.translate(pad, y);
        ctx.rotate((idx % 2 === 0 ? -1 : 1) * 0.012);
        ctx.fillStyle = idx === 0 ? "#111111" : "#FFFFFF";
        ctx.fillRect(0, 0, W - pad * 2, step - 24);
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 4;
        ctx.strokeRect(0, 0, W - pad * 2, step - 24);

        const imSz = step - 46;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), 12, 11, imSz, imSz, {
          shape: "rect",
          filter: "grayscale(1) contrast(1.35)",
          halftone: true,
          label: it.name
        });

        ctx.fillStyle = idx === 0 ? "#FACC15" : "#E11D2E";
        ctx.font = '900 44px "Archivo Black", sans-serif';
        ctx.fillText(`#${idx + 1}`, imSz + 30, 54);

        ctx.fillStyle = idx === 0 ? "#FFFFFF" : "#111111";
        ctx.font = `700 ${isStory ? 30 : 24}px "Space Mono", monospace`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), imSz + 110, 52, W - pad * 2 - imSz - 130);

        ctx.fillStyle = idx === 0 ? "#D4D4D8" : "#444444";
        ctx.font = '700 20px "Space Mono", monospace';
        const sub = isArt ? `${u.fmtNum(it.plays)} PLAYS · ${u.fmtNum(it.minutes)} MIN` : `${u.safeStr(it.artist_names)} · ${u.fmtNum(it.plays)}×`;
        u.drawTruncatedText(ctx, sub, imSz + 30, step - 54, W - pad * 2 - imSz - 50);
        ctx.restore();
        y += step;
      });
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#111111";
      ctx.font = '900 50px "Archivo Black", sans-serif';
      ctx.fillText("FREQUÊNCIA // 24H", pad, isStory ? 265 : 215);
      const cy = isStory ? 330 : 260;
      const ch = isStory ? 540 : 380;
      ctx.fillStyle = "#111111";
      ctx.fillRect(pad, cy, W - pad * 2, ch);
      u.draw24hBars(ctx, pad + 24, cy + 32, W - pad * 2 - 48, ch - 60, d.hourly, {
        barColor: "#ECE8DF",
        peakColor: "#E11D2E",
        trackColor: "rgba(255,255,255,0.1)",
        labelColor: "#FACC15",
        rounded: 0
      });
      ctx.fillStyle = "#111111";
      ctx.font = '700 30px "Space Mono", monospace';
      ctx.fillText(`PICO DE RUIDO: ${u.safeStr(d.peakHour.label)} BRT`, pad, cy + ch + 70);
      ctx.fillText(`TURNO DOMINANTE: ${u.safeStr(d.domPeriod.label).toUpperCase()} (${d.domPeriod.pct || 0}%)`, pad, cy + ch + 115);
    } else {
      // Poster Zine
      const imgSz = isStory ? 380 : 270;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), pad, isStory ? 220 : 180, imgSz, imgSz, {
        shape: "torn",
        filter: "grayscale(1) contrast(1.4)",
        halftone: true,
        borderColor: "#111111",
        borderWidth: 5,
        label: d.a1.name
      });

      const rx = pad + imgSz + 30;
      const rw = W - pad - rx;
      ctx.fillStyle = "#111111";
      ctx.fillRect(rx, isStory ? 220 : 180, rw, 64);
      ctx.fillStyle = "#FACC15";
      ctx.font = '700 22px "Space Mono", monospace';
      ctx.fillText("HEADLINER DO ZINE", rx + 16, isStory ? 260 : 220);

      ctx.fillStyle = "#111111";
      u.drawFitText(ctx, u.safeStr(d.a1.name).toUpperCase(), rx, isStory ? 350 : 295, rw, 58, 28, (sz) => `900 ${sz}px "Archivo Black", sans-serif`);
      ctx.font = '700 22px "Space Mono", monospace';
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MIN`, rx, isStory ? 415 : 350);
      ctx.fillText(`${u.fmtNum(d.s.total_plays)} PLAYS`, rx, isStory ? 450 : 382);

      // Faixas em recorte bruto
      let ty = isStory ? 660 : 490;
      ctx.fillStyle = "#E11D2E";
      ctx.fillRect(pad, ty, 320, 44);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 22px "Space Mono", monospace';
      ctx.fillText("SIDE A // TOP 5", pad + 16, ty + 30);
      ty += 66;

      d.tracks.slice(0, 5).forEach((t, i) => {
        ctx.fillStyle = "#111111";
        ctx.font = `700 ${isStory ? 28 : 22}px "Space Mono", monospace`;
        u.drawTruncatedText(ctx, `0${i + 1}. ${t.name.toUpperCase()} — ${u.safeStr(t.artist_names)}`, pad, ty, W - pad * 2);
        ty += isStory ? 64 : 48;
      });
    }

    u.drawBarcode(ctx, pad, H - 120, 260, 56, "#111111", `ZINE-${d.shortPeriod}`);
    drawFooterLine(ctx, W, H, "", `${d.handle} // NO COPYRIGHT`, "#111111", '700 18px "Space Mono", monospace', 48, 52);
  }

  // =========================================================================
  // TEMA 04 — NOSTALGIA Y2K / WINDOWS 98 & MP3 PLAYER
  // =========================================================================
  function drawWin98Window(ctx, x, y, w, h, title, accentBar = "#000080") {
    ctx.save();
    ctx.fillStyle = "#C0C0C0";
    ctx.fillRect(x, y, w, h);
    // Borda chanfrada 3D
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
    ctx.strokeStyle = "#404040";
    ctx.beginPath();
    ctx.moveTo(x + w, y);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.stroke();

    // Barra de título
    const barGrad = ctx.createLinearGradient(x + 6, y + 6, x + w - 6, y + 6);
    barGrad.addColorStop(0, accentBar);
    barGrad.addColorStop(1, "#1084D0");
    ctx.fillStyle = barGrad;
    ctx.fillRect(x + 6, y + 6, w - 12, 40);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = '700 22px "Share Tech Mono", monospace';
    ctx.fillText(title, x + 16, y + 33);

    // Botões _ [] X
    ["_", "□", "×"].forEach((sym, i) => {
      const bx = x + w - 110 + i * 34;
      const by = y + 11;
      ctx.fillStyle = "#C0C0C0";
      ctx.fillRect(bx, by, 28, 28);
      ctx.strokeStyle = "#404040";
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, 28, 28);
      ctx.fillStyle = "#000000";
      ctx.font = '700 18px "Share Tech Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText(sym, bx + 14, by + 21);
      ctx.textAlign = "left";
    });
    ctx.restore();
  }

  function renderY2K(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Desktop teal clássico + grade pixelada sutil
    ctx.fillStyle = "#008080";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    for (let gy = 0; gy < H; gy += 32) ctx.fillRect(0, gy, W, 1);

    const pad = 44;
    // Janela principal
    const winY = isStory ? 84 : 60;
    const winH = H - (isStory ? 180 : 140);
    drawWin98Window(ctx, pad, winY, W - pad * 2, winH, `WINAMP_2001.EXE — ${d.periodLabel.toUpperCase()}`);

    // Visor LCD estilo Winamp
    const lcdX = pad + 26;
    const lcdY = winY + 68;
    const lcdW = W - pad * 2 - 52;
    const lcdH = isStory ? 170 : 135;
    ctx.fillStyle = "#0B1612";
    ctx.fillRect(lcdX, lcdY, lcdW, lcdH);
    ctx.strokeStyle = "#404040";
    ctx.lineWidth = 3;
    ctx.strokeRect(lcdX, lcdY, lcdW, lcdH);

    ctx.fillStyle = "#00FF66";
    ctx.font = `400 ${isStory ? 56 : 44}px "VT323", monospace`;
    ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MIN  //  192 KBPS  44 KHZ`, lcdX + 22, lcdY + 56);
    ctx.fillStyle = "#FACC15";
    ctx.font = `400 ${isStory ? 34 : 28}px "VT323", monospace`;
    u.drawTruncatedText(ctx, `TOCANDO AGORA: ${u.safeStr(d.t1.name)} - ${u.safeStr(d.a1.name)}`, lcdX + 22, lcdY + (isStory ? 112 : 95), lcdW - 44);

    // Mini equalizador no LCD
    for (let b = 0; b < 24; b++) {
      const bh = 8 + ((d.hourly[b] || 1) % 28);
      ctx.fillStyle = b % 3 === 0 ? "#FF3366" : "#00FF66";
      ctx.fillRect(lcdX + 22 + b * 14, lcdY + lcdH - 12 - bh, 10, bh);
    }

    const bodyY = lcdY + lcdH + 28;
    if (mode === "capa") {
      const imgSz = isStory ? 540 : 390;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - imgSz / 2, bodyY + 20, imgSz, imgSz, {
        borderColor: "#404040",
        borderWidth: 4,
        label: d.a1.name
      });
      ctx.fillStyle = "#000080";
      ctx.font = `700 ${isStory ? 44 : 34}px "Silkscreen", monospace`;
      ctx.textAlign = "center";
      u.drawTruncatedText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, bodyY + imgSz + 95, lcdW, "center");
      ctx.fillStyle = "#111111";
      ctx.font = `400 ${isStory ? 34 : 28}px "VT323", monospace`;
      ctx.fillText(`PLAYS: ${u.fmtNum(d.s.total_plays)} | ARTISTAS: ${u.fmtNum(d.s.unique_artists)} | PICO: ${u.safeStr(d.peakHour.label)}`, W / 2, bodyY + imgSz + 150);
      ctx.textAlign = "left";
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#000000";
      ctx.font = '700 28px "Share Tech Mono", monospace';
      ctx.fillText("ANALISADOR DE ESPECTRO 24H (BRT)", lcdX, bodyY + 26);
      const ch = isStory ? 560 : 360;
      ctx.fillStyle = "#09120E";
      ctx.fillRect(lcdX, bodyY + 50, lcdW, ch);
      u.draw24hBars(ctx, lcdX + 20, bodyY + 75, lcdW - 40, ch - 50, d.hourly, {
        barColor: "#00FF66",
        peakColor: "#FACC15",
        trackColor: "rgba(0,255,102,0.1)",
        labelColor: "#00FF66",
        rounded: 0
      });
      ctx.fillStyle = "#111111";
      ctx.font = '400 36px "VT323", monospace';
      ctx.fillText(`HORÁRIO DE PICO: ${u.safeStr(d.peakHour.label)} · TURNO: ${u.safeStr(d.domPeriod.label).toUpperCase()}`, lcdX, bodyY + ch + 115);
    } else {
      // Playlist estilo Winamp (Poster / Músicas / Artistas)
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      const listH = winY + winH - bodyY - 40;
      ctx.fillStyle = "#0A0C10";
      ctx.fillRect(lcdX, bodyY, lcdW, listH);
      ctx.strokeStyle = "#404040";
      ctx.lineWidth = 3;
      ctx.strokeRect(lcdX, bodyY, lcdW, listH);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 22px "Share Tech Mono", monospace';
      ctx.fillText(isArt ? "C:\\SPOTIFY\\TOP_ARTISTAS.M3U" : "C:\\SPOTIFY\\PLAYLIST_OFICIAL.M3U", lcdX + 18, bodyY + 38);

      let ry = bodyY + 66;
      const step = Math.floor((listH - 90) / 5);
      items.forEach((it, idx) => {
        const imSz = Math.min(step - 18, 120);
        const imUrl = isArt ? it.image : (it.album && it.album.image);
        u.drawCoverImage(ctx, imgs.get(imUrl), lcdX + 18, ry + 6, imSz, imSz, { label: it.name });
        ctx.fillStyle = idx === 0 ? "#FFFFFF" : "#00FF66";
        ctx.font = `400 ${isStory ? 38 : 30}px "VT323", monospace`;
        u.drawTruncatedText(ctx, `${idx + 1}. ${it.name}`, lcdX + imSz + 36, ry + 42, lcdW - imSz - 60);
        ctx.fillStyle = "#94A3B8";
        ctx.font = '400 26px "VT323", monospace';
        const sub = isArt ? `${u.fmtNum(it.plays)} plays · ${u.fmtNum(it.minutes)} min` : `${u.safeStr(it.artist_names)} · ${u.fmtNum(it.plays)} plays`;
        u.drawTruncatedText(ctx, sub, lcdX + imSz + 36, ry + 78, lcdW - imSz - 60);
        ry += step;
      });
    }

    // Barra de tarefas Windows 98
    ctx.fillStyle = "#C0C0C0";
    ctx.fillRect(0, H - 58, W, 58);
    ctx.fillStyle = "#111111";
    ctx.font = '700 22px "Share Tech Mono", monospace';
    ctx.fillText("Iniciar", 24, H - 22);
    ctx.textAlign = "right";
    ctx.fillText(`${d.handle} · ${d.shortPeriod}`, W - 24, H - 22);
    ctx.textAlign = "left";
  }

  // =========================================================================
  // TEMA 05 — GLASSMORPHISM / MUSIC PLAYER
  // =========================================================================
  function renderGlassPlayer(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Fundo formado pela capa ampliada e desfocada
    const bgImg = imgs.get(d.a1.image) || imgs.get(d.t1.album && d.t1.album.image);
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, W, H);
    if (bgImg) {
      ctx.save();
      ctx.filter = "blur(44px) brightness(0.45) saturate(1.3)";
      const scale = Math.max(W / bgImg.width, H / bgImg.height) * 1.15;
      ctx.drawImage(bgImg, (W - bgImg.width * scale) / 2, (H - bgImg.height * scale) / 2, bgImg.width * scale, bgImg.height * scale);
      ctx.restore();
    }

    const pad = 64;
    const drawGlassPanel = (x, y, w, h, rad = 28) => {
      ctx.save();
      u.roundRectPath(ctx, x, y, w, h, rad);
      ctx.fillStyle = "rgba(255, 255, 255, 0.11)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    };

    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`TOCANDO AGORA · ${d.periodLabel.toUpperCase()}`, pad, isStory ? 96 : 74);

    if (mode === "capa" || mode === "poster") {
      const cardY = isStory ? 140 : 105;
      const cardH = isStory ? 980 : 730;
      drawGlassPanel(pad, cardY, W - pad * 2, cardH, 34);

      const artSz = isStory ? 540 : 380;
      u.drawCoverImage(ctx, imgs.get(d.t1.album && d.t1.album.image) || bgImg, W / 2 - artSz / 2, cardY + 54, artSz, artSz, {
        shape: "round",
        radius: 26,
        borderColor: "rgba(255,255,255,0.35)",
        borderWidth: 2,
        label: d.t1.name
      });

      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, u.safeStr(d.t1.name), W / 2, cardY + artSz + 125, W - pad * 2 - 80, isStory ? 48 : 38, 24, (sz) => `700 ${sz}px "Plus Jakarta Sans", sans-serif`, "center");
      ctx.fillStyle = "rgba(255,255,255,0.78)";
      ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
      u.drawTruncatedText(ctx, u.safeStr(d.t1.artist_names), W / 2, cardY + artSz + 170, W - pad * 2 - 80, "center");

      // Barra de progresso + controles vetoriais
      const barY = cardY + artSz + (isStory ? 235 : 210);
      const barW = W - pad * 2 - 110;
      const barX = pad + 55;
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      u.roundRectPath(ctx, barX, barY, barW, 8, 4);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      u.roundRectPath(ctx, barX, barY, barW * 0.68, 8, 4);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(barX + barW * 0.68, barY + 4, 10, 0, Math.PI * 2);
      ctx.fill();

      // Botões ⏮ ⏸ ⏭
      const ctrlY = barY + (isStory ? 72 : 58);
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(W / 2, ctrlY, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(W / 2 - 10, ctrlY - 12, 7, 24);
      ctx.fillRect(W / 2 + 3, ctrlY - 12, 7, 24);

      if (mode === "poster") {
        // Fila inferior (Up Next)
        const upY = cardY + cardH + 28;
        drawGlassPanel(pad, upY, W - pad * 2, H - upY - 95, 28);
        ctx.fillStyle = "rgba(255,255,255,0.75)";
        ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`A SEGUIR · ${u.fmtNum(d.s.total_minutes)} MIN · ${u.fmtNum(d.s.total_plays)} PLAYS`, pad + 32, upY + 46);
        let ry = upY + 78;
        const step = isStory ? 112 : 78;
        d.artists.slice(0, 4).forEach((a, idx) => {
          const sz = step - 20;
          u.drawCoverImage(ctx, imgs.get(a.image), pad + 32, ry, sz, sz, { shape: "round", radius: 12, label: a.name });
          ctx.fillStyle = "#FFFFFF";
          ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
          u.drawTruncatedText(ctx, `${idx + 1}. ${a.name}`, pad + 52 + sz, ry + sz * 0.45, W - pad * 2 - sz - 90);
          ctx.fillStyle = "rgba(255,255,255,0.7)";
          ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(`${u.fmtNum(a.plays)} plays · ${u.fmtNum(a.minutes)} min`, pad + 52 + sz, ry + sz * 0.8);
          ry += step;
        });
      }
    } else if (mode === "musicas" || mode === "artistas") {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 52px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(isArt ? "Artistas em Destaque" : "Fila de Reprodução", pad, isStory ? 175 : 135);

      let y = isStory ? 230 : 180;
      const step = isStory ? 280 : 196;
      items.forEach((it, idx) => {
        drawGlassPanel(pad, y, W - pad * 2, step - 22, 24);
        const imSz = step - 62;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad + 20, y + 20, imSz, imSz, { shape: "round", radius: 16, label: it.name });
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`FAIXA 0${idx + 1}`, pad + imSz + 44, y + 58);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `700 ${isStory ? 34 : 28}px "Plus Jakarta Sans", sans-serif`;
        u.drawTruncatedText(ctx, it.name, pad + imSz + 44, y + 104, W - pad * 2 - imSz - 68);
        ctx.fillStyle = "rgba(255,255,255,0.78)";
        ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
        u.drawTruncatedText(ctx, isArt ? `${u.fmtNum(it.plays)} plays · ${u.fmtNum(it.minutes)} min` : u.safeStr(it.artist_names), pad + imSz + 44, y + 144, W - pad * 2 - imSz - 68);
        y += step;
      });
    } else {
      // Ritmo Glass
      drawGlassPanel(pad, isStory ? 150 : 115, W - pad * 2, isStory ? 840 : 620, 32);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 44px "Plus Jakarta Sans", sans-serif';
      ctx.fillText("Ondas de Audição (24h)", pad + 36, isStory ? 225 : 180);
      u.draw24hWave(ctx, pad + 36, isStory ? 290 : 225, W - pad * 2 - 72, isStory ? 560 : 400, d.hourly, {
        strokeColor: "#FFFFFF",
        fillColor: "rgba(255,255,255,0.22)",
        gridColor: "rgba(255,255,255,0.12)",
        labelColor: "rgba(255,255,255,0.85)"
      });
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Pico às ${u.safeStr(d.peakHour.label)} · Turno ${u.safeStr(d.domPeriod.label)} (${d.domPeriod.pct || 0}%)`, pad + 36, isStory ? 930 : 690);
    }

    drawFooterLine(ctx, W, H, `SPOTIFY PLAYER · ${d.shortPeriod}`, d.handle, "rgba(255,255,255,0.82)", '600 18px "Plus Jakarta Sans", sans-serif');
  }

  // =========================================================================
  // TEMA 06 — RECEIPTIFY / RECIBO TÉRMICO
  // =========================================================================
  function renderReceipt(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Mesa escura ao redor do cupom térmico
    ctx.fillStyle = "#18181B";
    ctx.fillRect(0, 0, W, H);

    const mx = 74;
    const my = isStory ? 72 : 52;
    const mw = W - mx * 2;
    const mh = H - my * 2;

    // Papel térmico com bordas serrilhadas em cima e embaixo
    ctx.save();
    ctx.fillStyle = "#F7F4EB";
    ctx.beginPath();
    ctx.moveTo(mx, my + 16);
    const teeth = 28;
    for (let i = 1; i <= teeth; i++) {
      ctx.lineTo(mx + (mw * i) / teeth, my + (i % 2 === 0 ? 16 : 0));
    }
    ctx.lineTo(mx + mw, my + mh - 16);
    for (let i = teeth - 1; i >= 0; i--) {
      ctx.lineTo(mx + (mw * i) / teeth, my + mh - (i % 2 === 0 ? 16 : 0));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    u.drawGrainOverlay(ctx, W, H, 0.04);

    const pad = mx + 52;
    const innerW = mw - 104;
    ctx.fillStyle = "#18181B";
    ctx.textAlign = "center";
    ctx.font = '700 44px "Courier Prime", monospace';
    ctx.fillText("RECEIPTIFY // SPOTIFY", W / 2, my + 90);
    ctx.font = '400 22px "Courier Prime", monospace';
    ctx.fillText(`PEDIDO #${d.shortPeriod} · CLIENTE: ${d.handle.toUpperCase()}`, W / 2, my + 130);

    const drawDashed = (yy) => {
      ctx.save();
      ctx.setLineDash([8, 6]);
      ctx.strokeStyle = "#52525B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad, yy);
      ctx.lineTo(pad + innerW, yy);
      ctx.stroke();
      ctx.restore();
    };

    drawDashed(my + 156);

    ctx.textAlign = "left";
    if (mode === "capa") {
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - (isStory ? 210 : 150), my + 195, isStory ? 420 : 300, isStory ? 420 : 300, {
        filter: "grayscale(1) contrast(1.25)",
        borderColor: "#18181B",
        borderWidth: 3,
        label: d.a1.name
      });
      ctx.textAlign = "center";
      ctx.font = '700 24px "Courier Prime", monospace';
      ctx.fillText("ITEM PRINCIPAL DA COMANDA", W / 2, my + (isStory ? 665 : 535));
      ctx.font = `700 ${isStory ? 46 : 36}px "Courier Prime", monospace`;
      u.drawTruncatedText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, my + (isStory ? 720 : 585), innerW, "center");
      ctx.font = '400 24px "Courier Prime", monospace';
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MINUTOS · ${u.fmtNum(d.s.total_plays)} PLAYS`, W / 2, my + (isStory ? 775 : 630));
    } else if (mode === "ritmo") {
      ctx.font = '700 24px "Courier Prime", monospace';
      ctx.fillText("HORÁRIOS DE IMPRESSÃO (24H BRT)", pad, my + 205);
      u.draw24hBars(ctx, pad, my + 245, innerW, isStory ? 460 : 320, d.hourly, {
        barColor: "#18181B",
        peakColor: "#DC2626",
        trackColor: "rgba(24,24,27,0.08)",
        labelColor: "#18181B",
        rounded: 0
      });
      ctx.font = '700 26px "Courier Prime", monospace';
      ctx.fillText(`HORA PICO ........ ${u.safeStr(d.peakHour.label)} (${u.fmtNum(d.peakHour.plays)} PLAYS)`, pad, my + (isStory ? 790 : 620));
      ctx.fillText(`TURNO ............ ${u.safeStr(d.domPeriod.label).toUpperCase()} (${d.domPeriod.pct || 0}%)`, pad, my + (isStory ? 835 : 660));
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 8);
      ctx.font = '700 22px "Courier Prime", monospace';
      ctx.fillText("QTD", pad, my + 200);
      ctx.fillText(isArt ? "ARTISTA" : "FAIXA", pad + 85, my + 200);
      ctx.textAlign = "right";
      ctx.fillText("MIN", pad + innerW, my + 200);
      ctx.textAlign = "left";
      drawDashed(my + 216);

      let y = my + 258;
      const step = isStory ? 110 : 72;
      items.forEach((it, idx) => {
        ctx.font = '700 24px "Courier Prime", monospace';
        ctx.fillText(`${String(it.plays || idx + 1).padStart(3, "0")}x`, pad, y);
        u.drawTruncatedText(ctx, it.name.toUpperCase(), pad + 85, y, innerW - 190);
        ctx.textAlign = "right";
        ctx.fillText(it.minutes ? `${u.fmtNum(it.minutes)}m` : `#${idx + 1}`, pad + innerW, y);
        ctx.textAlign = "left";
        if (!isArt && it.artist_names) {
          ctx.fillStyle = "#52525B";
          ctx.font = '400 18px "Courier Prime", monospace';
          u.drawTruncatedText(ctx, `   ${it.artist_names}`, pad + 85, y + 26, innerW - 190);
          ctx.fillStyle = "#18181B";
        }
        y += step;
      });
    }

    const footY = my + mh - 230;
    drawDashed(footY);
    ctx.font = '700 28px "Courier Prime", monospace';
    ctx.fillText("TOTAL MINUTOS:", pad, footY + 46);
    ctx.textAlign = "right";
    ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MIN`, pad + innerW, footY + 46);
    ctx.textAlign = "left";
    ctx.font = '400 20px "Courier Prime", monospace';
    ctx.fillText("OBRIGADO POR OUVIR COM A GENTE!", pad, footY + 86);

    u.drawBarcode(ctx, W / 2 - 190, footY + 110, 380, 74, "#18181B", `SPOTIFY-${d.shortPeriod}-${d.handle.toUpperCase()}`);
  }

  // =========================================================================
  // TEMA 07 — MIXTAPE / FITA CASSETE
  // =========================================================================
  function renderMixtape(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Mesa analógica retrô + folhas pautadas
    ctx.fillStyle = "#201A17";
    ctx.fillRect(0, 0, W, H);
    u.drawGrainOverlay(ctx, W, H, 0.08);

    const pad = 64;
    // Fita K7 desenhada em detalhes
    const casW = W - pad * 2;
    const casH = isStory ? 480 : 370;
    const casY = isStory ? 110 : 75;
    u.drawCassette(ctx, W / 2, casY + casH / 2, casW, casH, {
      title: `MIXTAPE ${d.periodLabel.toUpperCase()}`,
      sub: `PICO ${u.safeStr(d.peakHour.label)} · ${u.fmtNum(d.s.total_minutes)} MIN`,
      accentColor: "#EA580C",
      translucent: true
    });

    // Cartão pautado abaixo da fita (encarte da fita K7)
    const cardY = casY + casH + (isStory ? 46 : 30);
    const cardH = H - cardY - 90;
    ctx.fillStyle = "#F5EED8";
    ctx.fillRect(pad, cardY, W - pad * 2, cardH);
    ctx.strokeStyle = "#94A3B8";
    ctx.lineWidth = 1;
    for (let ly = cardY + 70; ly < cardY + cardH - 20; ly += 48) {
      ctx.beginPath();
      ctx.moveTo(pad + 20, ly);
      ctx.lineTo(W - pad - 20, ly);
      ctx.stroke();
    }

    ctx.fillStyle = "#EA580C";
    ctx.font = '700 28px "Permanent Marker", cursive';
    if (mode === "artistas") {
      ctx.fillText("LADO B // TOP 5 ARTISTAS", pad + 32, cardY + 52);
      let y = cardY + 114;
      const step = isStory ? 165 : 112;
      d.artists.slice(0, 5).forEach((a, i) => {
        const imSz = step - 28;
        u.drawCoverImage(ctx, imgs.get(a.image), pad + 32, y - 34, imSz, imSz, { borderColor: "#18181B", borderWidth: 2, label: a.name });
        ctx.fillStyle = "#18181B";
        ctx.font = '700 30px "Courier Prime", monospace';
        u.drawTruncatedText(ctx, `B${i + 1}. ${a.name}`, pad + 52 + imSz, y + 10, W - pad * 2 - imSz - 80);
        ctx.fillStyle = "#57534E";
        ctx.font = '400 22px "Courier Prime", monospace';
        ctx.fillText(`${u.fmtNum(a.plays)} plays · ${u.fmtNum(a.minutes)} min`, pad + 52 + imSz, y + 46);
        y += step;
      });
    } else if (mode === "ritmo") {
      ctx.fillText("ROTAÇÃO DA FITA // 24H BRT", pad + 32, cardY + 52);
      u.draw24hBars(ctx, pad + 32, cardY + 95, W - pad * 2 - 64, cardH - 180, d.hourly, {
        barColor: "#18181B",
        peakColor: "#EA580C",
        trackColor: "rgba(0,0,0,0.08)",
        labelColor: "#18181B",
        rounded: 2
      });
      ctx.fillStyle = "#18181B";
      ctx.font = '700 24px "Courier Prime", monospace';
      ctx.fillText(`Fita mais rebobinada às ${u.safeStr(d.peakHour.label)} (${u.safeStr(d.domPeriod.label)})`, pad + 32, cardY + cardH - 36);
    } else if (mode === "capa") {
      ctx.fillText("FAIXA-TÍTULO DA MIXTAPE", pad + 32, cardY + 52);
      const imSz = isStory ? 340 : 230;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), pad + 32, cardY + 90, imSz, imSz, { borderColor: "#18181B", borderWidth: 3, label: d.a1.name });
      ctx.fillStyle = "#18181B";
      ctx.font = '700 42px "Permanent Marker", cursive';
      u.drawTruncatedText(ctx, d.a1.name || "—", pad + 56 + imSz, cardY + 165, W - pad * 2 - imSz - 80);
      ctx.font = '700 24px "Courier Prime", monospace';
      ctx.fillText(`Lado A: ${u.safeStr(d.t1.name)}`, pad + 56 + imSz, cardY + 225);
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} minutos gravados`, pad + 56 + imSz, cardY + 268);
    } else {
      // Poster & Músicas: Lado A Top 5 Músicas + resumo Lado B
      ctx.fillText("LADO A // TOP 5 MÚSICAS", pad + 32, cardY + 52);
      let y = cardY + 110;
      const step = isStory ? 135 : 94;
      d.tracks.slice(0, 5).forEach((t, i) => {
        ctx.fillStyle = "#18181B";
        ctx.font = '700 26px "Courier Prime", monospace';
        u.drawTruncatedText(ctx, `A${i + 1}. ${t.name} — ${u.safeStr(t.artist_names)}`, pad + 32, y, W - pad * 2 - 160);
        ctx.textAlign = "right";
        ctx.fillStyle = "#EA580C";
        ctx.fillText(`${u.fmtNum(t.plays)}×`, W - pad - 32, y);
        ctx.textAlign = "left";
        y += step;
      });
      if (isStory) {
        ctx.fillStyle = "#EA580C";
        ctx.font = '700 24px "Permanent Marker", cursive';
        ctx.fillText(`LADO B HEADLINER: ${u.safeStr(d.a1.name).toUpperCase()}`, pad + 32, cardY + cardH - 42);
      }
    }

    drawFooterLine(ctx, W, H, `C-90 ANALOG TAPE · ${d.shortPeriod}`, d.handle, "#F5EED8", '700 18px "Space Mono", monospace');
  }

  // =========================================================================
  // TEMA 08 — CYBER HUD / RADAR MUSICAL
  // =========================================================================
  function renderCyberHud(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#040812";
    ctx.fillRect(0, 0, W, H);

    // Grade técnica + scanlines
    ctx.strokeStyle = "rgba(0, 240, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    const pad = 56;
    // Cantoneiras táticas
    ctx.strokeStyle = "#00F0FF";
    ctx.lineWidth = 3;
    const cLen = 36;
    [[pad, pad, 1, 1], [W - pad, pad, -1, 1], [pad, H - pad, 1, -1], [W - pad, H - pad, -1, -1]].forEach(([cx, cy, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(cx + dx * cLen, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + dy * cLen);
      ctx.stroke();
    });

    ctx.fillStyle = "#00F0FF";
    ctx.font = '700 20px "Share Tech Mono", monospace';
    ctx.fillText(`SYS.TELEMETRY // ${d.periodLabel.toUpperCase()}`, pad + 20, pad + 34);
    ctx.textAlign = "right";
    ctx.fillStyle = "#B8FF3C";
    ctx.fillText(`NODE: ${d.handle.toUpperCase()}`, W - pad - 20, pad + 34);
    ctx.textAlign = "left";

    if (mode === "ritmo") {
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '800 44px "Orbitron", sans-serif';
      ctx.fillText("RADAR DE FREQUÊNCIA 24H", pad + 20, isStory ? 185 : 155);

      const cy = isStory ? 690 : 510;
      const maxR = isStory ? 330 : 235;
      u.drawRadial24hChart(ctx, W / 2, cy, maxR, 70, d.hourly, {
        barColor: "#00F0FF",
        peakColor: "#B8FF3C",
        ringColor: "rgba(0, 240, 255, 0.25)",
        labelColor: "#00F0FF",
        mode: "radar"
      });

      const boxY = isStory ? 1160 : 845;
      ctx.strokeStyle = "#00F0FF";
      ctx.strokeRect(pad + 20, boxY, W - pad * 2 - 40, 140);
      ctx.fillStyle = "#B8FF3C";
      ctx.font = '700 28px "Share Tech Mono", monospace';
      ctx.fillText(`> ANOMALIA DETECTADA: ${u.safeStr(d.peakHour.label)} BRT (${u.fmtNum(d.peakHour.plays)} PLAYS)`, pad + 44, boxY + 56);
      ctx.fillStyle = "#00F0FF";
      ctx.fillText(`> TURNO PREDOMINANTE: ${u.safeStr(d.domPeriod.label).toUpperCase()} (${d.domPeriod.pct || 0}%)`, pad + 44, boxY + 104);
    } else if (mode === "capa") {
      const sz = isStory ? 520 : 370;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - sz / 2, isStory ? 220 : 175, sz, sz, {
        shape: "circle",
        borderColor: "#00F0FF",
        borderWidth: 4,
        tint: "#00F0FF",
        tintAlpha: 0.12,
        label: d.a1.name
      });
      ctx.textAlign = "center";
      ctx.fillStyle = "#B8FF3C";
      ctx.font = '700 24px "Share Tech Mono", monospace';
      ctx.fillText("ALVO PRINCIPAL IDENTIFICADO", W / 2, isStory ? 810 : 600);
      ctx.fillStyle = "#FFFFFF";
      u.drawFitText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, isStory ? 890 : 668, W - pad * 2 - 40, 72, 34, (s) => `800 ${s}px "Orbitron", sans-serif`, "center");
      ctx.fillStyle = "#00F0FF";
      ctx.font = '700 28px "Share Tech Mono", monospace';
      ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MIN  |  ${u.fmtNum(d.s.total_plays)} PLAYS  |  ${u.fmtNum(d.s.unique_artists)} ARTISTAS`, W / 2, isStory ? 965 : 730);
      ctx.textAlign = "left";
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '800 44px "Orbitron", sans-serif';
      ctx.fillText(mode === "poster" ? "PAINEL TELEMÉTRICO" : (isArt ? "ALVOS // ARTISTAS" : "SINAIS // MÚSICAS"), pad + 20, isStory ? 180 : 150);

      if (mode === "poster") {
        ctx.fillStyle = "#B8FF3C";
        ctx.font = '700 62px "Orbitron", sans-serif';
        ctx.fillText(`${u.fmtNum(d.s.total_minutes)} MIN`, pad + 20, isStory ? 275 : 225);
        ctx.fillStyle = "#00F0FF";
        ctx.font = '700 22px "Share Tech Mono", monospace';
        ctx.fillText(`PLAYS: ${u.fmtNum(d.s.total_plays)} // ARTISTAS: ${u.fmtNum(d.s.unique_artists)} // PICO: ${u.safeStr(d.peakHour.label)}`, pad + 20, isStory ? 318 : 262);
      }

      let y = mode === "poster" ? (isStory ? 375 : 300) : (isStory ? 240 : 195);
      const step = mode === "poster" ? (isStory ? 240 : 165) : (isStory ? 270 : 185);
      items.forEach((it, i) => {
        const h = step - 20;
        ctx.strokeStyle = i === 0 ? "#B8FF3C" : "rgba(0, 240, 255, 0.45)";
        ctx.lineWidth = i === 0 ? 3 : 1.5;
        ctx.strokeRect(pad + 20, y, W - pad * 2 - 40, h);
        const imSz = h - 24;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad + 32, y + 12, imSz, imSz, {
          borderColor: "#00F0FF",
          borderWidth: 1.5,
          label: it.name
        });
        ctx.fillStyle = i === 0 ? "#B8FF3C" : "#00F0FF";
        ctx.font = '700 20px "Share Tech Mono", monospace';
        ctx.fillText(`[0${i + 1}] // ${u.fmtNum(it.plays)} PLAYS`, pad + imSz + 52, y + 42);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `700 ${isStory ? 32 : 25}px "Orbitron", sans-serif`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), pad + imSz + 52, y + 86, W - pad * 2 - imSz - 80);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `RADAR ONLINE · ${d.shortPeriod}`, d.handle, "#00F0FF", '700 16px "Share Tech Mono", monospace', pad + 20, 72);
  }

  // =========================================================================
  // TEMA 09 — MUSIC MAGAZINE / CAPA DE REVISTA
  // =========================================================================
  function renderMagazine(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Fundo editorial creme/marfim ou fotografia dominante na capa
    ctx.fillStyle = "#F6F2EA";
    ctx.fillRect(0, 0, W, H);

    const pad = 56;
    if (mode === "capa" || mode === "poster") {
      // Foto dominante em tela cheia
      const heroImg = imgs.get(d.a1.image) || imgs.get(d.t1.album && d.t1.album.image);
      u.drawCoverImage(ctx, heroImg, 0, 0, W, H, { label: d.a1.name });
      const scrim = ctx.createLinearGradient(0, 0, 0, H);
      scrim.addColorStop(0, "rgba(10,10,12,0.72)");
      scrim.addColorStop(0.35, "rgba(10,10,12,0.12)");
      scrim.addColorStop(0.68, "rgba(10,10,12,0.55)");
      scrim.addColorStop(1, "rgba(10,10,12,0.92)");
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, W, H);

      // Masthead gigante da revista
      ctx.fillStyle = "#F6F2EA";
      ctx.textAlign = "center";
      u.drawFitText(ctx, "SONORA", W / 2, isStory ? 195 : 158, W - pad * 2, isStory ? 185 : 148, 80, (sz) => `800 ${sz}px "Playfair Display", Georgia, serif`, "center");
      ctx.fillStyle = "#E11D48";
      ctx.font = '700 20px "Montserrat", sans-serif';
      ctx.fillText(`EDIÇÃO ${d.periodLabel.toUpperCase()}  ·  ESPECIAL DE MÚSICA`, W / 2, isStory ? 236 : 194);

      // Chamadas laterais exclusivas
      ctx.textAlign = "left";
      ctx.fillStyle = "#FDE047";
      ctx.font = '700 22px "Montserrat", sans-serif';
      ctx.fillText("EXCLUSIVO:", pad, isStory ? 480 : 350);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 32px "Libre Baskerville", serif';
      u.drawWrappedText(ctx, `${u.fmtNum(d.s.total_minutes)} minutos ouvidos`, pad, isStory ? 520 : 386, 360, 40, 2);

      // Manchete de capa embaixo
      const baseY = H - (isStory ? 460 : 340);
      ctx.fillStyle = "#E11D48";
      ctx.fillRect(pad, baseY - 46, 230, 34);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 18px "Montserrat", sans-serif';
      ctx.fillText("ARTISTA DE CAPA", pad + 16, baseY - 23);

      u.drawFitText(ctx, u.safeStr(d.a1.name), pad, baseY + 58, W - pad * 2 - 210, isStory ? 92 : 74, 40, (sz) => `800 ${sz}px "Playfair Display", serif`);
      ctx.fillStyle = "#E5E7EB";
      ctx.font = '500 26px "Montserrat", sans-serif';
      u.drawTruncatedText(ctx, `Faixa #1: ${u.safeStr(d.t1.name)} · ${u.fmtNum(d.s.total_plays)} plays`, pad, baseY + 115, W - pad * 2 - 210);

      u.drawBarcode(ctx, W - pad - 180, H - 140, 180, 64, "#FFFFFF", `R$ 0,00 · ${d.shortPeriod}`);
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#18181B";
      ctx.font = '800 58px "Playfair Display", serif';
      ctx.fillText("Ritmo da Edição", pad, isStory ? 140 : 110);
      ctx.fillStyle = "#E11D48";
      ctx.fillRect(pad, isStory ? 164 : 132, 160, 5);
      u.draw24hWave(ctx, pad, isStory ? 260 : 200, W - pad * 2, isStory ? 560 : 400, d.hourly, {
        strokeColor: "#18181B",
        fillColor: "rgba(225, 29, 72, 0.16)",
        gridColor: "rgba(24,24,27,0.12)",
        labelColor: "#18181B"
      });
      ctx.fillStyle = "#18181B";
      ctx.font = 'italic 600 34px "Playfair Display", serif';
      ctx.fillText(`“Seu horário nobre foi às ${u.safeStr(d.peakHour.label)} no turno da ${u.safeStr(d.domPeriod.label)}.”`, pad, isStory ? 920 : 680);
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      ctx.fillStyle = "#18181B";
      ctx.font = '800 62px "Playfair Display", serif';
      ctx.fillText(isArt ? "Personalidades" : "Trilha da Edição", pad, isStory ? 145 : 115);
      ctx.fillStyle = "#E11D48";
      ctx.fillRect(pad, isStory ? 170 : 138, W - pad * 2, 3);

      let y = isStory ? 225 : 175;
      const step = isStory ? 290 : 200;
      items.forEach((it, i) => {
        const imSz = step - 40;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, { label: it.name });
        ctx.fillStyle = "#E11D48";
        ctx.font = '700 20px "Montserrat", sans-serif';
        ctx.fillText(`Nº 0${i + 1}`, pad + imSz + 30, y + 42);
        ctx.fillStyle = "#18181B";
        ctx.font = `700 ${isStory ? 40 : 30}px "Playfair Display", serif`;
        u.drawTruncatedText(ctx, it.name, pad + imSz + 30, y + 92, W - pad * 2 - imSz - 40);
        ctx.fillStyle = "#52525B";
        ctx.font = '500 22px "Montserrat", sans-serif';
        u.drawTruncatedText(ctx, isArt ? `${u.fmtNum(it.plays)} plays · ${u.fmtNum(it.minutes)} min` : `${u.safeStr(it.artist_names)} · ${u.fmtNum(it.plays)}×`, pad + imSz + 30, y + 132, W - pad * 2 - imSz - 40);
        y += step;
      });
    }

    if (mode !== "capa" && mode !== "poster") {
      drawFooterLine(ctx, W, H, `REVISTA SONORA · ${d.periodLabel.toUpperCase()}`, d.handle, "#18181B", '600 18px "Montserrat", sans-serif');
    }
  }

  // =========================================================================
  // TEMA 10 — BOARDING PASS / PASSAGEM DE EMBARQUE
  // =========================================================================
  function renderBoarding(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#102033";
    ctx.fillRect(0, 0, W, H);

    const mx = 56;
    const my = isStory ? 84 : 60;
    const mw = W - mx * 2;
    const mh = H - my * 2;
    const splitY = my + Math.round(mh * 0.72);

    // Cartão de embarque creme com recortes semicirculares no picote
    ctx.save();
    ctx.fillStyle = "#F4EFE2";
    u.roundRectPath(ctx, mx, my, mw, mh, 24);
    ctx.fill();
    ctx.clip();

    // Faixa superior azul aviação
    ctx.fillStyle = "#16324F";
    ctx.fillRect(mx, my, mw, 110);
    ctx.fillStyle = "#E05A3F";
    ctx.fillRect(mx, my + 110, mw, 10);
    ctx.restore();

    ctx.save();

    // Recortes laterais do picote
    ctx.fillStyle = "#102033";
    [mx, mx + mw].forEach((cx) => {
      ctx.beginPath();
      ctx.arc(cx, splitY, 26, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.setLineDash([10, 8]);
    ctx.strokeStyle = "#94A3B8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(mx + 34, splitY);
    ctx.lineTo(mx + mw - 34, splitY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const pad = mx + 44;
    ctx.fillStyle = "#F4EFE2";
    ctx.font = '700 36px "Barlow Condensed", sans-serif';
    ctx.fillText("SPOTIFY AIRLINES // CARTÃO DE EMBARQUE", pad, my + 68);

    const prevLabel = d.s.delta_vs_prev && d.s.delta_vs_prev.prev_label ? d.s.delta_vs_prev.prev_label : "INÍCIO";
    const topGenre = (report.top_genres && report.top_genres[0] && report.top_genres[0].label) || (d.a1.genres && d.a1.genres[0]) || "MIX";

    // Bloco Origem -> Destino
    const routeY = my + 175;
    ctx.fillStyle = "#64748B";
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText("ORIGEM", pad, routeY);
    ctx.fillText("DESTINO", pad + 440, routeY);
    ctx.fillStyle = "#102033";
    ctx.font = `700 ${isStory ? 54 : 44}px "Barlow Condensed", sans-serif`;
    u.drawTruncatedText(ctx, prevLabel.toUpperCase(), pad, routeY + 54, 340);
    ctx.fillStyle = "#E05A3F";
    ctx.fillText("✈", pad + 365, routeY + 52);
    ctx.fillStyle = "#102033";
    u.drawTruncatedText(ctx, d.shortPeriod.toUpperCase(), pad + 440, routeY + 54, 380);

    if (mode === "ritmo") {
      ctx.fillStyle = "#102033";
      ctx.font = '700 28px "Barlow Condensed", sans-serif';
      ctx.fillText("RADAR DE VOO (24H BRT)", pad, routeY + 125);
      u.draw24hBars(ctx, pad, routeY + 150, mw - 88, splitY - (routeY + 190), d.hourly, {
        barColor: "#16324F",
        peakColor: "#E05A3F",
        trackColor: "rgba(16,32,51,0.08)",
        labelColor: "#16324F",
        rounded: 2
      });
    } else if (mode === "capa") {
      const sz = isStory ? 460 : 320;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - sz / 2, routeY + 115, sz, sz, {
        borderColor: "#16324F",
        borderWidth: 4,
        label: d.a1.name
      });
      ctx.textAlign = "center";
      ctx.fillStyle = "#102033";
      ctx.font = '700 46px "Barlow Condensed", sans-serif';
      u.drawTruncatedText(ctx, `PASSAGEIRO VIP: ${u.safeStr(d.a1.name).toUpperCase()}`, W / 2, routeY + sz + 185, mw - 88, "center");
      ctx.textAlign = "left";
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      let y = routeY + 120;
      const step = Math.floor((splitY - y - 20) / 5);
      items.forEach((it, idx) => {
        const imSz = Math.min(step - 16, 108);
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, { label: it.name });
        ctx.fillStyle = "#E05A3F";
        ctx.font = '700 22px "JetBrains Mono", monospace';
        ctx.fillText(`0${idx + 1}`, pad + imSz + 22, y + 36);
        ctx.fillStyle = "#102033";
        ctx.font = `700 ${isStory ? 36 : 28}px "Barlow Condensed", sans-serif`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), pad + imSz + 72, y + 38, mw - imSz - 180);
        ctx.fillStyle = "#475569";
        ctx.font = '600 18px "JetBrains Mono", monospace';
        ctx.fillText(`${u.fmtNum(it.plays)} PLAYS`, pad + imSz + 72, y + 70);
        y += step;
      });
    }

    // Canhoto inferior (campos de embarque)
    const stubY = splitY + 52;
    const cols = [
      { k: "ASSENTO (#1)", v: u.safeStr(d.t1.name).slice(0, 16).toUpperCase() },
      { k: "PORTÃO", v: String(topGenre).slice(0, 14).toUpperCase() },
      { k: "BAGAGEM", v: `${u.fmtNum(d.s.unique_artists)} ART` },
      { k: "HORA PICO", v: u.safeStr(d.peakHour.label) }
    ];
    cols.forEach((c, idx) => {
      const cx = pad + idx * 215;
      ctx.fillStyle = "#64748B";
      ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.fillText(c.k, cx, stubY);
      ctx.fillStyle = "#102033";
      ctx.font = '700 26px "Barlow Condensed", sans-serif';
      u.drawTruncatedText(ctx, c.v, cx, stubY + 34, 200);
    });

    u.drawBarcode(ctx, pad, my + mh - 125, mw - 88, 66, "#102033", `${d.handle.toUpperCase()} · ${u.fmtNum(d.s.total_minutes)} MIN`);
  }

  // =========================================================================
  // TEMA 11 — BAUHAUS / SWISS GRID
  // =========================================================================
  function renderBauhaus(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    ctx.fillStyle = "#F4F0E6";
    ctx.fillRect(0, 0, W, H);

    // Blocos geométricos primários Bauhaus
    ctx.fillStyle = "#D9381E";
    ctx.fillRect(0, 0, 260, isStory ? 260 : 210);
    ctx.fillStyle = "#1D4ED8";
    ctx.beginPath();
    ctx.arc(W - 140, isStory ? 210 : 170, 105, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#EAB308";
    ctx.fillRect(W - 220, H - 180, 220, 180);

    // Grade rígida preta 4px
    ctx.strokeStyle = "#141414";
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.beginPath();
    ctx.moveTo(36, isStory ? 290 : 230);
    ctx.lineTo(W - 36, isStory ? 290 : 230);
    ctx.stroke();

    const pad = 64;
    ctx.fillStyle = "#141414";
    u.drawFitText(ctx, d.periodLabel.toUpperCase(), 290, isStory ? 185 : 150, W - 490, 68, 34, (sz) => `700 ${sz}px "Space Grotesk", sans-serif`);
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText(`BAUHAUS ARCHIV // ${u.fmtNum(d.s.total_minutes)} MIN`, 290, isStory ? 235 : 192);

    const topY = isStory ? 330 : 265;
    if (mode === "capa") {
      const sz = isStory ? 560 : 410;
      u.drawCoverImage(ctx, imgs.get(d.a1.image), W / 2 - sz / 2, topY + 20, sz, sz, {
        shape: "circle",
        borderColor: "#141414",
        borderWidth: 6,
        label: d.a1.name
      });
      ctx.fillStyle = "#141414";
      u.drawFitText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, topY + sz + 115, W - pad * 2, 74, 34, (s) => `700 ${s}px "Space Grotesk", sans-serif`, "center");
      ctx.fillStyle = "#D9381E";
      ctx.font = '700 28px "Space Grotesk", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(`${u.fmtNum(d.s.total_plays)} REPRODUÇÕES · ${u.fmtNum(d.s.unique_artists)} ARTISTAS`, W / 2, topY + sz + 168);
      ctx.textAlign = "left";
    } else if (mode === "ritmo") {
      ctx.fillStyle = "#141414";
      ctx.font = '700 40px "Space Grotesk", sans-serif';
      ctx.fillText("COMPOSIÇÃO TEMPORAL 24H", pad, topY + 40);
      u.draw24hBars(ctx, pad, topY + 90, W - pad * 2, isStory ? 540 : 380, d.hourly, {
        barColor: "#1D4ED8",
        peakColor: "#D9381E",
        trackColor: "rgba(20,20,20,0.08)",
        labelColor: "#141414",
        rounded: 0
      });
      ctx.fillStyle = "#141414";
      ctx.font = '700 30px "Space Grotesk", sans-serif';
      ctx.fillText(`PICO: ${u.safeStr(d.peakHour.label)} · ${u.safeStr(d.domPeriod.label).toUpperCase()} (${d.domPeriod.pct || 0}%)`, pad, topY + (isStory ? 710 : 530));
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      let y = topY + 20;
      const step = isStory ? 265 : 182;
      items.forEach((it, idx) => {
        const imSz = step - 34;
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad, y, imSz, imSz, {
          shape: idx === 0 ? "circle" : "rect",
          borderColor: "#141414",
          borderWidth: 4,
          label: it.name
        });
        ctx.fillStyle = idx === 0 ? "#D9381E" : "#141414";
        ctx.font = '700 48px "Space Grotesk", sans-serif';
        ctx.fillText(`0${idx + 1}`, pad + imSz + 28, y + 54);
        ctx.fillStyle = "#141414";
        ctx.font = `700 ${isStory ? 34 : 26}px "Space Grotesk", sans-serif`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), pad + imSz + 106, y + 52, W - pad * 2 - imSz - 120);
        ctx.fillStyle = "#44403C";
        ctx.font = '600 20px "JetBrains Mono", monospace';
        ctx.fillText(`${u.fmtNum(it.plays)} PLAYS · ${u.fmtNum(it.minutes)} MIN`, pad + imSz + 106, y + 92);
        y += step;
      });
    }

    drawFooterLine(ctx, W, H, `SWISS GRID · ${d.shortPeriod}`, d.handle, "#141414", '700 18px "JetBrains Mono", monospace', 64, 58);
  }

  // =========================================================================
  // TEMA 12 — BLUEPRINT / PROJETO DE ENGENHARIA SONORA
  // =========================================================================
  function renderBlueprint(ctx, W, H, report, options, theme, imgs) {
    const u = U();
    const d = u.getSlideData(report, options);
    const mode = normMode(options.mode);
    const isStory = H >= 1600;

    // Azul Prússia técnico + grade milimetrada
    ctx.fillStyle = "#0A2558";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(186, 230, 253, 0.10)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = "rgba(186, 230, 253, 0.24)";
    for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    const pad = 54;
    ctx.strokeStyle = "#E0F2FE";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

    ctx.fillStyle = "#E0F2FE";
    ctx.font = '700 22px "Share Tech Mono", monospace';
    ctx.fillText(`PROJETO SONORO // ESCALA 1:1 // ${d.periodLabel.toUpperCase()}`, pad + 24, pad + 42);

    if (mode === "ritmo") {
      ctx.font = '700 34px "Share Tech Mono", monospace';
      ctx.fillText("DIAGRAMA DE CARGA ACÚSTICA (24H)", pad + 24, isStory ? 175 : 145);
      const cy = isStory ? 700 : 510;
      u.drawRadial24hChart(ctx, W / 2, cy, isStory ? 330 : 230, 72, d.hourly, {
        barColor: "#7DD3FC",
        peakColor: "#FFFFFF",
        ringColor: "rgba(224,242,254,0.35)",
        labelColor: "#E0F2FE",
        mode: "clock"
      });
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 26px "Share Tech Mono", monospace';
      ctx.fillText(`COTA MÁXIMA: ${u.safeStr(d.peakHour.label)} BRT · ${u.fmtNum(d.peakHour.plays)} PULSOS`, pad + 24, isStory ? 1180 : 850);
    } else if (mode === "capa") {
      const sz = isStory ? 500 : 350;
      const cx = W / 2;
      const cy = isStory ? 520 : 390;
      // Cotas técnicas ao redor da capa
      ctx.strokeStyle = "#7DD3FC";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, sz / 2 + 28, 0, Math.PI * 2);
      ctx.stroke();
      u.drawCoverImage(ctx, imgs.get(d.a1.image), cx - sz / 2, cy - sz / 2, sz, sz, {
        shape: "circle",
        tint: "#0A2558",
        tintAlpha: 0.25,
        borderColor: "#FFFFFF",
        borderWidth: 2,
        label: d.a1.name
      });
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 44px "Share Tech Mono", monospace';
      u.drawTruncatedText(ctx, u.safeStr(d.a1.name).toUpperCase(), W / 2, cy + sz / 2 + 95, W - pad * 2 - 60, "center");
      ctx.fillStyle = "#7DD3FC";
      ctx.font = '700 24px "Share Tech Mono", monospace';
      ctx.fillText(`VOLUME ACUMULADO: ${u.fmtNum(d.s.total_minutes)} MIN`, W / 2, cy + sz / 2 + 140);
      ctx.textAlign = "left";
    } else {
      const isArt = mode === "artistas";
      const items = (isArt ? d.artists : d.tracks).slice(0, 5);
      let y = isStory ? 165 : 140;
      const step = isStory ? 270 : 185;
      items.forEach((it, idx) => {
        const imSz = step - 40;
        ctx.strokeStyle = "#7DD3FC";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(pad + 24, y, W - pad * 2 - 48, step - 20);
        u.drawCoverImage(ctx, imgs.get(isArt ? it.image : (it.album && it.album.image)), pad + 36, y + 10, imSz, imSz, {
          tint: "#0A2558",
          tintAlpha: 0.22,
          borderColor: "#E0F2FE",
          borderWidth: 1.5,
          label: it.name
        });
        ctx.fillStyle = "#7DD3FC";
        ctx.font = '700 20px "Share Tech Mono", monospace';
        ctx.fillText(`COMPONENTE [0${idx + 1}]`, pad + imSz + 58, y + 42);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = `700 ${isStory ? 32 : 25}px "Share Tech Mono", monospace`;
        u.drawTruncatedText(ctx, it.name.toUpperCase(), pad + imSz + 58, y + 86, W - pad * 2 - imSz - 90);
        ctx.fillStyle = "#BAE6FD";
        ctx.font = '400 20px "Share Tech Mono", monospace';
        ctx.fillText(`MEDIDA: ${u.fmtNum(it.plays)} PLAYS · ${u.fmtNum(it.minutes)} MIN`, pad + imSz + 58, y + 124);
        y += step;
      });
    }

    // Carimbo técnico de engenharia no canto inferior direito
    const blkW = 460;
    const blkH = 110;
    ctx.strokeStyle = "#E0F2FE";
    ctx.lineWidth = 2;
    ctx.strokeRect(W - pad - blkW, H - pad - blkH, blkW, blkH);
    ctx.fillStyle = "#E0F2FE";
    ctx.font = '700 18px "Share Tech Mono", monospace';
    ctx.fillText(`AUTOR: ${d.handle.toUpperCase()}`, W - pad - blkW + 18, H - pad - 72);
    ctx.fillText(`MINUTOS: ${u.fmtNum(d.s.total_minutes)} | REF: ${d.shortPeriod}`, W - pad - blkW + 18, H - pad - 34);
  }

  global.SpotifyStudioThemesA = {
    normMode,
    drawFooterLine,
    wrapped_kinetic: renderWrappedKinetic,
    festival: renderFestival,
    zine: renderZine,
    y2k: renderY2K,
    glass_player: renderGlassPlayer,
    receipt: renderReceipt,
    mixtape: renderMixtape,
    cyberhud: renderCyberHud,
    vogueissue: renderMagazine,
    boarding: renderBoarding,
    bauhaus: renderBauhaus,
    blueprint: renderBlueprint
  };
})(window);
