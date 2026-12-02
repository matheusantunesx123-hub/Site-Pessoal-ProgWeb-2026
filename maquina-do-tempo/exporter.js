(function (global) {
  "use strict";

  const THEMES = {
    prensa: {
      id: "prensa",
      name: "Prensa Noturna",
      aesthetic: "editorial",
      bg: "#0D0F0E",
      bgGlow: "rgba(30, 215, 96, 0.14)",
      bgGlow2: "rgba(232, 155, 60, 0.10)",
      surface: "#151917",
      surface2: "#1D2320",
      ink: "#F4F1EA",
      muted: "#A6ADA8",
      accent: "#1ED760",
      accent2: "#E89B3C",
      accentInk: "#071A0E",
      border: "rgba(244, 241, 234, 0.14)"
    },
    vinil: {
      id: "vinil",
      name: "Vinil Quente",
      aesthetic: "vinyl",
      bg: "#160F0C",
      bgGlow: "rgba(231, 111, 81, 0.16)",
      bgGlow2: "rgba(244, 162, 97, 0.12)",
      surface: "#241712",
      surface2: "#301F18",
      ink: "#FAF3E8",
      muted: "#D4B9A6",
      accent: "#E76F51",
      accent2: "#F4A261",
      accentInk: "#1B0D08",
      border: "rgba(250, 243, 232, 0.16)"
    },
    mixtape: {
      id: "mixtape",
      name: "Mixtape K-7",
      aesthetic: "mixtape",
      bg: "#121316",
      bgGlow: "rgba(245, 158, 11, 0.14)",
      bgGlow2: "rgba(239, 68, 68, 0.10)",
      surface: "#1C1E24",
      surface2: "#262932",
      ink: "#F3F4F6",
      muted: "#9CA3AF",
      accent: "#F59E0B",
      accent2: "#EF4444",
      accentInk: "#111827",
      border: "rgba(243, 244, 246, 0.18)"
    },
    receipt: {
      id: "receipt",
      name: "Cupom Fiscal",
      aesthetic: "receipt",
      bg: "#F2EFE9",
      bgGlow: "rgba(0, 0, 0, 0.04)",
      bgGlow2: "rgba(0, 0, 0, 0.02)",
      surface: "#E7E3DC",
      surface2: "#DBD6CD",
      ink: "#18181B",
      muted: "#52525B",
      accent: "#18181B",
      accent2: "#27272A",
      accentInk: "#FAFAFA",
      border: "rgba(24, 24, 27, 0.20)"
    },
    festival: {
      id: "festival",
      name: "VIP Festival Pass",
      aesthetic: "festival",
      bg: "#0B0716",
      bgGlow: "rgba(168, 85, 247, 0.18)",
      bgGlow2: "rgba(236, 72, 153, 0.14)",
      surface: "#170F2C",
      surface2: "#221642",
      ink: "#FAF5FF",
      muted: "#C084FC",
      accent: "#E879F9",
      accent2: "#38BDF8",
      accentInk: "#1E0B36",
      border: "rgba(232, 121, 249, 0.25)"
    },
    cyber: {
      id: "cyber",
      name: "Cyber Terminal",
      aesthetic: "cyber",
      bg: "#040906",
      bgGlow: "rgba(0, 255, 136, 0.20)",
      bgGlow2: "rgba(0, 229, 255, 0.12)",
      surface: "#0A140F",
      surface2: "#0F2018",
      ink: "#ECFDF5",
      muted: "#6EE7B7",
      accent: "#00FF88",
      accent2: "#00E5FF",
      accentInk: "#022013",
      border: "rgba(0, 255, 136, 0.28)"
    },
    gazette: {
      id: "gazette",
      name: "Gazeta Editorial",
      aesthetic: "gazette",
      bg: "#F6F1E7",
      bgGlow: "rgba(30, 41, 59, 0.05)",
      bgGlow2: "rgba(180, 83, 9, 0.06)",
      surface: "#ECE5D8",
      surface2: "#E0D7C7",
      ink: "#1C1917",
      muted: "#57534E",
      accent: "#1C1917",
      accent2: "#854D0E",
      accentInk: "#FDFBF7",
      border: "rgba(28, 25, 23, 0.22)"
    },
    cartaz: {
      id: "cartaz",
      name: "Cartaz Editorial",
      aesthetic: "editorial",
      bg: "#F4EFE4",
      bgGlow: "rgba(21, 128, 61, 0.08)",
      bgGlow2: "rgba(180, 83, 9, 0.07)",
      surface: "#EAE2D0",
      surface2: "#DFD5BD",
      ink: "#141916",
      muted: "#545F58",
      accent: "#15803D",
      accent2: "#B45309",
      accentInk: "#FAF8F3",
      border: "rgba(20, 25, 22, 0.15)"
    },
    aurora: {
      id: "aurora",
      name: "Cyber Emerald",
      aesthetic: "cyber",
      bg: "#060D0A",
      bgGlow: "rgba(0, 255, 136, 0.16)",
      bgGlow2: "rgba(56, 189, 248, 0.12)",
      surface: "#0E1A14",
      surface2: "#14261D",
      ink: "#F0FDF4",
      muted: "#86EFAC",
      accent: "#00FF88",
      accent2: "#38BDF8",
      accentInk: "#021F10",
      border: "rgba(0, 255, 136, 0.22)"
    },
    solaris: {
      id: "solaris",
      name: "Solaris Gold",
      aesthetic: "editorial",
      bg: "#120E0A",
      bgGlow: "rgba(245, 158, 11, 0.16)",
      bgGlow2: "rgba(251, 191, 36, 0.10)",
      surface: "#1C1610",
      surface2: "#271F17",
      ink: "#FFFBEB",
      muted: "#D97706",
      accent: "#F59E0B",
      accent2: "#FBBF24",
      accentInk: "#1E1202",
      border: "rgba(245, 158, 11, 0.22)"
    },
    monochrome: {
      id: "monochrome",
      name: "Monocromo Luxo",
      aesthetic: "editorial",
      bg: "#09090B",
      bgGlow: "rgba(255, 255, 255, 0.10)",
      bgGlow2: "rgba(200, 200, 200, 0.08)",
      surface: "#18181B",
      surface2: "#27272A",
      ink: "#FAFAFA",
      muted: "#A1A1AA",
      accent: "#F4F4F5",
      accent2: "#D4D4D8",
      accentInk: "#09090B",
      border: "rgba(250, 250, 250, 0.20)"
    },
    midnight: {
      id: "midnight",
      name: "Midnight Blue",
      aesthetic: "editorial",
      bg: "#090D16",
      bgGlow: "rgba(56, 189, 248, 0.16)",
      bgGlow2: "rgba(96, 165, 250, 0.12)",
      surface: "#101726",
      surface2: "#182238",
      ink: "#F0F6FC",
      muted: "#93C5FD",
      accent: "#38BDF8",
      accent2: "#60A5FA",
      accentInk: "#041527",
      border: "rgba(56, 189, 248, 0.22)"
    },
    polaroid: {
      id: "polaroid",
      name: "Polaroid Instax",
      aesthetic: "polaroid",
      bg: "#F5F2EB",
      bgGlow: "rgba(217, 119, 6, 0.06)",
      bgGlow2: "rgba(180, 83, 9, 0.04)",
      surface: "#EBE6DB",
      surface2: "#DFD9CB",
      ink: "#1F1D1A",
      muted: "#6B645B",
      accent: "#C2410C",
      accent2: "#D97706",
      accentInk: "#FFFBF5",
      border: "rgba(31, 29, 26, 0.18)"
    },
    golddisc: {
      id: "golddisc",
      name: "Disco de Ouro",
      aesthetic: "golddisc",
      bg: "#0C0A06",
      bgGlow: "rgba(234, 179, 8, 0.22)",
      bgGlow2: "rgba(217, 119, 6, 0.14)",
      surface: "#17130B",
      surface2: "#241D10",
      ink: "#FEF9C3",
      muted: "#D4AF37",
      accent: "#FACC15",
      accent2: "#F59E0B",
      accentInk: "#1A1202",
      border: "rgba(212, 175, 55, 0.36)"
    },
    gameboy: {
      id: "gameboy",
      name: "Gameboy Retrô",
      aesthetic: "gameboy",
      bg: "#9BBC0F",
      bgGlow: "rgba(155, 188, 15, 0.18)",
      bgGlow2: "rgba(139, 172, 15, 0.14)",
      surface: "#8BAC0F",
      surface2: "#7D9E0D",
      ink: "#0F380F",
      muted: "#306230",
      accent: "#0F380F",
      accent2: "#306230",
      accentInk: "#9BBC0F",
      border: "rgba(15, 56, 15, 0.42)"
    },
    cinema: {
      id: "cinema",
      name: "Ingresso Cinema",
      aesthetic: "cinema",
      bg: "#180A0E",
      bgGlow: "rgba(225, 29, 72, 0.18)",
      bgGlow2: "rgba(245, 158, 11, 0.14)",
      surface: "#261117",
      surface2: "#341820",
      ink: "#FDF2E9",
      muted: "#E2B59F",
      accent: "#F59E0B",
      accent2: "#FB7185",
      accentInk: "#1B090D",
      border: "rgba(245, 158, 11, 0.32)"
    }
  };

  const imageCache = new Map();

  function formatNumber(n) {
    return Number(n || 0).toLocaleString("pt-BR");
  }

  function loadImageSafe(url) {
    if (!url) return Promise.resolve(null);
    if (imageCache.has(url)) {
      return imageCache.get(url);
    }
    const promise = new Promise((resolve) => {
      const img = new Image();
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          resolve(null);
        }
      }, 6500);
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(img);
        }
      };
      img.onerror = () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(null);
        }
      };
      img.src = url;
    });
    imageCache.set(url, promise);
    return promise;
  }

  async function ensureFontsReady() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function fillRoundRect(ctx, x, y, w, h, r, fillStyle, strokeStyle) {
    roundRectPath(ctx, x, y, w, h, r);
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  function drawCoverOrMonogram(ctx, img, x, y, w, h, radius, label, theme, isCircle) {
    ctx.save();
    if (isCircle) {
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
      ctx.closePath();
    } else {
      roundRectPath(ctx, x, y, w, h, radius);
    }
    ctx.clip();

    if (img && img.width > 0 && img.height > 0) {
      const scale = Math.max(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = theme.surface2;
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) * 0.34, 0, Math.PI * 2);
      ctx.stroke();

      const initials = (label || "S")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0] || "")
        .join("")
        .toUpperCase();
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${Math.max(18, Math.round(Math.min(w, h) * 0.32))}px "Fraunces", Georgia, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(initials || "S", x + w / 2, y + h / 2);
    }
    ctx.restore();

    ctx.save();
    if (isCircle) {
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
      ctx.closePath();
    } else {
      roundRectPath(ctx, x, y, w, h, radius);
    }
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  function truncateText(ctx, text, maxWidth) {
    const raw = String(text || "");
    if (ctx.measureText(raw).width <= maxWidth) return raw;
    let out = raw;
    while (out.length > 1 && ctx.measureText(out + "…").width > maxWidth) {
      out = out.slice(0, -1);
    }
    return out + "…";
  }

  function drawTruncatedText(ctx, text, x, y, maxWidth, align) {
    ctx.save();
    ctx.textAlign = align || "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(truncateText(ctx, text, maxWidth), x, y);
    ctx.restore();
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || "").split(/\s+/);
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
    if (lines.length === maxLines && words.length > 0) {
      lines[maxLines - 1] = truncateText(ctx, lines[maxLines - 1], maxWidth);
    }
    lines.forEach((line, idx) => {
      ctx.fillText(line, x, y + idx * lineHeight);
    });
    return lines.length * lineHeight;
  }

  function drawPill(ctx, text, x, y, bgColor, textColor, borderColor, fontSpec) {
    ctx.save();
    ctx.font = fontSpec || '600 20px "JetBrains Mono", monospace';
    const textW = ctx.measureText(text).width;
    const h = 40;
    const w = textW + 32;
    fillRoundRect(ctx, x, y, w, h, 999, bgColor, borderColor);
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + w / 2, y + h / 2 + 1);
    ctx.restore();
    return w;
  }

  // ==========================================================
  // ELEMENTOS GRÁFICOS DECORATIVOS POR ESTÉTICA
  // ==========================================================

  function drawBarcode(ctx, x, y, w, h, color, subText) {
    ctx.save();
    ctx.fillStyle = color;
    let cx = x;
    const barWidths = [2, 4, 1.5, 3, 5, 2, 1.5, 4, 2.5, 3.5, 2, 4.5, 1.5, 3, 2, 5, 2.5, 1.5, 4, 3, 2, 4, 1.5, 3, 5];
    let idx = 0;
    while (cx < x + w - 10) {
      const bw = barWidths[idx % barWidths.length];
      ctx.fillRect(cx, y, bw, h);
      cx += bw + ((idx % 3 === 0) ? 3 : 2);
      idx++;
    }
    if (subText) {
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(subText, x + w / 2, y + h + 4);
    }
    ctx.restore();
  }

  function drawZigZagEdges(ctx, W, H, toothSize = 14) {
    ctx.save();
    ctx.fillStyle = "#0A0A0A";
    // Top teeth
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x <= W; x += toothSize * 2) {
      ctx.lineTo(x + toothSize, toothSize);
      ctx.lineTo(x + toothSize * 2, 0);
    }
    ctx.lineTo(W, 0);
    ctx.lineTo(0, 0);
    ctx.fill();

    // Bottom teeth
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += toothSize * 2) {
      ctx.lineTo(x + toothSize, H - toothSize);
      ctx.lineTo(x + toothSize * 2, H);
    }
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.fill();
    ctx.restore();
  }

  function drawCassetteDecorations(ctx, W, H, theme, isStory) {
    ctx.save();
    const midY = isStory ? 340 : 250;
    const reelR = 38;
    const reelX1 = W * 0.36;
    const reelX2 = W * 0.64;

    const winW = W * 0.48;
    const winH = 92;
    fillRoundRect(ctx, (W - winW) / 2, midY - winH / 2, winW, winH, 16, "rgba(0, 0, 0, 0.45)", theme.border);

    ctx.fillStyle = "#3E2723";
    ctx.fillRect(reelX1, midY - 14, reelX2 - reelX1, 28);

    [reelX1, reelX2].forEach((rx) => {
      ctx.beginPath();
      ctx.arc(rx, midY, reelR, 0, Math.PI * 2);
      ctx.fillStyle = theme.surface2;
      ctx.fill();
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.arc(rx + Math.cos(ang) * (reelR - 8), midY + Math.sin(ang) * (reelR - 8), 4, 0, Math.PI * 2);
        ctx.fillStyle = theme.ink;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(rx, midY, 12, 0, Math.PI * 2);
      ctx.fillStyle = theme.bg;
      ctx.fill();
      ctx.stroke();
    });

    fillRoundRect(ctx, W / 2 - 32, midY - winH / 2 + 10, 64, 22, 4, "#000000", theme.border);
    ctx.fillStyle = "#F59E0B";
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("0 4 2", W / 2, midY - winH / 2 + 21);

    const screwOffsets = [
      [48, 48],
      [W - 48, 48],
      [48, H - 48],
      [W - 48, H - 48]
    ];
    screwOffsets.forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#2D3748";
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.strokeStyle = "#A0AEC0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx - 4, sy);
      ctx.lineTo(sx + 4, sy);
      ctx.moveTo(sx, sy - 4);
      ctx.lineTo(sx, sy + 4);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawCyberDecorations(ctx, W, H, theme) {
    ctx.save();
    ctx.fillStyle = "rgba(0, 255, 136, 0.035)";
    for (let y = 0; y < H; y += 5) {
      ctx.fillRect(0, y, W, 1.5);
    }

    const corners = [
      [36, 36, 1, 1],
      [W - 36, 36, -1, 1],
      [36, H - 36, 1, -1],
      [W - 36, H - 36, -1, -1]
    ];
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2.5;
    corners.forEach(([cx, cy, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * 28);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * 28, cy);
      ctx.stroke();
    });

    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.muted;
    ctx.textAlign = "left";
    ctx.fillText("[SYS_AUDIO: STEREO_HI-RES]", 68, 62);
    ctx.textAlign = "right";
    ctx.fillText("[BITRATE: 320 KBPS · FLAC]", W - 68, 62);
    ctx.restore();
  }

  function drawFestivalDecorations(ctx, W, H, theme) {
    ctx.save();
    const holoGrad = ctx.createLinearGradient(0, 0, W, 0);
    holoGrad.addColorStop(0, "rgba(232, 121, 249, 0.45)");
    holoGrad.addColorStop(0.25, "rgba(56, 189, 248, 0.45)");
    holoGrad.addColorStop(0.5, "rgba(250, 204, 21, 0.45)");
    holoGrad.addColorStop(0.75, "rgba(74, 222, 128, 0.45)");
    holoGrad.addColorStop(1, "rgba(232, 121, 249, 0.45)");
    ctx.fillStyle = holoGrad;
    ctx.fillRect(30, 30, W - 60, 10);

    const notchY = H * 0.17;
    const notchR = 26;
    ctx.fillStyle = "#0A0A0A";
    ctx.beginPath();
    ctx.arc(30, notchY, notchR, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(W - 30, notchY, notchR, Math.PI / 2, -Math.PI / 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(232, 121, 249, 0.4)";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(30 + notchR, notchY);
    ctx.lineTo(W - 30 - notchR, notchY);
    ctx.stroke();
    ctx.setLineDash([]);

    fillRoundRect(ctx, W - 190, 48, 120, 28, 6, "rgba(232, 121, 249, 0.2)", theme.border);
    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.accent;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("VIP ACCESS", W - 130, 62);
    ctx.restore();
  }

  function drawGazetteDecorations(ctx, W, H, theme) {
    ctx.save();
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);
    ctx.lineWidth = 1;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    ctx.font = '18px "Georgia", serif';
    ctx.fillStyle = theme.muted;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦", 44, 44);
    ctx.fillText("✦", W - 44, 44);
    ctx.fillText("✦", 44, H - 44);
    ctx.fillText("✦", W - 44, H - 44);
    ctx.restore();
  }

  function drawPolaroidDecorations(ctx, W, H, theme) {
    ctx.save();
    // Moldura externa de papel fotográfico instantâneo
    ctx.fillStyle = "#FDFBF7";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(31, 29, 26, 0.12)";
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 22, W - 44, H - 44);

    // Área interna da foto (com borda inferior maior estilo Polaroid)
    const frameX = 44;
    const frameY = 48;
    const frameW = W - 88;
    const frameH = H - (H > 1600 ? 180 : 126);
    fillRoundRect(ctx, frameX, frameY, frameW, frameH, 8, theme.bg, "rgba(31, 29, 26, 0.16)");

    // Fita adesiva washi translúcida inclinada no topo central
    ctx.save();
    ctx.translate(W / 2, 36);
    ctx.rotate(-0.045);
    ctx.fillStyle = "rgba(217, 119, 6, 0.24)";
    ctx.fillRect(-95, -18, 190, 36);
    ctx.strokeStyle = "rgba(180, 83, 9, 0.25)";
    ctx.lineWidth = 1;
    ctx.strokeRect(-95, -18, 190, 36);
    ctx.restore();

    // Carimbo digital 35mm quartz âmbar no canto superior direito
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillStyle = "rgba(234, 88, 12, 0.85)";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    const nowY = String(new Date().getFullYear()).slice(-2);
    ctx.fillText(`'${nowY} 35MM FILM · ISO 400`, W - 66, 30);
    ctx.restore();
  }

  function drawGoldDiscDecorations(ctx, W, H, theme) {
    ctx.save();
    // Vinil dourado metálico gigante no canto superior direito
    const cx = W - 90;
    const cy = 110;
    const outerR = 230;
    const discGrad = ctx.createRadialGradient(cx - 40, cy - 40, 20, cx, cy, outerR);
    discGrad.addColorStop(0, "rgba(254, 240, 138, 0.22)");
    discGrad.addColorStop(0.45, "rgba(212, 175, 55, 0.14)");
    discGrad.addColorStop(0.8, "rgba(161, 98, 7, 0.10)");
    discGrad.addColorStop(1, "rgba(212, 175, 55, 0.02)");
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.fillStyle = discGrad;
    ctx.fill();

    // Ranhuras concêntricas do disco de ouro
    ctx.strokeStyle = "rgba(250, 204, 21, 0.14)";
    ctx.lineWidth = 1;
    for (let r = 68; r < outerR; r += 9) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Miolo do disco
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(212, 175, 55, 0.26)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fillStyle = theme.bg;
    ctx.fill();

    // Moldura dupla de certificado em latão dourado
    ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
    ctx.lineWidth = 3;
    roundRectPath(ctx, 26, 26, W - 52, H - 52, 16);
    ctx.stroke();
    ctx.strokeStyle = "rgba(254, 240, 138, 0.22)";
    ctx.lineWidth = 1;
    roundRectPath(ctx, 36, 36, W - 72, H - 72, 10);
    ctx.stroke();

    // Selo superior esquerdo
    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.muted;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("★ CERTIFICADO OFICIAL · DISCO DE OURO", 66, 52);
    ctx.restore();
  }

  function drawGameboyDecorations(ctx, W, H, theme) {
    ctx.save();
    // Moldura externa cinza chumbo estilo tela Gameboy DMG
    ctx.strokeStyle = "#306230";
    ctx.lineWidth = 18;
    ctx.strokeRect(14, 14, W - 28, H - 28);
    ctx.strokeStyle = "#0F380F";
    ctx.lineWidth = 4;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    // Grade sutil de pixels LCD 8-bit
    ctx.fillStyle = "rgba(15, 56, 15, 0.045)";
    for (let y = 32; y < H - 32; y += 6) {
      ctx.fillRect(30, y, W - 60, 1);
    }
    for (let x = 32; x < W - 32; x += 6) {
      ctx.fillRect(x, 30, 1, H - 60);
    }

    // LED vermelho "BATTERY" clássico no canto superior esquerdo
    ctx.beginPath();
    ctx.arc(54, 48, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#DC2626";
    ctx.fill();
    ctx.strokeStyle = "#0F380F";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = "#0F380F";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("BATTERY · DOT MATRIX WITH STEREO SOUND", 68, 48);

    ctx.textAlign = "right";
    ctx.fillText("8-BIT CART", W - 46, 48);
    ctx.restore();
  }

  function drawCinemaDecorations(ctx, W, H, theme) {
    ctx.save();
    // Borda externa dourada de ingresso vintage
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 3;
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 18);
    ctx.stroke();
    ctx.strokeStyle = "rgba(245, 158, 11, 0.16)";
    ctx.lineWidth = 1;
    roundRectPath(ctx, 38, 38, W - 76, H - 76, 12);
    ctx.stroke();

    // Recortes semicirculares laterais (canhoto de ingresso)
    const cutY = H - (H > 1600 ? 218 : 148);
    const cutR = 26;
    ctx.fillStyle = "#080405";
    ctx.beginPath();
    ctx.arc(28, cutY, cutR, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(W - 28, cutY, cutR, Math.PI / 2, -Math.PI / 2);
    ctx.fill();

    // Linha perfurada de destaque do canhoto
    ctx.strokeStyle = "rgba(245, 158, 11, 0.42)";
    ctx.lineWidth = 2;
    ctx.setLineDash([9, 8]);
    ctx.beginPath();
    ctx.moveTo(28 + cutR + 8, cutY);
    ctx.lineTo(W - 28 - cutR - 8, cutY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Metadados de estreia no topo
    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.accent;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("★ ADMIT ONE · SESSÃO ESPECIAL IMAX", 66, 52);
    ctx.textAlign = "right";
    ctx.fillStyle = theme.muted;
    ctx.fillText("SALA 01 · FILA A · ASSENTO 07", W - 66, 52);
    ctx.restore();
  }

  function drawBackground(ctx, W, H, theme) {
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);

    const g1 = ctx.createRadialGradient(W * 0.85, H * 0.12, 20, W * 0.85, H * 0.12, W * 0.8);
    g1.addColorStop(0, theme.bgGlow);
    g1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W * 0.15, H * 0.82, 20, W * 0.15, H * 0.82, W * 0.75);
    g2.addColorStop(0, theme.bgGlow2);
    g2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Ornamentos específicos de cada estética visual
    if (theme.aesthetic === "mixtape") {
      drawCassetteDecorations(ctx, W, H, theme, H > 1600);
    } else if (theme.aesthetic === "cyber") {
      drawCyberDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "festival") {
      drawFestivalDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "gazette") {
      drawGazetteDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "receipt") {
      drawZigZagEdges(ctx, W, H, 14);
    } else if (theme.aesthetic === "polaroid") {
      drawPolaroidDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "golddisc") {
      drawGoldDiscDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "gameboy") {
      drawGameboyDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "cinema") {
      drawCinemaDecorations(ctx, W, H, theme);
    } else {
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.5;
      roundRectPath(ctx, 30, 30, W - 60, H - 60, 22);
      ctx.stroke();
    }
  }

  function drawHeaderAndFooter(ctx, W, H, report, options, theme, badgeRightText) {
    const isStory = H > 1600;
    const padX = 68;
    const topY = isStory ? 112 : 68;
    const bottomY = H - (isStory ? 154 : 98);

    ctx.fillStyle = theme.muted;
    ctx.font = '600 19px "JetBrains Mono", monospace';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("MÁQUINA DO TEMPO · SPOTIFY", padX, topY + 18);

    const rightLabel = badgeRightText || report.edition_tag || `EDIÇÃO ${String(report.month_number).padStart(2, "0")}/${report.year}`;
    ctx.font = '600 19px "JetBrains Mono", monospace';
    const rw = ctx.measureText(rightLabel).width + 28;
    fillRoundRect(ctx, W - padX - rw, topY, rw, 36, 999, theme.surface, theme.border);
    ctx.fillStyle = theme.accent;
    ctx.textAlign = "center";
    ctx.fillText(rightLabel, W - padX - rw / 2, topY + 19);

    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padX, topY + 52);
    ctx.lineTo(W - padX, topY + 52);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padX, bottomY - 34);
    ctx.lineTo(W - padX, bottomY - 34);
    ctx.stroke();

    const defaultHandle = (report.profile && report.profile.handle) || "@spotify";
    const handle = (options.handle || defaultHandle).trim() || defaultHandle;
    ctx.fillStyle = theme.ink;
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(handle, padX, bottomY - 4);

    const srcTag = report.isDemo
      ? "MODO DEMONSTRAÇÃO"
      : `${(report.summary.personality_tag || "SPOTIFY").toUpperCase()}`;
    ctx.fillStyle = theme.muted;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.textAlign = "right";
    ctx.fillText(srcTag, W - padX, bottomY - 4);

    // ==========================================================
    // ASSINATURA OFICIAL DO CRIADOR (Matheus Antunes · @Antuness.matheus)
    // Adaptada por Estética Visual
    // ==========================================================
    if (theme.aesthetic === "receipt") {
      const bcW = isStory ? 340 : 280;
      const bcH = isStory ? 38 : 30;
      const bcX = (W - bcW) / 2;
      const bcY = bottomY + (isStory ? 18 : 12);
      drawBarcode(ctx, bcX, bcY, bcW, bcH, theme.ink, "@Antuness.matheus");
      ctx.font = isStory ? '700 13px "JetBrains Mono", monospace' : '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.muted;
      ctx.textAlign = "center";
      ctx.fillText("✦ EMISSÃO: CRIADO POR MATHEUS ANTUNES", W / 2, bcY + bcH + (isStory ? 24 : 18));
    } else if (theme.aesthetic === "mixtape") {
      const badgeW = isStory ? 540 : 480;
      const badgeH = isStory ? 56 : 46;
      const badgeY = bottomY + (isStory ? 24 : 16);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 6, "#000000", theme.accent);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 15px "JetBrains Mono", monospace' : '700 13px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.accent;
      ctx.fillText("✦ GRAVADO POR MATHEUS ANTUNES · @Antuness.matheus", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "cyber") {
      const badgeW = isStory ? 540 : 480;
      const badgeH = isStory ? 56 : 46;
      const badgeY = bottomY + (isStory ? 24 : 16);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 4, "rgba(0, 20, 10, 0.9)", theme.accent);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.accent;
      ctx.fillText("[DEV_SYS: MATHEUS ANTUNES // IG: @Antuness.matheus]", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "festival") {
      const badgeW = isStory ? 560 : 490;
      const badgeH = isStory ? 56 : 46;
      const badgeY = bottomY + (isStory ? 24 : 16);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 10, theme.surface, theme.accent);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 13px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.accent;
      ctx.fillText("✦ ALL ACCESS VIP · CURADORIA: MATHEUS ANTUNES (@Antuness.matheus)", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "gazette") {
      const badgeW = isStory ? 540 : 480;
      const badgeH = isStory ? 56 : 46;
      const badgeY = bottomY + (isStory ? 24 : 16);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 0, theme.surface, theme.border);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "Georgia", serif' : '700 12px "Georgia", serif';
      ctx.fillStyle = theme.ink;
      ctx.fillText("✦ CRÔNICA EDITADA POR MATHEUS ANTUNES · @Antuness.matheus ✦", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "polaroid") {
      const badgeY = bottomY + (isStory ? 44 : 28);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? 'italic 700 20px "Georgia", serif' : 'italic 700 17px "Georgia", serif';
      ctx.fillStyle = theme.ink;
      ctx.fillText("Criado por Matheus Antunes · @Antuness.matheus", W / 2, badgeY);
    } else if (theme.aesthetic === "golddisc") {
      const badgeW = isStory ? 560 : 500;
      const badgeH = isStory ? 56 : 46;
      const badgeY = bottomY + (isStory ? 24 : 16);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 6, "#241D10", "#D4AF37");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = "#FACC15";
      ctx.fillText("★ CERTIFICADO POR MATHEUS ANTUNES · @Antuness.matheus ★", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "gameboy") {
      const badgeW = isStory ? 560 : 500;
      const badgeH = isStory ? 52 : 44;
      const badgeY = bottomY + (isStory ? 24 : 16);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 2, "#0F380F", "#0F380F");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = "#9BBC0F";
      ctx.fillText("PLAYER 1: MATHEUS ANTUNES · @Antuness.matheus", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "cinema") {
      const badgeW = isStory ? 560 : 500;
      const badgeH = isStory ? 54 : 44;
      const badgeY = bottomY + (isStory ? 24 : 16);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 8, "#261117", "#F59E0B");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = "#F59E0B";
      ctx.fillText("🎬 DIREÇÃO: MATHEUS ANTUNES · IG @Antuness.matheus", W / 2, badgeY + badgeH / 2);
    } else {
      const badgeW = isStory ? 520 : 470;
      const badgeH = isStory ? 60 : 48;
      const badgeY = bottomY + (isStory ? 24 : 16);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 12, theme.surface, theme.border);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '600 14px "JetBrains Mono", monospace' : '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.muted;
      ctx.fillText("✦ CRIADO POR MATHEUS ANTUNES", W / 2, badgeY + (isStory ? 18 : 15));
      ctx.font = isStory ? '700 18px "Plus Jakarta Sans", sans-serif' : '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = theme.accent;
      ctx.fillText("Instagram: @Antuness.matheus", W / 2, badgeY + (isStory ? 41 : 33));
    }

    return {
      padX,
      innerW: W - padX * 2,
      contentTop: topY + 78,
      contentBottom: bottomY - 56,
      isStory
    };
  }

  function formatDeltaPill(delta) {
    if (!delta || delta === "same") return "NO TOP";
    if (delta === "new") return "NOVO";
    if (String(delta).startsWith("+")) return `▲ ${delta.slice(1)}`;
    return `▼ ${String(delta).replace("-", "")}`;
  }

  function collectUrlsForSlide(report, mode) {
    const urls = [];
    const pushUrl = (u) => {
      if (u && !urls.includes(u)) urls.push(u);
    };
    const artists = report.top_artists || [];
    const tracks = report.top_tracks || [];

    if (mode === "poster" || mode === "capa") {
      artists.slice(0, 5).forEach((a) => pushUrl(a.image));
      tracks.slice(0, 5).forEach((t) => pushUrl(t.album && t.album.image));
    } else if (mode === "artistas") {
      artists.slice(0, 5).forEach((a) => pushUrl(a.image));
      (report.new_discoveries || []).slice(0, 4).forEach((d) => pushUrl(d.image));
    } else if (mode === "musicas") {
      tracks.slice(0, 5).forEach((t) => pushUrl(t.album && t.album.image));
      if (report.obsession) pushUrl(report.obsession.album_image);
    } else if (mode === "resumo") {
      (report.top_albums || []).slice(0, 4).forEach((al) => pushUrl(al.image));
      (report.new_discoveries || []).slice(0, 4).forEach((d) => pushUrl(d.image));
    }
    return urls;
  }

  async function preloadImages(urls) {
    const pairs = await Promise.all(urls.map(async (u) => [u, await loadImageSafe(u)]));
    return new Map(pairs);
  }

  function getKpisForReport(report, options) {
    const s = report.summary;
    const showMetrics = options.showMetrics !== false;
    if (report.hasExactCounts && showMetrics) {
      return [
        { label: "MINUTOS", val: formatNumber(s.total_minutes) },
        { label: "PLAYS REAIS", val: formatNumber(s.total_plays) },
        { label: "ARTISTAS", val: formatNumber(s.unique_artists) },
        { label: "HORA PICO", val: s.peak_hour ? s.peak_hour.label : "—" }
      ];
    }
    if (report.hasExactCounts && !showMetrics) {
      return [
        { label: "DIAS ATIVOS", val: `${s.active_days || 0}d` },
        { label: "FAIXAS ÚNICAS", val: formatNumber(s.unique_tracks) },
        { label: "ARTISTAS", val: formatNumber(s.unique_artists) },
        { label: "HORA PICO", val: s.peak_hour ? s.peak_hour.label : "—" }
      ];
    }
    return [
      { label: "TOP GÊNERO", val: (s.top_genre_label || "Mix").slice(0, 14) },
      { label: "ARTISTAS TOP", val: formatNumber(s.unique_artists) },
      { label: "DESCOBERTAS", val: formatNumber(s.discoveries_count ?? (report.new_discoveries || []).length) },
      { label: "HORA PICO", val: s.peak_hour ? s.peak_hour.label : "—" }
    ];
  }

  function drawPosterSlide(ctx, W, H, report, options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory } = box;
    const showMetrics = options.showMetrics !== false;
    const artists = report.top_artists || [];
    const tracks = report.top_tracks || [];
    let y = contentTop;

    ctx.fillStyle = theme.ink;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = `700 ${isStory ? 76 : 60}px "Fraunces", Georgia, serif`;
    drawTruncatedText(ctx, report.label, padX, y + (isStory ? 60 : 48), innerW, "left");
    y += isStory ? 84 : 68;

    drawPill(
      ctx,
      (report.summary.personality_tag || "MÁQUINA DO TEMPO").toUpperCase(),
      padX,
      y,
      theme.surface2,
      theme.accent2,
      theme.border,
      '600 18px "JetBrains Mono", monospace'
    );
    y += isStory ? 64 : 56;

    const kpis = getKpisForReport(report, options);
    const kpiGap = 14;
    const kpiW = (innerW - kpiGap * 3) / 4;
    const kpiH = isStory ? 116 : 94;
    kpis.forEach((k, i) => {
      const kx = padX + i * (kpiW + kpiGap);
      fillRoundRect(ctx, kx, y, kpiW, kpiH, 16, theme.surface, theme.border);
      ctx.fillStyle = theme.muted;
      ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.textAlign = "left";
      ctx.fillText(k.label, kx + 16, y + 32);
      ctx.fillStyle = i === 0 ? theme.accent : theme.ink;
      const valFontSize = k.val.length > 8 ? (isStory ? 26 : 22) : (isStory ? 38 : 31);
      ctx.font = `700 ${valFontSize}px "Fraunces", Georgia, serif`;
      drawTruncatedText(ctx, k.val, kx + 16, y + (isStory ? 84 : 70), kpiW - 32, "left");
    });
    y += kpiH + (isStory ? 26 : 18);

    // Spotlight #1 Artist + #1 Track
    const spotGap = 18;
    const spotW = (innerW - spotGap) / 2;
    const spotH = isStory ? 210 : 172;
    const imgSize = isStory ? 162 : 132;
    const topArt1 = artists[0] || {};
    const topTrk1 = tracks[0] || {};

    [
      {
        kicker: "ARTISTA Nº 1",
        title: topArt1.name || "—",
        sub: report.hasExactCounts && showMetrics
          ? `${topArt1.plays || 0} plays · ${topArt1.minutes || 0} min`
          : ((topArt1.genres && topArt1.genres.slice(0, 2).join(" · ")) || topArt1.top_track_name || "Favorito do período"),
        imgUrl: topArt1.image,
        circle: true
      },
      {
        kicker: "MÚSICA Nº 1",
        title: topTrk1.name || "—",
        sub: report.hasExactCounts && showMetrics
          ? `${topTrk1.artist_names || "—"} · ${topTrk1.plays || 0}x`
          : (topTrk1.artist_names || "—"),
        imgUrl: topTrk1.album && topTrk1.album.image,
        circle: false
      }
    ].forEach((sp, idx) => {
      const sx = padX + idx * (spotW + spotGap);
      fillRoundRect(ctx, sx, y, spotW, spotH, 18, theme.surface, theme.border);
      drawCoverOrMonogram(ctx, imgs.get(sp.imgUrl), sx + 20, y + (spotH - imgSize) / 2, imgSize, imgSize, 14, sp.title, theme, sp.circle);
      const tx = sx + 20 + imgSize + 18;
      const tw = spotW - (20 + imgSize + 36);
      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent;
      ctx.font = '600 16px "JetBrains Mono", monospace';
      ctx.fillText(sp.kicker, tx, y + (isStory ? 54 : 44));
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 30 : 25}px "Fraunces", Georgia, serif`;
      drawTruncatedText(ctx, sp.title, tx, y + (isStory ? 102 : 84), tw, "left");
      ctx.fillStyle = theme.muted;
      ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
      drawTruncatedText(ctx, sp.sub, tx, y + (isStory ? 140 : 118), tw, "left");
    });

    y += spotH + (isStory ? 28 : 20);

    const rhythmReserve = isStory ? 136 : 0;
    const colsH = contentBottom - y - rhythmReserve;
    const colGap = 18;
    const colW = (innerW - colGap) / 2;

    const cols = [
      {
        title: "TOP 5 ARTISTAS",
        items: artists.slice(0, 5).map((a, idx) => ({
          rank: idx + 1,
          name: a.name,
          sub: report.hasExactCounts && showMetrics
            ? `${a.plays} plays`
            : ((a.genres && a.genres[0]) || formatDeltaPill(a.rank_delta)),
          imgUrl: a.image,
          circle: true
        }))
      },
      {
        title: "TOP 5 MÚSICAS",
        items: tracks.slice(0, 5).map((t, idx) => ({
          rank: idx + 1,
          name: t.name,
          sub: report.hasExactCounts && showMetrics
            ? `${t.plays} plays · ${t.artist_names}`
            : t.artist_names,
          imgUrl: t.album && t.album.image,
          circle: false
        }))
      }
    ];

    cols.forEach((col, cIdx) => {
      const cx = padX + cIdx * (colW + colGap);
      fillRoundRect(ctx, cx, y, colW, colsH, 18, theme.surface, theme.border);
      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent2;
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.fillText(col.title, cx + 24, y + 38);

      const listTop = y + 58;
      const rowH = Math.floor((colsH - 72) / 5);
      const thumb = Math.min(54, Math.max(38, rowH - 18));

      col.items.forEach((item, rIdx) => {
        const ry = listTop + rIdx * rowH;
        const midY = ry + rowH / 2;

        ctx.textAlign = "left";
        ctx.fillStyle = rIdx === 0 ? theme.accent : theme.muted;
        ctx.font = '700 22px "JetBrains Mono", monospace';
        ctx.textBaseline = "middle";
        ctx.fillText(`${item.rank}`, cx + 24, midY);

        drawCoverOrMonogram(ctx, imgs.get(item.imgUrl), cx + 58, midY - thumb / 2, thumb, thumb, 10, item.name, theme, item.circle);

        const textX = cx + 58 + thumb + 14;
        const textMaxW = colW - (58 + thumb + 34);
        ctx.fillStyle = theme.ink;
        ctx.font = `600 ${isStory ? 22 : 19}px "Plus Jakarta Sans", sans-serif`;
        ctx.textBaseline = "alphabetic";
        drawTruncatedText(ctx, item.name, textX, midY - 4, textMaxW, "left");

        ctx.fillStyle = theme.muted;
        ctx.font = `500 ${isStory ? 17 : 15}px "Plus Jakarta Sans", sans-serif`;
        drawTruncatedText(ctx, item.sub, textX, midY + 20, textMaxW, "left");
      });
    });

    if (isStory) {
      const ry = contentBottom - 110;
      fillRoundRect(ctx, padX, ry, innerW, 102, 18, theme.surface2, theme.border);
      const peak = report.summary.peak_hour || { label: "—" };
      const dom = report.summary.periods[report.summary.dominant_period] || { label: "Noite", pct: 0 };

      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent2;
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillText("ASSINATURA SONORA", padX + 26, ry + 36);

      ctx.fillStyle = theme.ink;
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      let line = `${dom.label} (${dom.pct}%) · Pico às ${peak.label}`;
      if (report.hasExactCounts && report.summary.peak_day) {
        const pd = report.summary.peak_day;
        line += ` · Dia recorde ${pd.day}/${String(report.month_number).padStart(2, "0")} (${pd.plays}x)`;
      } else if (report.summary.top_genre_label) {
        line += ` · Gênero nº 1: ${report.summary.top_genre_label}`;
      }
      drawTruncatedText(ctx, line, padX + 26, ry + 76, innerW - 52, "left");
    }
  }

  function drawCapaSlide(ctx, W, H, report, options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory } = box;
    const artists = report.top_artists || [];
    const tracks = report.top_tracks || [];
    let y = contentTop;

    const mosaicSize = isStory ? 660 : 460;
    const mosaicX = (W - mosaicSize) / 2;
    const cellGap = 16;
    const cellSize = (mosaicSize - cellGap) / 2;

    const mosaicCovers = [
      tracks[0] && tracks[0].album && tracks[0].album.image,
      artists[0] && artists[0].image,
      tracks[1] && tracks[1].album && tracks[1].album.image,
      artists[1] && artists[1].image
    ];
    const mosaicLabels = [
      tracks[0] && tracks[0].name,
      artists[0] && artists[0].name,
      tracks[1] && tracks[1].name,
      artists[1] && artists[1].name
    ];

    mosaicCovers.forEach((url, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      drawCoverOrMonogram(ctx, imgs.get(url), mosaicX + col * (cellSize + cellGap), y + row * (cellSize + cellGap), cellSize, cellSize, 22, mosaicLabels[idx], theme, false);
    });

    y += mosaicSize + (isStory ? 56 : 36);

    ctx.textAlign = "center";
    ctx.fillStyle = theme.accent;
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText((report.summary.personality_tag || "CÁPSULA").toUpperCase(), W / 2, y);
    y += isStory ? 88 : 68;

    ctx.fillStyle = theme.ink;
    ctx.font = `700 ${isStory ? 86 : 68}px "Fraunces", Georgia, serif`;
    drawTruncatedText(ctx, report.label, W / 2, y, innerW, "center");
    y += isStory ? 54 : 42;

    ctx.fillStyle = theme.muted;
    ctx.font = `500 ${isStory ? 25 : 21}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = "center";
    const subH = drawWrappedText(ctx, report.summary.personality_subtitle, W / 2, y, innerW - 60, isStory ? 35 : 29, 2);
    y += subH + (isStory ? 44 : 26);

    const cardH = Math.min(170, contentBottom - y);
    const gap = 16;
    const cw = (innerW - gap * 2) / 3;
    const showMetrics = options.showMetrics !== false;

    const stats = report.hasExactCounts && showMetrics
      ? [
          { k: "MINUTOS", v: formatNumber(report.summary.total_minutes) },
          { k: "REPRODUÇÕES", v: formatNumber(report.summary.total_plays) },
          { k: "ARTISTAS", v: formatNumber(report.summary.unique_artists) }
        ]
      : [
          { k: "ARTISTA Nº 1", v: artists[0] ? artists[0].name : "—" },
          { k: "GÊNERO Nº 1", v: report.summary.top_genre_label || "Mix" },
          { k: "HORA PICO", v: report.summary.peak_hour ? report.summary.peak_hour.label : "—" }
        ];

    stats.forEach((s, i) => {
      const sx = padX + i * (cw + gap);
      fillRoundRect(ctx, sx, y, cw, cardH, 18, theme.surface, theme.border);
      ctx.textAlign = "center";
      ctx.fillStyle = theme.muted;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText(s.k, sx + cw / 2, y + cardH * 0.34);
      ctx.fillStyle = i === 0 ? theme.accent : theme.ink;
      const fSize = String(s.v).length > 9 ? (isStory ? 30 : 25) : (isStory ? 48 : 40);
      ctx.font = `700 ${fSize}px "Fraunces", Georgia, serif`;
      drawTruncatedText(ctx, s.v, sx + cw / 2, y + cardH * 0.72, cw - 24, "center");
    });
  }

  function drawMusicasSlide(ctx, W, H, report, options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory } = box;
    const showMetrics = options.showMetrics !== false;
    const tracks = (report.top_tracks || []).slice(0, 5);
    let y = contentTop;

    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(`PARADA DE ${report.short_label}`, padX, y + 14);
    y += 30;

    ctx.fillStyle = theme.ink;
    ctx.font = `700 ${isStory ? 72 : 58}px "Fraunces", Georgia, serif`;
    ctx.fillText("Top 5 Músicas", padX, y + (isStory ? 56 : 46));
    y += isStory ? 88 : 70;

    const obsReserve = isStory ? 190 : 126;
    const listH = contentBottom - y - obsReserve;
    const rowGap = isStory ? 18 : 12;
    const rowH = Math.floor((listH - rowGap * 4) / 5);
    const thumb = Math.min(130, Math.max(76, rowH - 28));
    const maxPlays = Math.max(1, ...tracks.map((t) => t.plays || 1));

    tracks.forEach((tr, idx) => {
      const ry = y + idx * (rowH + rowGap);
      fillRoundRect(ctx, padX, ry, innerW, rowH, 18, idx === 0 ? theme.surface2 : theme.surface, theme.border);

      ctx.fillStyle = idx === 0 ? theme.accent : theme.accent2;
      ctx.font = `700 ${isStory ? 44 : 36}px "Fraunces", Georgia, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`0${idx + 1}`, padX + 52, ry + rowH / 2);

      const imgX = padX + 98;
      const imgY = ry + (rowH - thumb) / 2;
      drawCoverOrMonogram(ctx, imgs.get(tr.album && tr.album.image), imgX, imgY, thumb, thumb, 14, tr.name, theme, false);

      const tx = imgX + thumb + 22;
      const tw = innerW - (tx - padX) - 24;

      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 30 : 25}px "Plus Jakarta Sans", sans-serif`;
      drawTruncatedText(ctx, tr.name, tx, ry + rowH * 0.36, tw, "left");

      ctx.fillStyle = theme.muted;
      ctx.font = `500 ${isStory ? 22 : 19}px "Plus Jakarta Sans", sans-serif`;
      drawTruncatedText(ctx, tr.artist_names, tx, ry + rowH * 0.60, tw, "left");

      const barW = Math.min(340, tw * 0.56);
      const barY = ry + rowH * 0.75;
      fillRoundRect(ctx, tx, barY, barW, 8, 999, theme.bg, null);

      if (report.hasExactCounts && showMetrics) {
        fillRoundRect(ctx, tx, barY, Math.max(16, (tr.plays / maxPlays) * barW), 8, 999, idx === 0 ? theme.accent : theme.accent2, null);
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = theme.ink;
        ctx.font = '600 18px "JetBrains Mono", monospace';
        ctx.fillText(`${tr.plays} plays · ${tr.minutes} min`, tx + barW + 16, barY + 9);
      } else {
        const weightRatio = (5 - idx) / 5;
        fillRoundRect(ctx, tx, barY, Math.max(24, weightRatio * barW), 8, 999, idx === 0 ? theme.accent : theme.accent2, null);
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = theme.muted;
        ctx.font = '600 17px "JetBrains Mono", monospace';
        ctx.fillText(`${formatDeltaPill(tr.rank_delta)} · ${(tr.album && tr.album.name) ? tr.album.name.slice(0, 22) : "Spotify"}`, tx + barW + 16, barY + 9);
      }
    });

    const obsY = contentBottom - obsReserve + 18;
    const obsH = obsReserve - 18;
    fillRoundRect(ctx, padX, obsY, innerW, obsH, 18, theme.surface2, theme.border);
    const obs = report.obsession || {};
    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent2;
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText("OBSESSÃO NO REPEAT", padX + 24, obsY + 38);

    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${isStory ? 26 : 22}px "Plus Jakarta Sans", sans-serif`;
    let obsText = `"${obs.name || "—"}" liderou sua rotação neste período.`;
    if (obs.max_day_date) {
      obsText = `"${obs.name}" bateu ${obs.max_day_plays} reproduções em um único dia (${obs.max_day_date.split("-").reverse().join("/")}).`;
    } else if (obs.recent_plays > 0) {
      obsText = `"${obs.name}" segue no topo e apareceu ${obs.recent_plays}x nas suas últimas reproduções.`;
    }
    drawTruncatedText(ctx, obsText, padX + 24, obsY + (isStory ? 86 : 74), innerW - 48, "left");
  }

  function drawArtistasSlide(ctx, W, H, report, options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory } = box;
    const showMetrics = options.showMetrics !== false;
    const artists = report.top_artists || [];
    let y = contentTop;

    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(`ELENCO DE ${report.short_label}`, padX, y + 14);
    y += 30;

    ctx.fillStyle = theme.ink;
    ctx.font = `700 ${isStory ? 72 : 58}px "Fraunces", Georgia, serif`;
    ctx.fillText("Top 5 Artistas", padX, y + (isStory ? 56 : 46));
    y += isStory ? 88 : 70;

    const art1 = artists[0] || {};
    const heroH = isStory ? 270 : 210;
    const heroImg = isStory ? 200 : 154;
    fillRoundRect(ctx, padX, y, innerW, heroH, 22, theme.surface2, theme.border);
    drawCoverOrMonogram(ctx, imgs.get(art1.image), padX + 26, y + (heroH - heroImg) / 2, heroImg, heroImg, 24, art1.name, theme, true);

    const htx = padX + 26 + heroImg + 28;
    const htw = innerW - (htx - padX) - 24;
    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent;
    ctx.font = '700 19px "JetBrains Mono", monospace';
    ctx.fillText("Nº 1 DO PERÍODO", htx, y + (isStory ? 64 : 50));

    ctx.fillStyle = theme.ink;
    ctx.font = `700 ${isStory ? 54 : 42}px "Fraunces", Georgia, serif`;
    drawTruncatedText(ctx, art1.name || "—", htx, y + (isStory ? 128 : 102), htw, "left");

    ctx.fillStyle = theme.muted;
    ctx.font = `500 ${isStory ? 23 : 20}px "Plus Jakarta Sans", sans-serif`;
    const art1Sub = report.hasExactCounts && showMetrics
      ? `${art1.plays || 0} plays · ${art1.minutes || 0} min ouvidos`
      : ((art1.genres && art1.genres.length) ? art1.genres.slice(0, 3).join(" · ") : "Seu artista nº 1 no Spotify");
    drawTruncatedText(ctx, art1Sub, htx, y + (isStory ? 174 : 142), htw, "left");

    if (art1.top_track_name) {
      ctx.fillStyle = theme.accent2;
      ctx.font = '500 20px "JetBrains Mono", monospace';
      drawTruncatedText(ctx, `Mais tocada: ${art1.top_track_name}`, htx, y + (isStory ? 216 : 176), htw, "left");
    }

    y += heroH + (isStory ? 24 : 16);

    const discReserve = isStory && (report.new_discoveries || []).length > 0 ? 150 : 0;
    const restH = contentBottom - y - discReserve;
    const gap = isStory ? 16 : 12;
    const rowH = Math.floor((restH - gap * 3) / 4);
    const thumb = Math.min(112, Math.max(70, rowH - 26));
    const maxPlays = Math.max(1, art1.plays || 1);

    artists.slice(1, 5).forEach((art, idx) => {
      const ry = y + idx * (rowH + gap);
      fillRoundRect(ctx, padX, ry, innerW, rowH, 18, theme.surface, theme.border);

      ctx.fillStyle = theme.muted;
      ctx.font = `700 ${isStory ? 38 : 32}px "Fraunces", Georgia, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`0${idx + 2}`, padX + 52, ry + rowH / 2);

      const ix = padX + 96;
      drawCoverOrMonogram(ctx, imgs.get(art.image), ix, ry + (rowH - thumb) / 2, thumb, thumb, 14, art.name, theme, true);

      const tx = ix + thumb + 22;
      const tw = innerW - (tx - padX) - 24;
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 30 : 25}px "Plus Jakarta Sans", sans-serif`;
      drawTruncatedText(ctx, art.name, tx, ry + rowH * 0.42, tw, "left");

      const barW = Math.min(340, tw * 0.56);
      const barY = ry + rowH * 0.64;
      fillRoundRect(ctx, tx, barY, barW, 8, 999, theme.bg, null);

      if (report.hasExactCounts && showMetrics) {
        fillRoundRect(ctx, tx, barY, Math.max(16, (art.plays / maxPlays) * barW), 8, 999, theme.accent, null);
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = theme.muted;
        ctx.font = '600 18px "JetBrains Mono", monospace';
        ctx.fillText(`${art.plays} plays · ${art.minutes} min`, tx + barW + 16, barY + 9);
      } else {
        const wRatio = (4 - idx) / 5;
        fillRoundRect(ctx, tx, barY, Math.max(22, wRatio * barW), 8, 999, theme.accent, null);
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = theme.muted;
        ctx.font = '600 17px "JetBrains Mono", monospace';
        const gText = (art.genres && art.genres[0]) || formatDeltaPill(art.rank_delta);
        ctx.fillText(`${formatDeltaPill(art.rank_delta)} · ${gText.slice(0, 20)}`, tx + barW + 16, barY + 9);
      }
    });

    if (discReserve > 0) {
      const dy = contentBottom - discReserve + 18;
      fillRoundRect(ctx, padX, dy, innerW, discReserve - 18, 18, theme.surface2, theme.border);
      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent2;
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillText("DESCOBERTAS DO PERÍODO", padX + 24, dy + 38);
      const names = report.new_discoveries.slice(0, 4).map((d) => d.name).join("  ·  ");
      ctx.fillStyle = theme.ink;
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      drawTruncatedText(ctx, names, padX + 24, dy + 86, innerW - 48, "left");
    }
  }

  function drawRitmoSlide(ctx, W, H, report, _options, theme, _imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory } = box;
    let y = contentTop;

    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent2;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(
      report.hasExactCounts
        ? `HORÁRIO LOCAL · ${report.short_label}`
        : `ÚLTIMAS REPRODUÇÕES · ${report.short_label}`,
      padX,
      y + 14
    );
    y += 30;

    ctx.fillStyle = theme.ink;
    ctx.font = `700 ${isStory ? 72 : 58}px "Fraunces", Georgia, serif`;
    ctx.fillText("Ritmo & Horários", padX, y + (isStory ? 56 : 46));
    y += isStory ? 92 : 72;

    const chartH = isStory ? 460 : 350;
    fillRoundRect(ctx, padX, y, innerW, chartH, 20, theme.surface, theme.border);

    const hourly = report.hourly_distribution || new Array(24).fill(0);
    const maxH = Math.max(1, ...hourly);
    const peakHourIdx = report.summary.peak_hour ? report.summary.peak_hour.hour : 0;

    ctx.fillStyle = theme.muted;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText("DISTRIBUIÇÃO POR HORA (00H–23H)", padX + 26, y + 38);

    ctx.fillStyle = theme.accent2;
    ctx.textAlign = "right";
    ctx.fillText(`PICO: ${String(peakHourIdx).padStart(2, "0")}H (${hourly[peakHourIdx] || 0} PLAYS)`, padX + innerW - 26, y + 38);

    const plotX = padX + 26;
    const plotW = innerW - 52;
    const plotTop = y + 72;
    const plotH = chartH - 122;
    const barSlot = plotW / 24;
    const barW = barSlot - 8;

    hourly.forEach((val, h) => {
      const bh = Math.max(8, (val / maxH) * plotH);
      const bx = plotX + h * barSlot + 4;
      const by = plotTop + plotH - bh;
      const isPeak = h === peakHourIdx;
      fillRoundRect(ctx, bx, by, barW, bh, 6, isPeak ? theme.accent2 : theme.accent, null);

      if (h % 3 === 0 || isPeak) {
        ctx.fillStyle = isPeak ? theme.accent2 : theme.muted;
        ctx.font = '600 15px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(`${String(h).padStart(2, "0")}`, bx + barW / 2, plotTop + plotH + 26);
      }
    });

    y += chartH + (isStory ? 26 : 18);

    const periodsH = isStory ? 300 : 235;
    fillRoundRect(ctx, padX, y, innerW, periodsH, 20, theme.surface, theme.border);
    ctx.textAlign = "left";
    ctx.fillStyle = theme.muted;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText("TURNOS DO DIA", padX + 26, y + 38);

    const pKeys = ["madrugada", "manha", "tarde", "noite"];
    const pRowTop = y + 66;
    const pRowStep = (periodsH - 84) / 4;
    pKeys.forEach((pk, i) => {
      const p = report.summary.periods[pk];
      const py = pRowTop + i * pRowStep;
      const isDom = pk === report.summary.dominant_period;

      ctx.fillStyle = isDom ? theme.ink : theme.muted;
      ctx.font = `600 ${isStory ? 22 : 19}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(p.label, padX + 26, py + 24);

      const barX = padX + 195;
      const barMaxW = innerW - 355;
      fillRoundRect(ctx, barX, py + 8, barMaxW, 18, 999, theme.bg, null);
      fillRoundRect(ctx, barX, py + 8, Math.max(14, (p.pct / 100) * barMaxW), 18, 999, isDom ? theme.accent2 : theme.accent, null);

      ctx.textAlign = "right";
      ctx.fillStyle = isDom ? theme.accent2 : theme.ink;
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText(`${p.pct}%`, padX + innerW - 26, py + 24);
      ctx.textAlign = "left";
    });

    y += periodsH + (isStory ? 26 : 18);

    const footH = contentBottom - y;
    const gap = 18;
    const cw = (innerW - gap) / 2;

    if (report.hasExactCounts && report.summary.peak_day) {
      const pday = report.summary.peak_day;
      fillRoundRect(ctx, padX, y, cw, footH, 20, theme.surface2, theme.border);
      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("DIA MAIS MUSICAL", padX + 24, y + 40);
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 44 : 36}px "Fraunces", Georgia, serif`;
      ctx.fillText(`${String(pday.day).padStart(2, "0")}/${String(report.month_number).padStart(2, "0")} (${pday.weekday_label})`, padX + 24, y + (isStory ? 104 : 88));
      ctx.fillStyle = theme.muted;
      ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
      drawTruncatedText(ctx, `${pday.plays} plays · ${pday.minutes} min`, padX + 24, y + (isStory ? 148 : 124), cw - 48, "left");
      if (pday.top_track) {
        ctx.fillStyle = theme.accent2;
        ctx.font = '500 19px "JetBrains Mono", monospace';
        drawTruncatedText(ctx, `Hit: ${pday.top_track}`, padX + 24, y + (isStory ? 188 : 160), cw - 48, "left");
      }

      const rx = padX + cw + gap;
      fillRoundRect(ctx, rx, y, cw, footH, 20, theme.surface2, theme.border);
      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent2;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("CONSTÂNCIA & REPEAT", rx + 24, y + 40);
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 44 : 36}px "Fraunces", Georgia, serif`;
      ctx.fillText(`${report.summary.longest_streak_days} dias seguidos`, rx + 24, y + (isStory ? 104 : 88));
      ctx.fillStyle = theme.muted;
      ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
      drawTruncatedText(ctx, `${report.summary.active_days} dias ativos · ${report.summary.repeat_ratio.toFixed(2)}x/faixa`, rx + 24, y + (isStory ? 148 : 124), cw - 48, "left");
      ctx.fillStyle = theme.accent;
      ctx.font = '500 19px "JetBrains Mono", monospace';
      drawTruncatedText(ctx, `Média: ${report.summary.avg_minutes_per_active_day} min/dia ativo`, rx + 24, y + (isStory ? 188 : 160), cw - 48, "left");
    } else {
      const genres = (report.top_genres || []).slice(0, 3).map((g) => g.label).join(" · ") || "Mix Eclético";
      fillRoundRect(ctx, padX, y, cw, footH, 20, theme.surface2, theme.border);
      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("TURNO FAVORITO", padX + 24, y + 40);
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 44 : 36}px "Fraunces", Georgia, serif`;
      const dom = report.summary.periods[report.summary.dominant_period];
      ctx.fillText(dom ? dom.label : "Noite", padX + 24, y + (isStory ? 104 : 88));
      ctx.fillStyle = theme.muted;
      ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
      drawTruncatedText(ctx, `${dom ? dom.pct : 0}% das reproduções recentes`, padX + 24, y + (isStory ? 148 : 124), cw - 48, "left");

      const rx = padX + cw + gap;
      fillRoundRect(ctx, rx, y, cw, footH, 20, theme.surface2, theme.border);
      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent2;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("GÊNEROS DO PERÍODO", rx + 24, y + 40);
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 36 : 30}px "Fraunces", Georgia, serif`;
      drawTruncatedText(ctx, report.summary.top_genre_label || "Mix", rx + 24, y + (isStory ? 104 : 88), cw - 48, "left");
      ctx.fillStyle = theme.muted;
      ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
      drawTruncatedText(ctx, genres, rx + 24, y + (isStory ? 148 : 124), cw - 48, "left");
    }
  }

  function drawResumoSlide(ctx, W, H, report, _options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory } = box;
    let y = contentTop;

    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(`CURADORIA · ${report.short_label}`, padX, y + 14);
    y += 30;

    ctx.fillStyle = theme.ink;
    ctx.font = `700 ${isStory ? 70 : 54}px "Fraunces", Georgia, serif`;
    ctx.fillText("Álbuns & Descobertas", padX, y + (isStory ? 54 : 44));
    y += isStory ? 86 : 68;

    const albums = (report.top_albums || []).slice(0, 3);
    ctx.fillStyle = theme.muted;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText("ÁLBUNS EM DESTAQUE", padX, y + 14);
    y += 32;

    const albGap = 16;
    const albW = (innerW - albGap * 2) / 3;
    const albCoverSize = Math.floor(albW - 28);
    const albCardH = albCoverSize + 96;

    albums.forEach((al, idx) => {
      const ax = padX + idx * (albW + albGap);
      fillRoundRect(ctx, ax, y, albW, albCardH, 18, theme.surface, theme.border);
      drawCoverOrMonogram(ctx, imgs.get(al.image), ax + 14, y + 14, albCoverSize, albCoverSize, 12, al.name, theme, false);
      ctx.fillStyle = theme.ink;
      ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      drawTruncatedText(ctx, al.name, ax + 14, y + albCoverSize + 44, albW - 28, "left");
      ctx.fillStyle = theme.muted;
      ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
      const sub = al.plays ? `${al.artist_name} · ${al.plays}x` : `${al.artist_name} · ${al.unique_tracks} faixas`;
      drawTruncatedText(ctx, sub, ax + 14, y + albCoverSize + 74, albW - 28, "left");
    });

    y += albCardH + (isStory ? 28 : 20);

    const midH = isStory ? 190 : 146;
    fillRoundRect(ctx, padX, y, innerW, midH, 18, theme.surface2, theme.border);
    const delta = report.summary.delta_vs_prev;
    if (delta) {
      ctx.fillStyle = theme.accent2;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText(`COMPARADO COM ${delta.prev_label.toUpperCase()}`, padX + 24, y + 38);
      const signMin = delta.minutes_diff >= 0 ? "+" : "";
      const signPl = delta.plays_diff >= 0 ? "+" : "";
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 38 : 30}px "Fraunces", Georgia, serif`;
      ctx.fillText(`${signMin}${formatNumber(delta.minutes_diff)} min (${signMin}${delta.minutes_pct}%)`, padX + 24, y + (isStory ? 96 : 82));
      ctx.fillStyle = theme.muted;
      ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${signPl}${formatNumber(delta.plays_diff)} reproduções · ${delta.new_artists_count} novos artistas`, padX + 24, y + (isStory ? 142 : 120));
    } else if ((report.top_genres || []).length > 0) {
      ctx.fillStyle = theme.accent2;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("GÊNEROS PREDOMINANTES", padX + 24, y + 38);
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 36 : 30}px "Fraunces", Georgia, serif`;
      ctx.fillText(report.top_genres.slice(0, 3).map((g) => g.label).join(" · "), padX + 24, y + (isStory ? 96 : 82));
      ctx.fillStyle = theme.muted;
      ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${report.summary.unique_artists} artistas e ${report.summary.unique_albums} álbuns analisados no seu Top`, padX + 24, y + (isStory ? 142 : 120));
    } else {
      ctx.fillStyle = theme.accent;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("MARCO INICIAL DO ACERVO", padX + 24, y + 38);
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 36 : 30}px "Fraunces", Georgia, serif`;
      ctx.fillText("Primeiro capítulo da Máquina do Tempo", padX + 24, y + (isStory ? 96 : 82));
      ctx.fillStyle = theme.muted;
      ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${formatNumber(report.summary.unique_albums)} álbuns explorados neste mês`, padX + 24, y + (isStory ? 142 : 120));
    }

    y += midH + (isStory ? 26 : 18);

    const remH = contentBottom - y;
    fillRoundRect(ctx, padX, y, innerW, remH, 18, theme.surface, theme.border);
    const discoveries = report.new_discoveries || [];
    if (discoveries.length > 0) {
      ctx.fillStyle = theme.accent;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("DESCOBERTAS DO PERÍODO", padX + 24, y + 38);

      const items = discoveries.slice(0, isStory ? 4 : 3);
      const dGap = 14;
      const dW = (innerW - 48 - dGap * (items.length - 1)) / items.length;
      const dImg = Math.min(110, Math.max(72, remH - 130));
      items.forEach((d, idx) => {
        const dx = padX + 24 + idx * (dW + dGap);
        const cx = dx + dW / 2 - dImg / 2;
        drawCoverOrMonogram(ctx, imgs.get(d.image), cx, y + 60, dImg, dImg, 16, d.name, theme, true);
        ctx.textAlign = "center";
        ctx.fillStyle = theme.ink;
        ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
        drawTruncatedText(ctx, d.name, dx + dW / 2, y + 60 + dImg + 32, dW - 8, "center");
        ctx.fillStyle = theme.muted;
        ctx.font = '500 16px "JetBrains Mono", monospace';
        drawTruncatedText(ctx, d.plays ? `${d.plays} plays` : `Top #${d.rank || idx + 1}`, dx + dW / 2, y + 60 + dImg + 56, dW - 8, "center");
      });
      ctx.textAlign = "left";
    } else {
      ctx.fillStyle = theme.accent;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("FECHAMENTO DO PERÍODO", padX + 24, y + 38);
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 34 : 28}px "Fraunces", Georgia, serif`;
      const closeHeadline = report.hasExactCounts
        ? `${report.summary.total_hours} horas de música em ${report.summary.active_days} dias`
        : `${report.summary.unique_artists} artistas e ${report.summary.unique_tracks} faixas no radar`;
      drawTruncatedText(ctx, closeHeadline, padX + 24, y + 96, innerW - 48, "left");
      ctx.fillStyle = theme.muted;
      ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(report.summary.personality_tag, padX + 24, y + 140);
    }
  }

  async function renderInstagramCanvas(canvas, report, options) {
    await ensureFontsReady();

    const format = options.format === "feed" ? "feed" : (options.format === "playlist" ? "playlist" : "story");
    const mode = options.mode || "poster";
    const theme = THEMES[options.theme] || THEMES.prensa;
    const W = 1080;
    const H = format === "feed" ? 1350 : (format === "playlist" ? 1080 : 1920);

    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;

    const urls = collectUrlsForSlide(report, mode);
    const imgs = await preloadImages(urls);

    const ctx = canvas.getContext("2d");
    drawBackground(ctx, W, H, theme);
    const box = drawHeaderAndFooter(ctx, W, H, report, options, theme, options.badgeRightText);

    if (mode === "capa") {
      drawCapaSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "artistas") {
      drawArtistasSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "musicas") {
      drawMusicasSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "ritmo") {
      drawRitmoSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "resumo") {
      drawResumoSlide(ctx, W, H, report, options, theme, imgs, box);
    } else {
      drawPosterSlide(ctx, W, H, report, options, theme, imgs, box);
    }

    return canvas;
  }

  function canvasToBlob(canvas) {
    return new Promise((resolve, reject) => {
      try {
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Falha ao gerar PNG a partir do canvas."));
        }, "image/png");
      } catch (err) {
        reject(err);
      }
    });
  }

  const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  async function buildZipBlob(entries) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
      const nameBytes = encoder.encode(entry.name);
      const dataBytes = entry.data instanceof Uint8Array
        ? entry.data
        : new Uint8Array(await entry.data.arrayBuffer());
      const crc = crc32(dataBytes);

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, dataBytes);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + dataBytes.length;
    }

    let centralSize = 0;
    centralParts.forEach((p) => { centralSize += p.length; });

    const endRecord = new Uint8Array(22);
    const ev = new DataView(endRecord.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, endRecord], { type: "application/zip" });
  }

  async function renderMosaicCanvas(canvas, report, options = {}) {
    const W = 1080;
    const H = 1080;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const theme = THEMES[options.theme] || THEMES.prensa;

    drawBackground(ctx, W, H, theme);

    // Coleta até 9 capas únicas de álbuns / faixas / artistas
    const seen = new Set();
    const tiles = [];
    const pushItem = (imgUrl, title, subtitle) => {
      if (!imgUrl || seen.has(imgUrl) || tiles.length >= 9) return;
      seen.add(imgUrl);
      tiles.push({ imgUrl, title: title || "", subtitle: subtitle || "" });
    };

    (report.top_albums || []).forEach((al) => pushItem(al.image, al.name, al.artist_name));
    (report.top_tracks || []).forEach((t) => pushItem(t.album && t.album.image, t.name, t.artist_names));
    (report.top_artists || []).forEach((a) => pushItem(a.image, a.name, "Artista"));

    const loaded = await Promise.all(tiles.map((t) => loadImageSafe(t.imgUrl)));

    // Header
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = theme.muted;
    ctx.font = '600 17px "JetBrains Mono", monospace';
    ctx.fillText("MOSAICO SONORO · 3×3 CAPAS DO MÊS", 64, 68);

    ctx.fillStyle = theme.ink;
    ctx.font = '700 42px "Fraunces", Georgia, serif';
    ctx.fillText(report.label || "Mês Musical", 64, 114);

    // Grid 3×3
    const gridSize = 768;
    const startX = (W - gridSize) / 2;
    const startY = 158;
    const gap = 12;
    const cellSize = Math.floor((gridSize - gap * 2) / 3);

    for (let idx = 0; idx < 9; idx++) {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = startX + col * (cellSize + gap);
      const y = startY + row * (cellSize + gap);
      const tile = tiles[idx];
      const img = loaded[idx];

      if (img) {
        ctx.save();
        roundRectPath(ctx, x, y, cellSize, cellSize, 14);
        ctx.clip();
        const scale = Math.max(cellSize / img.width, cellSize / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, x + (cellSize - dw) / 2, y + (cellSize - dh) / 2, dw, dh);

        // Gradiente discreto no rodapé da capa com número do ranking
        const grad = ctx.createLinearGradient(x, y + cellSize - 64, x, y + cellSize);
        grad.addColorStop(0, "rgba(0,0,0,0)");
        grad.addColorStop(1, "rgba(0,0,0,0.78)");
        ctx.fillStyle = grad;
        ctx.fillRect(x, y + cellSize - 64, cellSize, 64);

        ctx.fillStyle = "#FFFFFF";
        ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        const shortTitle = tile.title.length > 22 ? tile.title.slice(0, 21) + "…" : tile.title;
        ctx.fillText(`#${idx + 1} ${shortTitle}`, x + 12, y + cellSize - 10);
        ctx.restore();

        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 1.5;
        roundRectPath(ctx, x, y, cellSize, cellSize, 14);
        ctx.stroke();
      } else {
        fillRoundRect(ctx, x, y, cellSize, cellSize, 14, theme.surface, theme.border);
        ctx.fillStyle = theme.muted;
        ctx.font = '700 26px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`#${idx + 1}`, x + cellSize / 2, y + cellSize / 2);
      }
    }

    // Rodapé com créditos oficiais
    const footerY = 982;
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(64, footerY - 34);
    ctx.lineTo(W - 64, footerY - 34);
    ctx.stroke();

    const handle = (options.handle || "@Antuness.matheus").trim();
    ctx.fillStyle = theme.ink;
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(handle, 64, footerY);

    ctx.fillStyle = theme.accent;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.textAlign = "right";
    ctx.fillText("✦ CRIADO POR MATHEUS ANTUNES · @Antuness.matheus", W - 64, footerY);
  }

  const CAROUSEL_SLIDES = [
    { key: "capa", label: "01_capa", title: "SLIDE 01/05" },
    { key: "artistas", label: "02_artistas", title: "SLIDE 02/05" },
    { key: "musicas", label: "03_musicas", title: "SLIDE 03/05" },
    { key: "ritmo", label: "04_ritmo", title: "SLIDE 04/05" },
    { key: "resumo", label: "05_resumo", title: "SLIDE 05/05" }
  ];

  global.SpotifyExporter = {
    THEMES,
    CAROUSEL_SLIDES,
    renderInstagramCanvas,
    renderMosaicCanvas,
    canvasToBlob,
    buildZipBlob
  };
})(window);
