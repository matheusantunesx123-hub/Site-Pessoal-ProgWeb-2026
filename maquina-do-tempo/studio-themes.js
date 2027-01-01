(function (global) {
  "use strict";

  const CATALOG = [
    // 3 Temas Originais Preservados
    { id: "prensa", name: "Prensa Noturna", cat: "editorial", desc: "Original · Editorial escuro com acento Spotify", original: true },
    { id: "vinil", name: "Vinil Quente", cat: "retro", desc: "Original · Tons analógicos quentes de disco", original: true },
    { id: "cartaz", name: "Cartaz Editorial", cat: "editorial", desc: "Original · Papel creme e verde floresta", original: true },

    // 24 Novos Temas com Direção de Arte Independente
    { id: "wrapped_kinetic", name: "Wrapped Maximalista", cat: "experimental", desc: "Tipografia monumental cinética, verde ácido e roxo" },
    { id: "festival", name: "Festival Music Poster", cat: "editorial", desc: "Line-up de festival com headliner e pôr do sol" },
    { id: "zine", name: "Brutalismo / Zine", cat: "underground", desc: "Fanzine xerox P&B, halftone, fita e recortes" },
    { id: "y2k", name: "Nostalgia Y2K / Win98", cat: "retro", desc: "Janelas clássicas Windows 98 e visor MP3 Winamp" },
    { id: "glass_player", name: "Glassmorphism Player", cat: "minimalista", desc: "Capa desfocada ao fundo e player translúcido" },
    { id: "receipt", name: "Receiptify / Recibo", cat: "analogico", desc: "Cupom térmico serrilhado com plays e código de barras" },
    { id: "mixtape", name: "Mixtape / Fita Cassete", cat: "analogico", desc: "Fita K7 ilustrada, Lado A/B e encarte pautado" },
    { id: "cyberhud", name: "Cyber HUD / Radar", cat: "futurista", desc: "Painel de telemetria sci-fi e radar 24h" },
    { id: "vogueissue", name: "Music Magazine", cat: "editorial", desc: "Capa de revista musical com masthead e chamadas" },
    { id: "boarding", name: "Boarding Pass", cat: "editorial", desc: "Passagem aérea com picote, portão e destino" },
    { id: "bauhaus", name: "Bauhaus / Swiss Grid", cat: "minimalista", desc: "Grade modernista, círculos e cores primárias" },
    { id: "blueprint", name: "Blueprint Engenharia", cat: "futurista", desc: "Planta técnica azul Prússia com cotas e carimbo" },
    { id: "gazette", name: "Jornal Antigo", cat: "editorial", desc: "Primeira página em papel envelhecido e colunas" },
    { id: "constellations", name: "Constelações / Atlas", cat: "artistico", desc: "Mapa celeste noturno conectando estrelas musicais" },
    { id: "vhs", name: "VHS / Analog Broadcast", cat: "retro", desc: "Gravação CRT com REC, timecode e tracking" },
    { id: "polaroid", name: "Polaroid / Scrapbook", cat: "analogico", desc: "Álbum de recordações com fita adesiva e notas" },
    { id: "artdeco", name: "Art Déco / Golden Age", cat: "artistico", desc: "Luxo geométrico simétrico em preto e dourado" },
    { id: "memphis", name: "Memphis Pop", cat: "experimental", desc: "Pós-moderno lúdico com blocos pop e zigue-zagues" },
    { id: "cinema", name: "Neo-Noir / Cinema", cat: "artistico", desc: "Cartaz cinematográfico dramático em alto contraste" },
    { id: "botanical", name: "Botanical Field Journal", cat: "analogico", desc: "Diário botânico em pergaminho com espécimes" },
    { id: "museum", name: "Museum Archive", cat: "minimalista", desc: "Exposição de galeria com plaquetas de inventário" },
    { id: "gameboy", name: "Pixel Art / 8-Bit", cat: "retro", desc: "Videogame retrô com score, chefão e barras HP" },
    { id: "holographic", name: "Holographic Future", cat: "futurista", desc: "Reflexos iridescentes prismáticos e 3D suspenso" },
    { id: "tokyo", name: "Japanese Editorial", cat: "experimental", desc: "Design editorial de Tóquio assimétrico e faixa vertical" }
  ];

  function getRenderer(id) {
    const A = global.SpotifyStudioThemesA || {};
    const B = global.SpotifyStudioThemesB || {};
    return A[id] || B[id] || null;
  }

  function has(id) {
    return typeof getRenderer(id) === "function";
  }

  function render(id, ctx, W, H, report, options, theme, imgs) {
    const fn = getRenderer(id);
    if (!fn) return false;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.globalAlpha = 1;
    ctx.filter = "none";
    ctx.setLineDash([]);
    try {
      fn(ctx, W, H, report, options, theme, imgs);
    } finally {
      ctx.restore();
    }
    return true;
  }

  global.SpotifyStudioThemes = {
    CATALOG,
    has,
    render
  };
})(window);
