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
    quietluxury: {
      id: "quietluxury",
      name: "Quiet Luxury",
      aesthetic: "quietluxury",
      isLight: true,
      bg: "#F7F4EE",
      bgGlow: "rgba(140, 106, 54, 0.12)",
      bgGlow2: "rgba(212, 194, 160, 0.18)",
      surface: "#FFFDF9",
      surface2: "#EFE9DC",
      ink: "#1C1915",
      muted: "#696054",
      accent: "#8C6A36",
      accent2: "#B89352",
      accentInk: "#FFFDF8",
      border: "rgba(140, 106, 54, 0.22)"
    },
    espressochic: {
      id: "espressochic",
      name: "Mocha Mousse",
      aesthetic: "espressochic",
      isLight: true,
      bg: "#F5EFE9",
      bgGlow: "rgba(111, 69, 46, 0.14)",
      bgGlow2: "rgba(180, 105, 62, 0.12)",
      surface: "#FFFBF7",
      surface2: "#EBE0D5",
      ink: "#241712",
      muted: "#6E5245",
      accent: "#6F452E",
      accent2: "#B4693E",
      accentInk: "#FFFBF7",
      border: "rgba(111, 69, 46, 0.20)"
    },
    coquette: {
      id: "coquette",
      name: "Silk & Pearl",
      aesthetic: "coquette",
      isLight: true,
      bg: "#FDF5F7",
      bgGlow: "rgba(244, 114, 182, 0.20)",
      bgGlow2: "rgba(159, 18, 57, 0.10)",
      surface: "#FFFFFF",
      surface2: "#F9E8EE",
      ink: "#2D1119",
      muted: "#7C4B59",
      accent: "#9F1239",
      accent2: "#DB2777",
      accentInk: "#FFFFFF",
      border: "rgba(159, 18, 57, 0.18)"
    },
    kinfolk: {
      id: "kinfolk",
      name: "Kinfolk Minimal",
      aesthetic: "quietluxury",
      isLight: true,
      bg: "#EFECE6",
      bgGlow: "rgba(44, 42, 39, 0.06)",
      bgGlow2: "rgba(130, 120, 105, 0.08)",
      surface: "#F8F6F2",
      surface2: "#E5E0D7",
      ink: "#23211E",
      muted: "#6B655D",
      accent: "#2C2A27",
      accent2: "#78716C",
      accentInk: "#FAF8F5",
      border: "rgba(35, 33, 30, 0.16)"
    },
    nothingos: {
      id: "nothingos",
      name: "Nothing Dot",
      aesthetic: "nothingos",
      bg: "#0A0A0C",
      bgGlow: "rgba(255, 46, 46, 0.14)",
      bgGlow2: "rgba(255, 255, 255, 0.06)",
      surface: "#141418",
      surface2: "#1D1D24",
      ink: "#FAFAFA",
      muted: "#A1A1AA",
      accent: "#FF2E2E",
      accent2: "#FAFAFA",
      accentInk: "#FFFFFF",
      border: "rgba(255, 255, 255, 0.18)"
    },
    cyberhud: {
      id: "cyberhud",
      name: "Cyber HUD",
      aesthetic: "cyberhud",
      bg: "#040812",
      bgGlow: "rgba(184, 255, 60, 0.15)",
      bgGlow2: "rgba(0, 240, 255, 0.16)",
      surface: "#0B1528",
      surface2: "#12213D",
      ink: "#F0F9FF",
      muted: "#8FA9C7",
      accent: "#B8FF3C",
      accent2: "#00F0FF",
      accentInk: "#071202",
      border: "rgba(0, 240, 255, 0.25)"
    },
    spatialui: {
      id: "spatialui",
      name: "Spatial Vision",
      aesthetic: "cyberglass",
      bg: "#0B1120",
      bgGlow: "rgba(96, 165, 250, 0.22)",
      bgGlow2: "rgba(167, 139, 250, 0.20)",
      surface: "rgba(255, 255, 255, 0.08)",
      surface2: "rgba(255, 255, 255, 0.14)",
      ink: "#F8FAFC",
      muted: "#BAE6FD",
      accent: "#60A5FA",
      accent2: "#A78BFA",
      accentInk: "#041024",
      border: "rgba(255, 255, 255, 0.22)"
    },
    synthwire: {
      id: "synthwire",
      name: "Synth Wire",
      aesthetic: "cyberhud",
      bg: "#090414",
      bgGlow: "rgba(0, 245, 212, 0.18)",
      bgGlow2: "rgba(247, 37, 133, 0.18)",
      surface: "#140A28",
      surface2: "#1F113B",
      ink: "#F8F7FF",
      muted: "#C4B5FD",
      accent: "#00F5D4",
      accent2: "#F72585",
      accentInk: "#041815",
      border: "rgba(0, 245, 212, 0.24)"
    },
    matisse: {
      id: "matisse",
      name: "Recortes Matisse",
      aesthetic: "matisse",
      isLight: true,
      bg: "#FAF5EC",
      bgGlow: "rgba(29, 78, 216, 0.12)",
      bgGlow2: "rgba(234, 88, 12, 0.14)",
      surface: "#FFFFFF",
      surface2: "#F3EAE0",
      ink: "#171717",
      muted: "#57534E",
      accent: "#1D4ED8",
      accent2: "#EA580C",
      accentInk: "#FFFFFF",
      border: "rgba(29, 78, 216, 0.20)"
    },
    jadefluid: {
      id: "jadefluid",
      name: "Jade Líquido",
      aesthetic: "jadefluid",
      bg: "#071814",
      bgGlow: "rgba(52, 211, 153, 0.22)",
      bgGlow2: "rgba(16, 185, 129, 0.18)",
      surface: "#0D2620",
      surface2: "#14362E",
      ink: "#ECFDF5",
      muted: "#A7F3D0",
      accent: "#34D399",
      accent2: "#FBBF24",
      accentInk: "#031A12",
      border: "rgba(52, 211, 153, 0.24)"
    },
    rosegold: {
      id: "rosegold",
      name: "Rosé Champagne",
      aesthetic: "velvet",
      bg: "#1E1418",
      bgGlow: "rgba(242, 181, 181, 0.20)",
      bgGlow2: "rgba(234, 179, 8, 0.14)",
      surface: "#2B1D22",
      surface2: "#38262D",
      ink: "#FDF2F4",
      muted: "#E2BFC5",
      accent: "#F2B5B5",
      accent2: "#FACC15",
      accentInk: "#261217",
      border: "rgba(242, 181, 181, 0.24)"
    },
    vogueissue: {
      id: "vogueissue",
      name: "Capa Vogue",
      aesthetic: "vogueissue",
      isLight: true,
      bg: "#FFFFFF",
      bgGlow: "rgba(185, 28, 28, 0.08)",
      bgGlow2: "rgba(17, 17, 17, 0.05)",
      surface: "#F9FAFB",
      surface2: "#F3F4F6",
      ink: "#111111",
      muted: "#52525B",
      accent: "#B91C1C",
      accent2: "#111111",
      accentInk: "#FFFFFF",
      border: "rgba(17, 17, 17, 0.20)"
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
    },
    y2k: {
      id: "y2k",
      name: "Y2K Chrome CD-R",
      aesthetic: "y2k",
      bg: "#0A101D",
      bgGlow: "rgba(56, 189, 248, 0.24)",
      bgGlow2: "rgba(192, 132, 252, 0.18)",
      surface: "#121D33",
      surface2: "#1A2947",
      ink: "#F1F5F9",
      muted: "#94A3B8",
      accent: "#38BDF8",
      accent2: "#E2E8F0",
      accentInk: "#071324",
      border: "rgba(148, 163, 184, 0.36)"
    },
    boarding: {
      id: "boarding",
      name: "Cartão de Embarque",
      aesthetic: "boarding",
      bg: "#F3EFE6",
      bgGlow: "rgba(30, 58, 138, 0.06)",
      bgGlow2: "rgba(217, 119, 6, 0.06)",
      surface: "#E7E1D3",
      surface2: "#DDD5C4",
      ink: "#0F1E3D",
      muted: "#475569",
      accent: "#1D4ED8",
      accent2: "#EA580C",
      accentInk: "#FFFFFF",
      border: "rgba(15, 30, 61, 0.24)"
    },
    vhs: {
      id: "vhs",
      name: "Fita VHS 1994",
      aesthetic: "vhs",
      bg: "#0A0A12",
      bgGlow: "rgba(239, 68, 68, 0.16)",
      bgGlow2: "rgba(59, 130, 246, 0.18)",
      surface: "#131424",
      surface2: "#1C1E36",
      ink: "#F8FAFC",
      muted: "#A5B4FC",
      accent: "#22C55E",
      accent2: "#F43F5E",
      accentInk: "#04160A",
      border: "rgba(165, 180, 252, 0.28)"
    },
    tropical: {
      id: "tropical",
      name: "Verão Brasil",
      aesthetic: "tropical",
      bg: "#081C15",
      bgGlow: "rgba(250, 204, 21, 0.20)",
      bgGlow2: "rgba(16, 185, 129, 0.20)",
      surface: "#102B21",
      surface2: "#173D2E",
      ink: "#FEFCE8",
      muted: "#A7F3D0",
      accent: "#FACC15",
      accent2: "#34D399",
      accentInk: "#1B1502",
      border: "rgba(250, 204, 21, 0.30)"
    },
    tokyo: {
      id: "tokyo",
      name: "Tokyo Neon",
      aesthetic: "tokyo",
      bg: "#0B0614",
      bgGlow: "rgba(255, 77, 141, 0.22)",
      bgGlow2: "rgba(34, 211, 238, 0.18)",
      surface: "#170D26",
      surface2: "#221438",
      ink: "#FFF1F2",
      muted: "#F9A8D4",
      accent: "#FF4D8D",
      accent2: "#22D3EE",
      accentInk: "#220410",
      border: "rgba(255, 77, 141, 0.34)"
    },
    disco: {
      id: "disco",
      name: "Disco Studio 54",
      aesthetic: "disco",
      bg: "#150911",
      bgGlow: "rgba(251, 191, 36, 0.20)",
      bgGlow2: "rgba(244, 114, 182, 0.16)",
      surface: "#23101D",
      surface2: "#33172A",
      ink: "#FFFBEB",
      muted: "#E9D5FF",
      accent: "#FDE047",
      accent2: "#F472B6",
      accentInk: "#1F1402",
      border: "rgba(253, 224, 71, 0.30)"
    },
    zine: {
      id: "zine",
      name: "Caderno Zine",
      aesthetic: "zine",
      bg: "#FAF6EE",
      bgGlow: "rgba(234, 88, 12, 0.06)",
      bgGlow2: "rgba(22, 163, 74, 0.05)",
      surface: "#EFE8DA",
      surface2: "#E4DAC6",
      ink: "#18181B",
      muted: "#57534E",
      accent: "#E11D48",
      accent2: "#2563EB",
      accentInk: "#FFFFFF",
      border: "rgba(24, 24, 27, 0.30)"
    },
    bauhaus: {
      id: "bauhaus",
      name: "Bauhaus Suíço",
      aesthetic: "bauhaus",
      bg: "#F5F3EB",
      bgGlow: "rgba(225, 29, 72, 0.07)",
      bgGlow2: "rgba(29, 78, 216, 0.07)",
      surface: "#EAE6DA",
      surface2: "#DFDACB",
      ink: "#111111",
      muted: "#44403C",
      accent: "#DC2626",
      accent2: "#1D4ED8",
      accentInk: "#FFFFFF",
      border: "rgba(17, 17, 17, 0.38)"
    },
    boreal: {
      id: "boreal",
      name: "Aurora Boreal",
      aesthetic: "boreal",
      bg: "#050D14",
      bgGlow: "rgba(45, 212, 191, 0.22)",
      bgGlow2: "rgba(56, 189, 248, 0.16)",
      surface: "#0B1924",
      surface2: "#122636",
      ink: "#ECFEFF",
      muted: "#99F6E4",
      accent: "#2DD4BF",
      accent2: "#60A5FA",
      accentInk: "#041E1B",
      border: "rgba(45, 212, 191, 0.28)"
    },
    acidpop: {
      id: "acidpop",
      name: "Acid Pop Wrapped",
      aesthetic: "acidpop",
      bg: "#09090B",
      bgGlow: "rgba(200, 255, 0, 0.22)",
      bgGlow2: "rgba(255, 92, 0, 0.18)",
      surface: "#141418",
      surface2: "#1F1F26",
      ink: "#FAFAFA",
      muted: "#D4D4D8",
      accent: "#C8FF00",
      accent2: "#FF5C00",
      accentInk: "#09090B",
      border: "rgba(200, 255, 0, 0.34)"
    },
    wrapped_kinetic: { id: "wrapped_kinetic", name: "Wrapped Maximalista", aesthetic: "wrapped_kinetic", bg: "#09090B", surface: "#141418", surface2: "#1F1638", ink: "#FFFFFF", muted: "#D4D4D8", accent: "#B8FF3C", accent2: "#FF5C00", accentInk: "#09090B", border: "#B8FF3C" },
    glass_player: { id: "glass_player", name: "Glassmorphism Player", aesthetic: "glass_player", bg: "#0F172A", surface: "rgba(255,255,255,0.12)", surface2: "rgba(255,255,255,0.18)", ink: "#FFFFFF", muted: "#CBD5E1", accent: "#FFFFFF", accent2: "#38BDF8", accentInk: "#0F172A", border: "rgba(255,255,255,0.28)" },
    blueprint: { id: "blueprint", name: "Blueprint Engenharia", aesthetic: "blueprint", bg: "#0A2558", surface: "#0E3170", surface2: "#123C8A", ink: "#FFFFFF", muted: "#BAE6FD", accent: "#7DD3FC", accent2: "#E0F2FE", accentInk: "#0A2558", border: "#E0F2FE" },
    constellations: { id: "constellations", name: "Constelações / Atlas", aesthetic: "constellations", bg: "#050711", surface: "#0B1026", surface2: "#191E46", ink: "#FFFFFF", muted: "#93C5FD", accent: "#F5D061", accent2: "#93C5FD", accentInk: "#050711", border: "rgba(245,208,97,0.45)" },
    artdeco: { id: "artdeco", name: "Art Déco / Golden Age", aesthetic: "artdeco", bg: "#0B0D0C", surface: "#141816", surface2: "#1B201E", ink: "#FAF5E8", muted: "#C9B98A", accent: "#D4AF37", accent2: "#FAF5E8", accentInk: "#0B0D0C", border: "#D4AF37" },
    memphis: { id: "memphis", name: "Memphis Pop", aesthetic: "memphis", isLight: true, bg: "#FFF1D0", surface: "#FFFFFF", surface2: "#FDE047", ink: "#18181B", muted: "#3F3F46", accent: "#FF4D8D", accent2: "#06B6D4", accentInk: "#FFFFFF", border: "#18181B" },
    botanical: { id: "botanical", name: "Botanical Field Journal", aesthetic: "botanical", isLight: true, bg: "#F5EFE2", surface: "#FAF6EC", surface2: "#EFE7D6", ink: "#2E3B2B", muted: "#6B4F35", accent: "#3F5E3A", accent2: "#6B4F35", accentInk: "#FFFFFF", border: "#3F5E3A" },
    museum: { id: "museum", name: "Museum Archive", aesthetic: "museum", isLight: true, bg: "#F4F3EF", surface: "#FFFFFF", surface2: "#E7E5E4", ink: "#18181B", muted: "#52525B", accent: "#18181B", accent2: "#991B1B", accentInk: "#FFFFFF", border: "#D4D4D8" },
    holographic: { id: "holographic", name: "Holographic Future", aesthetic: "holographic", bg: "#080714", surface: "rgba(15,14,30,0.72)", surface2: "rgba(30,27,75,0.72)", ink: "#FFFFFF", muted: "#E0F2FE", accent: "#67E8F9", accent2: "#F0ABFC", accentInk: "#080714", border: "#67E8F9" },
    aurarose: {
      id: "aurarose",
      name: "Aura Rose",
      aesthetic: "aurarose",
      isLight: true,
      bg: "#FFF5F7",
      bgGlow: "rgba(244, 114, 182, 0.34)",
      bgGlow2: "rgba(251, 146, 60, 0.24)",
      auraColors: ["#F472B6", "#FB923C", "#C084FC"],
      surface: "rgba(255, 255, 255, 0.72)",
      surface2: "rgba(255, 241, 245, 0.86)",
      ink: "#3B1528",
      muted: "#8C546E",
      accent: "#DB2777",
      accent2: "#F97316",
      accentInk: "#FFFFFF",
      border: "rgba(219, 39, 119, 0.20)"
    },
    matcha: {
      id: "matcha",
      name: "Matcha Botânico",
      aesthetic: "matcha",
      isLight: true,
      bg: "#F4F6EE",
      bgGlow: "rgba(116, 163, 98, 0.24)",
      bgGlow2: "rgba(186, 146, 98, 0.18)",
      auraColors: ["#65A30D", "#84CC16", "#D97706"],
      surface: "rgba(255, 255, 250, 0.80)",
      surface2: "rgba(234, 240, 223, 0.88)",
      ink: "#1E2E1A",
      muted: "#5A6E53",
      accent: "#4D7C0F",
      accent2: "#B45309",
      accentInk: "#FFFFFF",
      border: "rgba(77, 124, 15, 0.22)"
    },
    sunsetglow: {
      id: "sunsetglow",
      name: "Golden Hour",
      aesthetic: "sunsetglow",
      isLight: true,
      bg: "#FFF4EC",
      bgGlow: "rgba(251, 146, 60, 0.36)",
      bgGlow2: "rgba(244, 63, 94, 0.24)",
      auraColors: ["#F97316", "#F43F5E", "#FACC15"],
      surface: "rgba(255, 252, 247, 0.76)",
      surface2: "rgba(255, 237, 222, 0.86)",
      ink: "#3A1B12",
      muted: "#915B47",
      accent: "#EA580C",
      accent2: "#E11D48",
      accentInk: "#FFFFFF",
      border: "rgba(234, 88, 12, 0.22)"
    },
    dreamylilac: {
      id: "dreamylilac",
      name: "Lavanda Glass",
      aesthetic: "dreamylilac",
      isLight: true,
      bg: "#F5F2FF",
      bgGlow: "rgba(167, 139, 250, 0.34)",
      bgGlow2: "rgba(125, 211, 252, 0.28)",
      auraColors: ["#A78BFA", "#38BDF8", "#F472B6"],
      surface: "rgba(255, 255, 255, 0.68)",
      surface2: "rgba(241, 235, 255, 0.82)",
      ink: "#231942",
      muted: "#6B5B95",
      accent: "#7C3AED",
      accent2: "#0284C7",
      accentInk: "#FFFFFF",
      border: "rgba(124, 58, 237, 0.22)"
    },
    terracotta: {
      id: "terracotta",
      name: "Cerâmica Orgânica",
      aesthetic: "terracotta",
      isLight: true,
      bg: "#F7EFE6",
      bgGlow: "rgba(194, 92, 58, 0.20)",
      bgGlow2: "rgba(217, 155, 82, 0.20)",
      auraColors: ["#C25C3A", "#D99B52", "#6B8E6B"],
      surface: "rgba(255, 250, 244, 0.82)",
      surface2: "rgba(240, 226, 212, 0.88)",
      ink: "#2E1C14",
      muted: "#7D5A4B",
      accent: "#C2410C",
      accent2: "#A16207",
      accentInk: "#FFFBF5",
      border: "rgba(194, 65, 12, 0.22)"
    },
    coastal: {
      id: "coastal",
      name: "Maré Azul",
      aesthetic: "coastal",
      isLight: true,
      bg: "#F3F8FD",
      bgGlow: "rgba(37, 99, 235, 0.22)",
      bgGlow2: "rgba(56, 189, 248, 0.24)",
      auraColors: ["#1D4ED8", "#38BDF8", "#93C5FD"],
      surface: "rgba(255, 255, 255, 0.80)",
      surface2: "rgba(229, 240, 252, 0.86)",
      ink: "#0F2347",
      muted: "#4F6B94",
      accent: "#1D4ED8",
      accent2: "#0284C7",
      accentInk: "#FFFFFF",
      border: "rgba(29, 78, 216, 0.20)"
    },
    velvet: {
      id: "velvet",
      name: "Veludo Noturno",
      aesthetic: "velvet",
      isLight: false,
      bg: "#190B14",
      bgGlow: "rgba(225, 29, 72, 0.30)",
      bgGlow2: "rgba(245, 158, 11, 0.20)",
      auraColors: ["#E11D48", "#F472B6", "#F59E0B"],
      surface: "rgba(42, 18, 33, 0.78)",
      surface2: "rgba(58, 25, 45, 0.86)",
      ink: "#FDF2F8",
      muted: "#E2A8C6",
      accent: "#FB7185",
      accent2: "#FBBF24",
      accentInk: "#210914",
      border: "rgba(251, 113, 133, 0.28)"
    },
    cloudcore: {
      id: "cloudcore",
      name: "Céu Algodão",
      aesthetic: "cloudcore",
      isLight: true,
      bg: "#EEF6FF",
      bgGlow: "rgba(147, 197, 253, 0.38)",
      bgGlow2: "rgba(249, 168, 212, 0.32)",
      auraColors: ["#60A5FA", "#F9A8D4", "#FDE68A"],
      surface: "rgba(255, 255, 255, 0.76)",
      surface2: "rgba(240, 247, 255, 0.88)",
      ink: "#1E293B",
      muted: "#64748B",
      accent: "#3B82F6",
      accent2: "#EC4899",
      accentInk: "#FFFFFF",
      border: "rgba(59, 130, 246, 0.20)"
    },
    cyberglass: {
      id: "cyberglass",
      name: "Prisma Líquido",
      aesthetic: "cyberglass",
      isLight: false,
      bg: "#090717",
      bgGlow: "rgba(139, 92, 246, 0.34)",
      bgGlow2: "rgba(34, 211, 238, 0.28)",
      auraColors: ["#22D3EE", "#A855F7", "#F472B6"],
      surface: "rgba(255, 255, 255, 0.08)",
      surface2: "rgba(255, 255, 255, 0.13)",
      ink: "#F8FAFC",
      muted: "#CBD5E1",
      accent: "#22D3EE",
      accent2: "#E879F9",
      accentInk: "#071421",
      border: "rgba(255, 255, 255, 0.22)"
    },
    sagepaper: {
      id: "sagepaper",
      name: "Jardim Editorial",
      aesthetic: "sagepaper",
      isLight: true,
      bg: "#F2F4EE",
      bgGlow: "rgba(101, 163, 13, 0.18)",
      bgGlow2: "rgba(234, 179, 8, 0.16)",
      auraColors: ["#4D7C0F", "#10B981", "#D97706"],
      surface: "rgba(253, 254, 250, 0.84)",
      surface2: "rgba(231, 237, 224, 0.90)",
      ink: "#1A261C",
      muted: "#586B5B",
      accent: "#15803D",
      accent2: "#CA8A04",
      accentInk: "#FFFFFF",
      border: "rgba(21, 128, 61, 0.22)"
    }
  };

  let activeRenderStyle = {
    cardShape: "default",
    fontStyle: "editorial",
    finish: "clean",
    isLight: false,
    theme: null
  };

  function displayFont(size, weight) {
    const w = weight || 700;
    const fs = activeRenderStyle.fontStyle || "editorial";
    if (fs === "italic") return `italic ${w} ${size}px "Fraunces", Georgia, serif`;
    if (fs === "clean") return `${w} ${size}px "Plus Jakarta Sans", sans-serif`;
    if (fs === "mono") return `${w} ${Math.max(14, Math.round(size * 0.86))}px "JetBrains Mono", monospace`;
    return `${w} ${size}px "Fraunces", Georgia, serif`;
  }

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

  function drawArchPath(ctx, x, y, w, h, bottomR) {
    const rTop = Math.min(w / 2, h * 0.52);
    const rBot = Math.min(bottomR || 18, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x, y + rTop);
    ctx.arc(x + w / 2, y + rTop, w / 2, Math.PI, 0, false);
    ctx.lineTo(x + w, y + h - rBot);
    ctx.arcTo(x + w, y + h, x + w - rBot, y + h, rBot);
    ctx.lineTo(x + rBot, y + h);
    ctx.arcTo(x, y + h, x, y + h - rBot, rBot);
    ctx.closePath();
  }

  function drawOrganicPebblePath(ctx, x, y, w, h) {
    const cx = x + w / 2;
    const cy = y + h / 2;
    const rx = w / 2;
    const ry = h / 2;
    ctx.beginPath();
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const wobble = 1 + 0.045 * Math.sin(3 * a + 0.6) + 0.025 * Math.cos(2 * a - 0.8);
      const px = cx + Math.cos(a) * rx * 0.94 * wobble;
      const py = cy + Math.sin(a) * ry * 0.94 * wobble;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawOrganicBlob(ctx, cx, cy, rx, ry, seed, fillStyle, strokeStyle) {
    ctx.save();
    ctx.beginPath();
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const mod =
        1 +
        0.16 * Math.sin(3 * a + seed) +
        0.11 * Math.cos(2 * a - seed * 1.4) +
        0.06 * Math.sin(5 * a + seed * 0.7);
      const px = cx + Math.cos(a) * rx * mod;
      const py = cy + Math.sin(a) * ry * mod;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSparkleStar(ctx, cx, cy, size, fillStyle) {
    ctx.save();
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    const inner = size * 0.22;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? size : inner;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBotanicalBranch(ctx, x0, y0, x1, y1, cpX, cpY, color, leafCount) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cpX, cpY, x1, y1);
    ctx.stroke();

    const n = leafCount || 6;
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 0.6);
      const mt = 1 - t;
      const px = mt * mt * x0 + 2 * mt * t * cpX + t * t * x1;
      const py = mt * mt * y0 + 2 * mt * t * cpY + t * t * y1;
      const side = i % 2 === 0 ? 1 : -1;
      const angle = Math.atan2(y1 - y0, x1 - x0) + side * 0.72;
      const lw = 28 - i * 1.4;
      const lh = 11 - i * 0.4;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.ellipse(lw * 0.55, 0, Math.max(10, lw * 0.55), Math.max(5, lh * 0.55), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawFlowingRibbon(ctx, W, yBase, amp, freq, phase, color, lineWidth) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth || 2.5;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 18) {
      const y = yBase + Math.sin((x / W) * Math.PI * freq + phase) * amp;
      if (x === -20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawFilmGrainOverlay(ctx, W, H, isLight) {
    ctx.save();
    ctx.fillStyle = isLight ? "rgba(30, 22, 14, 0.045)" : "rgba(255, 255, 255, 0.045)";
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const count = Math.round((W * H) / 480);
    for (let i = 0; i < count; i++) {
      const gx = rand() * W;
      const gy = rand() * H;
      const gs = rand() > 0.72 ? 2.2 : 1.3;
      ctx.fillRect(gx, gy, gs, gs);
    }
    ctx.restore();
  }

  function fillRoundRect(ctx, x, y, w, h, r, fillStyle, strokeStyle) {
    const shape = activeRenderStyle.cardShape || "default";
    let effR = r;
    if (shape === "organic" && r < 500) {
      effR = Math.min(h / 2, Math.max(r * 1.85, 30));
    } else if (shape === "glass" && r < 500) {
      effR = Math.min(h / 2, Math.max(r * 1.35, 24));
    } else if (shape === "tech" && r < 500) {
      effR = Math.min(r, 6);
    } else if (shape === "polaroid" && r < 500) {
      effR = Math.min(r, 12);
    }

    if (shape === "arch" && h >= 130 && w >= 180 && r < 500) {
      const archTop = Math.min(w * 0.22, 44);
      ctx.beginPath();
      ctx.moveTo(x + archTop, y);
      ctx.arcTo(x + w, y, x + w, y + h, archTop);
      ctx.arcTo(x + w, y + h, x, y + h, Math.min(r, 18));
      ctx.arcTo(x, y + h, x, y, Math.min(r, 18));
      ctx.arcTo(x, y, x + w, y, archTop);
      ctx.closePath();
    } else {
      roundRectPath(ctx, x, y, w, h, effR);
    }

    if (fillStyle) {
      if (shape === "glass" && h >= 54 && w >= 140) {
        const isL = activeRenderStyle.isLight;
        const grad = ctx.createLinearGradient(x, y, x + w, y + h);
        if (isL) {
          grad.addColorStop(0, "rgba(255, 255, 255, 0.72)");
          grad.addColorStop(1, "rgba(255, 255, 255, 0.36)");
        } else {
          grad.addColorStop(0, "rgba(255, 255, 255, 0.14)");
          grad.addColorStop(1, "rgba(255, 255, 255, 0.05)");
        }
        ctx.fillStyle = grad;
        ctx.fill();
      } else {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
    }

    if (strokeStyle || (shape === "glass" && h >= 54)) {
      ctx.strokeStyle = shape === "glass"
        ? (activeRenderStyle.isLight ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.26)")
        : strokeStyle;
      ctx.lineWidth = shape === "glass" ? 1.8 : 1.5;
      ctx.stroke();
    }

    if (shape === "tech" && h >= 90 && w >= 160 && r < 500) {
      const th = activeRenderStyle.theme;
      const bLen = 14;
      ctx.save();
      ctx.strokeStyle = (th && th.accent) || "#1ED760";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x, y + bLen); ctx.lineTo(x, y); ctx.lineTo(x + bLen, y);
      ctx.moveTo(x + w - bLen, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + bLen);
      ctx.moveTo(x, y + h - bLen); ctx.lineTo(x, y + h); ctx.lineTo(x + bLen, y + h);
      ctx.moveTo(x + w - bLen, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - bLen);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawCoverOrMonogram(ctx, img, x, y, w, h, radius, label, theme, isCircle) {
    const shape = activeRenderStyle.cardShape || "default";
    const useArch = !isCircle && shape === "arch" && w >= 100 && h >= 100;
    const usePebble = !isCircle && shape === "organic" && w >= 120 && h >= 120;
    const usePolaroid = !isCircle && shape === "polaroid" && w >= 110 && h >= 110;
    const effR = shape === "organic"
      ? Math.min(w / 2, Math.max(radius * 1.8, 28))
      : (shape === "tech" ? Math.min(radius, 6) : radius);

    if (usePolaroid) {
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.28)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = "#FDFBF7";
      roundRectPath(ctx, x - 8, y - 8, w + 16, h + 28, 6);
      ctx.fill();
      ctx.restore();
    }

    function traceCoverShape() {
      if (isCircle) {
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2);
        ctx.closePath();
      } else if (useArch) {
        drawArchPath(ctx, x, y, w, h, 16);
      } else if (usePebble) {
        drawOrganicPebblePath(ctx, x, y, w, h);
      } else {
        roundRectPath(ctx, x, y, w, h, effR);
      }
    }

    ctx.save();
    traceCoverShape();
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
      ctx.font = displayFont(Math.max(18, Math.round(Math.min(w, h) * 0.32)), 700);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(initials || "S", x + w / 2, y + h / 2);
    }
    ctx.restore();

    ctx.save();
    traceCoverShape();
    ctx.strokeStyle = shape === "glass"
      ? (theme.isLight ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.34)")
      : theme.border;
    ctx.lineWidth = shape === "glass" ? 2.2 : 1.5;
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

  function drawY2kDecorations(ctx, W, H, theme) {
    ctx.save();
    // CD-R holográfico brilhante no canto superior direito
    const cx = W - 110;
    const cy = 120;
    const rOuter = 200;
    const cdGrad = ctx.createConicGradient(0.4, cx, cy);
    cdGrad.addColorStop(0, "rgba(56, 189, 248, 0.24)");
    cdGrad.addColorStop(0.25, "rgba(244, 114, 182, 0.22)");
    cdGrad.addColorStop(0.5, "rgba(192, 132, 252, 0.24)");
    cdGrad.addColorStop(0.75, "rgba(52, 211, 153, 0.20)");
    cdGrad.addColorStop(1, "rgba(56, 189, 248, 0.24)");
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx.fillStyle = cdGrad;
    ctx.fill();

    ctx.strokeStyle = "rgba(226, 232, 240, 0.22)";
    ctx.lineWidth = 1.5;
    [54, 72, 128, 175, 200].forEach((r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fillStyle = theme.bg;
    ctx.fill();

    // Moldura metálica dupla estilo software 2000s
    ctx.strokeStyle = "rgba(226, 232, 240, 0.42)";
    ctx.lineWidth = 3;
    roundRectPath(ctx, 26, 26, W - 52, H - 52, 18);
    ctx.stroke();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.32)";
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, 36, 36, W - 72, H - 72, 12);
    ctx.stroke();

    // Metadados CD-R 700MB
    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = "#E2E8F0";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("◎ CD-R 700MB · 80 MIN · BURNED MIX 2000", 66, 52);
    ctx.textAlign = "right";
    ctx.fillStyle = theme.accent;
    ctx.fillText("HI-FI STEREO 44.1kHz", W - 66, 52);
    ctx.restore();
  }

  function drawBoardingDecorations(ctx, W, H, theme) {
    ctx.save();
    // Faixa superior azul marinho estilo companhia aérea
    ctx.fillStyle = "#0F1E3D";
    ctx.fillRect(28, 28, W - 56, 42);

    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillStyle = "#F3EFE6";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("▸ BOARDING PASS · SPOTIFY AIRLINES · FIRST CLASS", 54, 49);
    ctx.textAlign = "right";
    ctx.fillStyle = "#FBBF24";
    ctx.fillText("FLT SPT-2026 · SEAT 01A", W - 54, 49);

    // Moldura principal do cartão
    ctx.strokeStyle = "rgba(15, 30, 61, 0.32)";
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 14);
    ctx.stroke();

    // Recortes laterais de destacamento
    const tearY = H - (H > 1600 ? 222 : 148);
    const r = 24;
    ctx.fillStyle = "#1E293B";
    ctx.beginPath();
    ctx.arc(28, tearY, r, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(W - 28, tearY, r, Math.PI / 2, -Math.PI / 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(29, 78, 216, 0.45)";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(28 + r + 8, tearY);
    ctx.lineTo(W - 28 - r - 8, tearY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawVhsDecorations(ctx, W, H, theme) {
    ctx.save();
    // Scanlines horizontais sutis de TV CRT
    ctx.fillStyle = "rgba(255, 255, 255, 0.028)";
    for (let y = 0; y < H; y += 6) {
      ctx.fillRect(0, y, W, 2);
    }

    // Faixa colorida analógica RGB no canto superior direito
    const colors = ["#EF4444", "#F59E0B", "#22C55E", "#3B82F6", "#A855F7"];
    colors.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(W - 208 + i * 28, 42, 22, 12);
    });

    // Borda retangular CRT
    ctx.strokeStyle = "rgba(165, 180, 252, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, W - 56, H - 56);

    // Indicador verde clássico PLAY ▶ SP
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillStyle = "#22C55E";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("PLAY ▶  SP   00:42:19", 56, 48);
    ctx.restore();
  }

  function drawTropicalDecorations(ctx, W, H, theme) {
    ctx.save();
    // Sol geométrico tropical no canto superior direito
    const sx = W - 110;
    const sy = 105;
    const sunGrad = ctx.createRadialGradient(sx, sy, 10, sx, sy, 165);
    sunGrad.addColorStop(0, "rgba(250, 204, 21, 0.34)");
    sunGrad.addColorStop(0.6, "rgba(250, 204, 21, 0.12)");
    sunGrad.addColorStop(1, "rgba(250, 204, 21, 0)");
    ctx.beginPath();
    ctx.arc(sx, sy, 165, 0, Math.PI * 2);
    ctx.fillStyle = sunGrad;
    ctx.fill();

    // Arcos geométricos brasileiros sutis
    ctx.strokeStyle = "rgba(250, 204, 21, 0.25)";
    ctx.lineWidth = 2;
    [85, 125, 165].forEach((r) => {
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Borda dupla verde/amarelo
    ctx.strokeStyle = "rgba(250, 204, 21, 0.40)";
    ctx.lineWidth = 3;
    roundRectPath(ctx, 26, 26, W - 52, H - 52, 24);
    ctx.stroke();
    ctx.strokeStyle = "rgba(52, 211, 153, 0.32)";
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, 36, 36, W - 72, H - 72, 18);
    ctx.stroke();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.accent;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("❖ EDIÇÃO TROPICAL · RITMO DO BRASIL", 66, 52);
    ctx.restore();
  }

  function drawTokyoDecorations(ctx, W, H, theme) {
    ctx.save();
    // Moldura neon rosa + ciano
    ctx.strokeStyle = "rgba(255, 77, 141, 0.48)";
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, 26, 26, W - 52, H - 52, 16);
    ctx.stroke();
    ctx.strokeStyle = "rgba(34, 211, 238, 0.34)";
    ctx.lineWidth = 1;
    roundRectPath(ctx, 34, 34, W - 68, H - 68, 12);
    ctx.stroke();

    // Estrelas/pétalas sutis nos cantos
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.accent;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("✿ TOKYO NIGHT FM · 音楽アーカイブ", 66, 52);
    ctx.textAlign = "right";
    ctx.fillStyle = theme.accent2;
    ctx.fillText("SHIBUYA · 94.5 MHz", W - 66, 52);
    ctx.restore();
  }

  function drawDiscoDecorations(ctx, W, H, theme) {
    ctx.save();
    // Globo espelhado discreto no canto superior direito
    const cx = W - 96;
    const cy = 96;
    const r = 140;
    const grad = ctx.createRadialGradient(cx - 20, cy - 20, 12, cx, cy, r);
    grad.addColorStop(0, "rgba(253, 224, 71, 0.28)");
    grad.addColorStop(0.55, "rgba(244, 114, 182, 0.14)");
    grad.addColorStop(1, "rgba(21, 9, 17, 0)");
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Brilhos estelares (sparkles)
    const stars = [[110, 88, 16], [W - 220, 74, 20], [W - 76, 260, 14], [92, H - 220, 15], [W - 110, H - 210, 18]];
    ctx.fillStyle = "rgba(253, 224, 71, 0.55)";
    stars.forEach(([sx, sy, sz]) => {
      ctx.font = `${sz}px Georgia, serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✦", sx, sy);
    });

    ctx.strokeStyle = "rgba(253, 224, 71, 0.36)";
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 20);
    ctx.stroke();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.accent;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("◈ STUDIO 54 · DISCO NIGHT EDITION", 66, 52);
    ctx.restore();
  }

  function drawZineDecorations(ctx, W, H, theme) {
    ctx.save();
    // Grade sutil de caderno quadriculado
    ctx.strokeStyle = "rgba(37, 99, 235, 0.08)";
    ctx.lineWidth = 1;
    for (let y = 32; y < H - 32; y += 36) {
      ctx.beginPath();
      ctx.moveTo(32, y);
      ctx.lineTo(W - 32, y);
      ctx.stroke();
    }
    for (let x = 32; x < W - 32; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 32);
      ctx.lineTo(x, H - 32);
      ctx.stroke();
    }
    // Linha vertical de margem vermelha de caderno
    ctx.strokeStyle = "rgba(225, 29, 72, 0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(52, 24);
    ctx.lineTo(52, H - 24);
    ctx.stroke();

    // Borda marcante estilo zine xerox
    ctx.strokeStyle = "#18181B";
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    // Selo superior
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.accent;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("▤ FANZINE MUSICAL · EDIÇÃO INDEPENDENTE", 68, 48);
    ctx.restore();
  }

  function drawBauhausDecorations(ctx, W, H, theme) {
    ctx.save();
    // Blocos geométricos primários Bauhaus
    ctx.fillStyle = "#DC2626";
    ctx.fillRect(24, 24, 160, 18);
    ctx.fillStyle = "#1D4ED8";
    ctx.fillRect(192, 24, 110, 18);
    ctx.fillStyle = "#EAB308";
    ctx.fillRect(310, 24, 70, 18);

    // Círculo amarelo discreto no canto superior direito
    ctx.beginPath();
    ctx.arc(W - 88, 72, 34, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(234, 179, 8, 0.26)";
    ctx.fill();

    // Moldura suíça preta nítida
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = "#111111";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("ARCHIV · SWISS GRID 1080", W - 54, 48);
    ctx.restore();
  }

  function drawBorealDecorations(ctx, W, H, theme) {
    ctx.save();
    // Ondas suaves de aurora boreal no topo
    const waveGrad = ctx.createLinearGradient(0, 0, W, 380);
    waveGrad.addColorStop(0, "rgba(45, 212, 191, 0.24)");
    waveGrad.addColorStop(0.5, "rgba(56, 189, 248, 0.16)");
    waveGrad.addColorStop(1, "rgba(16, 185, 129, 0.22)");
    ctx.fillStyle = waveGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, 240);
    ctx.bezierCurveTo(W * 0.72, 320, W * 0.34, 150, 0, 260);
    ctx.closePath();
    ctx.fill();

    // Estrelas árticas sutis
    const pts = [[120, 62], [280, 44], [520, 58], [760, 42], [930, 66], [860, 140], [180, 150]];
    ctx.fillStyle = "rgba(236, 254, 255, 0.55)";
    pts.forEach(([px, py]) => {
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = "rgba(45, 212, 191, 0.34)";
    ctx.lineWidth = 2;
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 22);
    ctx.stroke();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = theme.accent;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ AURORA BOREAL · FREQUÊNCIA POLAR", 66, 52);
    ctx.restore();
  }

  function drawAcidPopDecorations(ctx, W, H, theme) {
    ctx.save();
    // Formas geométricas pop de alto contraste
    ctx.fillStyle = "rgba(200, 255, 0, 0.14)";
    ctx.beginPath();
    ctx.arc(W - 60, 130, 175, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 92, 0, 0.14)";
    ctx.beginPath();
    ctx.arc(70, H - 150, 165, 0, Math.PI * 2);
    ctx.fill();

    // Moldura grossa vibrante estilo Wrapped Acid
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 4;
    roundRectPath(ctx, 24, 24, W - 48, H - 48, 26);
    ctx.stroke();

    // Tarja neon superior
    fillRoundRect(ctx, 64, 40, 290, 26, 999, theme.accent, null);
    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = "#09090B";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("◈ WRAPPED ACID EDITION", 209, 53);
    ctx.restore();
  }

  function drawSoftAuraOrb(ctx, cx, cy, r, colorHex, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha === undefined ? 0.52 : alpha;
    const g = ctx.createRadialGradient(cx, cy, r * 0.04, cx, cy, r);
    g.addColorStop(0, colorHex);
    g.addColorStop(0.55, colorHex);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawAuraRoseDecorations(ctx, W, H, theme) {
    drawSoftAuraOrb(ctx, W * 0.84, H * 0.16, W * 0.52, "#F472B6", 0.34);
    drawSoftAuraOrb(ctx, W * 0.18, H * 0.44, W * 0.46, "#FB923C", 0.24);
    drawSoftAuraOrb(ctx, W * 0.72, H * 0.82, W * 0.50, "#C084FC", 0.26);
    drawOrganicBlob(ctx, W * 0.9, H * 0.1, 210, 165, 1.3, "rgba(244, 114, 182, 0.14)", null);
    drawOrganicBlob(ctx, W * 0.08, H * 0.88, 230, 180, 2.7, "rgba(251, 146, 60, 0.12)", null);
    drawFlowingRibbon(ctx, W, H * 0.22, 36, 2.2, 0.5, "rgba(219, 39, 119, 0.16)", 2);
    drawFlowingRibbon(ctx, W, H * 0.78, 44, 1.8, 2.4, "rgba(249, 115, 22, 0.14)", 2);
    drawSparkleStar(ctx, W - 110, 165, 18, "rgba(219, 39, 119, 0.48)");
    drawSparkleStar(ctx, 96, H - 230, 14, "rgba(249, 115, 22, 0.45)");
    drawSparkleStar(ctx, W - 150, H - 205, 11, "rgba(192, 132, 252, 0.55)");
    ctx.save();
    ctx.strokeStyle = "rgba(219, 39, 119, 0.22)";
    ctx.lineWidth = 1.8;
    roundRectPath(ctx, 32, 32, W - 64, H - 64, 42);
    ctx.stroke();
    ctx.restore();
  }

  function drawMatchaDecorations(ctx, W, H, theme) {
    drawOrganicBlob(ctx, W * 0.88, H * 0.12, 250, 210, 0.8, "rgba(132, 204, 22, 0.14)", null);
    drawOrganicBlob(ctx, W * 0.1, H * 0.84, 270, 220, 2.1, "rgba(77, 124, 15, 0.11)", null);
    drawOrganicBlob(ctx, W * 0.78, H * 0.62, 180, 145, 3.6, "rgba(217, 119, 6, 0.08)", null);
    drawBotanicalBranch(ctx, W + 10, 210, W - 210, 48, W - 110, 175, "rgba(77, 124, 15, 0.24)", 6);
    drawBotanicalBranch(ctx, -10, H - 220, 210, H - 56, 120, H - 170, "rgba(77, 124, 15, 0.22)", 6);
    ctx.save();
    ctx.strokeStyle = "rgba(77, 124, 15, 0.24)";
    ctx.lineWidth = 1.8;
    roundRectPath(ctx, 32, 32, W - 64, H - 64, 38);
    ctx.stroke();
    ctx.restore();
  }

  function drawSunsetGlowDecorations(ctx, W, H, theme) {
    drawSoftAuraOrb(ctx, W * 0.5, H * 0.24, W * 0.58, "#FB923C", 0.34);
    drawSoftAuraOrb(ctx, W * 0.82, H * 0.72, W * 0.48, "#F43F5E", 0.22);
    drawSoftAuraOrb(ctx, W * 0.18, H * 0.76, W * 0.42, "#FACC15", 0.22);
    drawOrganicBlob(ctx, W * 0.88, H * 0.86, 220, 170, 1.9, "rgba(234, 88, 12, 0.11)", null);
    drawOrganicBlob(ctx, W * 0.12, H * 0.14, 180, 145, 4.1, "rgba(244, 63, 94, 0.10)", null);
    ctx.save();
    ctx.strokeStyle = "rgba(234, 88, 12, 0.24)";
    ctx.lineWidth = 2;
    drawArchPath(ctx, 34, 34, W - 68, H - 68, 34);
    ctx.stroke();
    ctx.restore();
  }

  function drawDreamyLilacDecorations(ctx, W, H, theme) {
    drawSoftAuraOrb(ctx, W * 0.22, H * 0.18, W * 0.52, "#A78BFA", 0.34);
    drawSoftAuraOrb(ctx, W * 0.84, H * 0.52, W * 0.48, "#38BDF8", 0.26);
    drawSoftAuraOrb(ctx, W * 0.32, H * 0.86, W * 0.46, "#F472B6", 0.24);
    drawOrganicBlob(ctx, W * 0.82, H * 0.14, 190, 150, 2.3, "rgba(255,255,255,0.42)", "rgba(124, 58, 237, 0.14)");
    drawOrganicBlob(ctx, W * 0.14, H * 0.76, 170, 130, 0.6, "rgba(255,255,255,0.36)", "rgba(2, 132, 199, 0.14)");
    drawSparkleStar(ctx, 118, 176, 17, "rgba(124, 58, 237, 0.42)");
    drawSparkleStar(ctx, W - 118, H - 220, 20, "rgba(2, 132, 199, 0.42)");
    drawSparkleStar(ctx, W - 170, 210, 11, "rgba(244, 114, 182, 0.50)");
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, 30, 30, W - 60, H - 60, 44);
    ctx.stroke();
    ctx.restore();
  }

  function drawTerracottaDecorations(ctx, W, H, theme) {
    // Recortes orgânicos estilo Matisse & cerâmica artesanal
    drawOrganicBlob(ctx, W * 0.90, H * 0.14, 240, 200, 1.1, "rgba(194, 92, 58, 0.16)", null);
    drawOrganicBlob(ctx, W * 0.08, H * 0.82, 260, 205, 3.2, "rgba(217, 155, 82, 0.18)", null);
    drawOrganicBlob(ctx, W * 0.86, H * 0.78, 165, 130, 0.4, "rgba(107, 142, 107, 0.15)", null);
    ctx.save();
    ctx.strokeStyle = "rgba(194, 65, 12, 0.25)";
    ctx.lineWidth = 2;
    drawArchPath(ctx, 34, 34, W - 68, H - 68, 28);
    ctx.stroke();
    ctx.restore();
  }

  function drawCoastalDecorations(ctx, W, H, theme) {
    drawSoftAuraOrb(ctx, W * 0.82, H * 0.14, W * 0.46, "#38BDF8", 0.25);
    drawSoftAuraOrb(ctx, W * 0.16, H * 0.84, W * 0.50, "#1D4ED8", 0.18);
    for (let i = 0; i < 4; i++) {
      drawFlowingRibbon(ctx, W, H * 0.18 + i * 22, 28, 2.4, i * 0.7, `rgba(29, 78, 216, ${0.14 - i * 0.025})`, 2.2);
      drawFlowingRibbon(ctx, W, H * 0.80 + i * 20, 32, 2.1, 1.8 + i * 0.6, `rgba(2, 132, 199, ${0.15 - i * 0.025})`, 2.2);
    }
    drawOrganicBlob(ctx, W * 0.90, H * 0.88, 190, 150, 2.9, "rgba(29, 78, 216, 0.08)", null);
    ctx.save();
    ctx.strokeStyle = "rgba(29, 78, 216, 0.22)";
    ctx.lineWidth = 2;
    roundRectPath(ctx, 32, 32, W - 64, H - 64, 40);
    ctx.stroke();
    ctx.restore();
  }

  function drawVelvetDecorations(ctx, W, H, theme) {
    drawSoftAuraOrb(ctx, W * 0.82, H * 0.18, W * 0.52, "#E11D48", 0.32);
    drawSoftAuraOrb(ctx, W * 0.18, H * 0.78, W * 0.48, "#F59E0B", 0.22);
    drawOrganicBlob(ctx, W * 0.5, H * 0.5, 340, 280, 1.7, "rgba(244, 114, 182, 0.06)", null);
    drawSparkleStar(ctx, W - 108, 170, 16, "rgba(251, 191, 36, 0.62)");
    drawSparkleStar(ctx, 104, H - 220, 14, "rgba(251, 113, 133, 0.58)");
    ctx.save();
    ctx.strokeStyle = "rgba(251, 191, 36, 0.30)";
    ctx.lineWidth = 2;
    drawArchPath(ctx, 34, 34, W - 68, H - 68, 30);
    ctx.stroke();
    ctx.restore();
  }

  function drawCloudCoreDecorations(ctx, W, H, theme) {
    ctx.save();
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#DBEAFE");
    sky.addColorStop(0.52, "#FCE7F3");
    sky.addColorStop(1, "#FEF3C7");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    // Nuvens orgânicas em camadas suaves
    const clouds = [
      { x: W * 0.12, y: H * 0.14, r: 150 },
      { x: W * 0.26, y: H * 0.12, r: 120 },
      { x: W * 0.84, y: H * 0.22, r: 165 },
      { x: W * 0.18, y: H * 0.86, r: 190 },
      { x: W * 0.82, y: H * 0.82, r: 175 }
    ];
    clouds.forEach((c, i) => {
      drawOrganicBlob(ctx, c.x, c.y, c.r, c.r * 0.62, i * 1.3 + 0.5, "rgba(255, 255, 255, 0.55)", null);
    });
    drawSparkleStar(ctx, W - 115, 165, 17, "rgba(255, 255, 255, 0.92)");
    drawSparkleStar(ctx, 108, H - 230, 14, "rgba(236, 72, 153, 0.36)");
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, 30, 30, W - 60, H - 60, 44);
    ctx.stroke();
    ctx.restore();
  }

  function drawCyberGlassDecorations(ctx, W, H, theme) {
    drawSoftAuraOrb(ctx, W * 0.18, H * 0.18, W * 0.52, "#22D3EE", 0.32);
    drawSoftAuraOrb(ctx, W * 0.86, H * 0.42, W * 0.52, "#A855F7", 0.34);
    drawSoftAuraOrb(ctx, W * 0.46, H * 0.86, W * 0.52, "#F472B6", 0.28);
    drawOrganicBlob(ctx, W * 0.86, H * 0.14, 210, 165, 1.5, "rgba(34, 211, 238, 0.10)", "rgba(255,255,255,0.22)");
    drawOrganicBlob(ctx, W * 0.12, H * 0.82, 230, 175, 3.1, "rgba(232, 121, 249, 0.10)", "rgba(255,255,255,0.20)");
    drawFlowingRibbon(ctx, W, H * 0.34, 48, 2.0, 0.8, "rgba(34, 211, 238, 0.22)", 2);
    drawFlowingRibbon(ctx, W, H * 0.68, 42, 2.3, 2.2, "rgba(232, 121, 249, 0.20)", 2);
    drawSparkleStar(ctx, W - 110, 170, 18, "rgba(255, 255, 255, 0.78)");
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
    ctx.lineWidth = 2;
    roundRectPath(ctx, 30, 30, W - 60, H - 60, 42);
    ctx.stroke();
    ctx.restore();
  }

  function drawSagePaperDecorations(ctx, W, H, theme) {
    drawOrganicBlob(ctx, W * 0.14, H * 0.14, 220, 175, 2.4, "rgba(21, 128, 61, 0.10)", null);
    drawOrganicBlob(ctx, W * 0.88, H * 0.84, 250, 200, 0.9, "rgba(202, 138, 4, 0.10)", null);
    drawBotanicalBranch(ctx, -10, 240, 200, 62, 105, 195, "rgba(21, 128, 61, 0.22)", 6);
    drawBotanicalBranch(ctx, W + 10, H - 230, W - 210, H - 60, W - 110, H - 180, "rgba(21, 128, 61, 0.22)", 6);
    ctx.save();
    ctx.strokeStyle = "rgba(21, 128, 61, 0.26)";
    ctx.lineWidth = 2;
    drawArchPath(ctx, 34, 34, W - 68, H - 68, 30);
    ctx.stroke();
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
    } else if (theme.aesthetic === "y2k") {
      drawY2kDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "boarding") {
      drawBoardingDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "vhs") {
      drawVhsDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "tropical") {
      drawTropicalDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "tokyo") {
      drawTokyoDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "disco") {
      drawDiscoDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "zine") {
      drawZineDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "bauhaus") {
      drawBauhausDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "boreal") {
      drawBorealDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "acidpop") {
      drawAcidPopDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "aurarose") {
      drawAuraRoseDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "matcha") {
      drawMatchaDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "sunsetglow") {
      drawSunsetGlowDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "dreamylilac") {
      drawDreamyLilacDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "terracotta") {
      drawTerracottaDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "coastal") {
      drawCoastalDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "velvet") {
      drawVelvetDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "cloudcore") {
      drawCloudCoreDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "cyberglass") {
      drawCyberGlassDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "sagepaper") {
      drawSagePaperDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "quietluxury") {
      drawQuietLuxuryDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "espressochic") {
      drawEspressoChicDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "coquette") {
      drawCoquetteDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "nothingos") {
      drawNothingOsDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "cyberhud") {
      drawCyberHudDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "matisse") {
      drawMatisseDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "jadefluid") {
      drawJadeFluidDecorations(ctx, W, H, theme);
    } else if (theme.aesthetic === "vogueissue") {
      drawVogueDecorations(ctx, W, H, theme);
    } else {
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.5;
      roundRectPath(ctx, 30, 30, W - 60, H - 60, 22);
      ctx.stroke();
    }

    // Formas orgânicas / tech extras quando o usuário ativa na barra de personalização
    if (activeRenderStyle.cardShape === "organic") {
      drawOrganicBlob(ctx, W * 0.92, H * 0.30, 175, 140, 1.4, theme.bgGlow, null);
      drawOrganicBlob(ctx, W * 0.08, H * 0.66, 190, 150, 3.3, theme.bgGlow2, null);
      drawFlowingRibbon(ctx, W, H * 0.50, 38, 1.9, 1.2, theme.border, 1.6);
    } else if (activeRenderStyle.cardShape === "glass") {
      drawSoftAuraOrb(ctx, W * 0.25, H * 0.32, W * 0.42, theme.accent, 0.22);
      drawSoftAuraOrb(ctx, W * 0.78, H * 0.70, W * 0.42, theme.accent2, 0.20);
    } else if (activeRenderStyle.cardShape === "tech") {
      ctx.save();
      ctx.fillStyle = theme.isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.07)";
      for (let gx = 40; gx < W - 30; gx += 34) {
        for (let gy = 40; gy < H - 30; gy += 34) {
          ctx.fillRect(gx, gy, 2, 2);
        }
      }
      ctx.restore();
    }
  }

  function drawQuietLuxuryDecorations(ctx, W, H, theme) {
    ctx.save();
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(32, 32, W - 64, H - 64);
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.35;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.restore();
  }

  function drawEspressoChicDecorations(ctx, W, H, theme) {
    drawOrganicBlob(ctx, W * 0.88, H * 0.16, 210, 170, 0.9, "rgba(180, 105, 62, 0.14)", null);
    drawOrganicBlob(ctx, W * 0.10, H * 0.84, 220, 180, 2.5, "rgba(111, 69, 46, 0.12)", null);
    drawFlowingRibbon(ctx, W, H * 0.22, 24, 1.8, 0.5, "rgba(111, 69, 46, 0.18)", 1.5);
  }

  function drawCoquetteDecorations(ctx, W, H, theme) {
    drawSoftAuraOrb(ctx, W * 0.22, H * 0.18, 280, "#F472B6", 0.24);
    drawSoftAuraOrb(ctx, W * 0.82, H * 0.82, 300, "#FB7185", 0.20);
    drawSparkleStar(ctx, W * 0.14, H * 0.26, 16, theme.accent, 0.45);
    drawSparkleStar(ctx, W * 0.88, H * 0.34, 14, theme.accent2, 0.45);
    drawSparkleStar(ctx, W * 0.84, H * 0.76, 18, theme.accent, 0.40);
    ctx.save();
    ctx.strokeStyle = "rgba(159, 18, 57, 0.18)";
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 44);
    ctx.stroke();
    ctx.restore();
  }

  function drawNothingOsDecorations(ctx, W, H, theme) {
    ctx.save();
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    for (let x = 36; x < W - 30; x += 26) {
      for (let y = 36; y < H - 30; y += 26) {
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(W - 58, 58, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.restore();
  }

  function drawCyberHudDecorations(ctx, W, H, theme) {
    ctx.save();
    ctx.strokeStyle = "rgba(0, 240, 255, 0.12)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 90) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 90) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2.5;
    const m = 28;
    const l = 40;
    ctx.beginPath();
    ctx.moveTo(m, m + l); ctx.lineTo(m, m); ctx.lineTo(m + l, m);
    ctx.moveTo(W - m - l, m); ctx.lineTo(W - m, m); ctx.lineTo(W - m, m + l);
    ctx.moveTo(m, H - m - l); ctx.lineTo(m, H - m); ctx.lineTo(m + l, H - m);
    ctx.moveTo(W - m - l, H - m); ctx.lineTo(W - m, H - m); ctx.lineTo(W - m, H - m - l);
    ctx.stroke();
    ctx.restore();
  }

  function drawMatisseDecorations(ctx, W, H, theme) {
    drawOrganicBlob(ctx, W * 0.14, H * 0.14, 150, 120, 0.7, "rgba(29, 78, 216, 0.14)", null);
    drawOrganicBlob(ctx, W * 0.88, H * 0.30, 140, 170, 2.2, "rgba(234, 88, 12, 0.15)", null);
    drawOrganicBlob(ctx, W * 0.22, H * 0.86, 170, 130, 4.1, "rgba(234, 179, 8, 0.18)", null);
  }

  function drawJadeFluidDecorations(ctx, W, H, theme) {
    drawSoftAuraOrb(ctx, W * 0.25, H * 0.22, 340, "#34D399", 0.22);
    drawSoftAuraOrb(ctx, W * 0.82, H * 0.76, 320, "#FBBF24", 0.14);
    drawOrganicBlob(ctx, W * 0.84, H * 0.18, 190, 150, 1.3, "rgba(52, 211, 153, 0.12)", "rgba(52, 211, 153, 0.26)");
    drawFlowingRibbon(ctx, W, H * 0.56, 34, 1.7, 0.9, "rgba(167, 243, 208, 0.20)", 1.6);
  }

  function drawVogueDecorations(ctx, W, H, theme) {
    ctx.save();
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);
    ctx.fillStyle = theme.accent;
    ctx.fillRect(26, 26, W - 52, 10);
    ctx.restore();
  }

  function drawHeaderAndFooter(ctx, W, H, report, options, theme, badgeRightText) {
    const isStory = H > 1600;
    const isSquare = H <= 1120;
    const padX = 68;
    const topY = isStory ? 112 : (isSquare ? 78 : 78);
    const bottomY = H - (isStory ? 154 : (isSquare ? 92 : 102));

    ctx.fillStyle = theme.muted;
    ctx.font = '600 19px "JetBrains Mono", monospace';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const isYearly = Boolean(report.isYearly || report.is_yearly);
    ctx.fillText(
      isYearly ? `◷ RETROSPECTIVA ANUAL · ${report.year}` : "MÁQUINA DO TEMPO · SPOTIFY",
      padX,
      topY + 18
    );

    const rightLabel = badgeRightText || report.edition_tag || `EDIÇÃO ${String(report.month_number).padStart(2, "0")}/${report.year}`;
    ctx.font = '600 17px "JetBrains Mono", monospace';
    const rw = Math.min(420, ctx.measureText(rightLabel).width + 28);
    fillRoundRect(ctx, W - padX - rw, topY, rw, 36, 999, theme.surface, theme.border);
    ctx.fillStyle = theme.accent;
    ctx.textAlign = "center";
    drawTruncatedText(ctx, rightLabel, W - padX - rw / 2, topY + 24, rw - 20, "center");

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

    const defaultHandle = (report.profile && report.profile.handle) || "@Antuness.matheus";
    const handle = (options.handle || defaultHandle).trim() || defaultHandle;
    ctx.fillStyle = theme.ink;
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(handle, padX, bottomY - 4);

    const customQuote = (options.customQuote || "").trim();
    const srcTag = customQuote
      ? customQuote.slice(0, 38)
      : (report.isDemo
        ? "MODO DEMONSTRAÇÃO"
        : `${(report.summary.personality_tag || "SPOTIFY").toUpperCase()}`);
    ctx.fillStyle = theme.muted;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.textAlign = "right";
    drawTruncatedText(ctx, srcTag, W - padX, bottomY + 3, 520, "right");

    // ==========================================================
    // ASSINATURA OFICIAL DO CRIADOR (Matheus Antunes · @Antuness.matheus)
    // Adaptada por Estética Visual
    // ==========================================================
    if (theme.aesthetic === "receipt" || theme.aesthetic === "boarding") {
      const bcW = isStory ? 340 : 280;
      const bcH = isStory ? 38 : 28;
      const bcX = (W - bcW) / 2;
      const bcY = bottomY + (isStory ? 18 : 10);
      drawBarcode(ctx, bcX, bcY, bcW, bcH, theme.ink, "@Antuness.matheus");
      ctx.font = isStory ? '700 13px "JetBrains Mono", monospace' : '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.muted;
      ctx.textAlign = "center";
      ctx.fillText(
        theme.aesthetic === "boarding"
          ? "▸ EMBARQUE: CRIADO POR MATHEUS ANTUNES"
          : "✦ EMISSÃO: CRIADO POR MATHEUS ANTUNES",
        W / 2,
        bcY + bcH + (isStory ? 24 : 18)
      );
    } else if (theme.aesthetic === "mixtape") {
      const badgeW = isStory ? 540 : 480;
      const badgeH = isStory ? 56 : 44;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 6, "#000000", theme.accent);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 15px "JetBrains Mono", monospace' : '700 13px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.accent;
      ctx.fillText("✦ GRAVADO POR MATHEUS ANTUNES · @Antuness.matheus", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "cyber") {
      const badgeW = isStory ? 540 : 480;
      const badgeH = isStory ? 56 : 44;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 4, "rgba(0, 20, 10, 0.9)", theme.accent);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.accent;
      ctx.fillText("[DEV_SYS: MATHEUS ANTUNES // IG: @Antuness.matheus]", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "festival") {
      const badgeW = isStory ? 560 : 490;
      const badgeH = isStory ? 56 : 44;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 10, theme.surface, theme.accent);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 13px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.accent;
      ctx.fillText("✦ ALL ACCESS VIP · CURADORIA: MATHEUS ANTUNES (@Antuness.matheus)", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "gazette") {
      const badgeW = isStory ? 540 : 480;
      const badgeH = isStory ? 56 : 44;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 0, theme.surface, theme.border);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "Georgia", serif' : '700 12px "Georgia", serif';
      ctx.fillStyle = theme.ink;
      ctx.fillText("✦ CRÔNICA EDITADA POR MATHEUS ANTUNES · @Antuness.matheus ✦", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "polaroid") {
      const badgeY = bottomY + (isStory ? 44 : 26);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? 'italic 700 20px "Georgia", serif' : 'italic 700 17px "Georgia", serif';
      ctx.fillStyle = theme.ink;
      ctx.fillText("Criado por Matheus Antunes · @Antuness.matheus", W / 2, badgeY);
    } else if (theme.aesthetic === "golddisc") {
      const badgeW = isStory ? 560 : 500;
      const badgeH = isStory ? 56 : 44;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 6, "#241D10", "#D4AF37");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = "#FACC15";
      ctx.fillText("★ CERTIFICADO POR MATHEUS ANTUNES · @Antuness.matheus ★", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "gameboy") {
      const badgeW = isStory ? 560 : 500;
      const badgeH = isStory ? 52 : 42;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 2, "#0F380F", "#0F380F");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = "#9BBC0F";
      ctx.fillText("PLAYER 1: MATHEUS ANTUNES · @Antuness.matheus", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "cinema") {
      const badgeW = isStory ? 560 : 500;
      const badgeH = isStory ? 54 : 42;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 8, "#261117", "#F59E0B");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = "#F59E0B";
      ctx.fillText("▣ DIREÇÃO: MATHEUS ANTUNES · IG @Antuness.matheus", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "y2k" || theme.aesthetic === "vhs" || theme.aesthetic === "tokyo" || theme.aesthetic === "disco" || theme.aesthetic === "tropical" || theme.aesthetic === "boreal") {
      const badgeW = isStory ? 560 : 500;
      const badgeH = isStory ? 54 : 42;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      const icons = { y2k: "◎", vhs: "▣", tokyo: "✿", disco: "◈", tropical: "❖", boreal: "✦" };
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 10, theme.surface2, theme.accent);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.accent;
      ctx.fillText(`${icons[theme.aesthetic]} MATHEUS ANTUNES · IG @Antuness.matheus`, W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "zine" || theme.aesthetic === "bauhaus") {
      const badgeW = isStory ? 560 : 500;
      const badgeH = isStory ? 52 : 42;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 0, theme.ink, theme.ink);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.bg;
      ctx.fillText("✦ DESIGN: MATHEUS ANTUNES · @Antuness.matheus", W / 2, badgeY + badgeH / 2);
    } else if (theme.aesthetic === "acidpop") {
      const badgeW = isStory ? 560 : 500;
      const badgeH = isStory ? 54 : 42;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 999, theme.accent, theme.accent);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '700 14px "JetBrains Mono", monospace' : '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = "#09090B";
      ctx.fillText("◈ CRIADO POR MATHEUS ANTUNES · @Antuness.matheus", W / 2, badgeY + badgeH / 2);
    } else {
      const badgeW = isStory ? 520 : 470;
      const badgeH = isStory ? 60 : 46;
      const badgeY = bottomY + (isStory ? 24 : 14);
      const badgeX = (W - badgeW) / 2;
      fillRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 12, theme.surface, theme.border);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = isStory ? '600 14px "JetBrains Mono", monospace' : '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = theme.muted;
      ctx.fillText("✦ CRIADO POR MATHEUS ANTUNES", W / 2, badgeY + (isStory ? 18 : 14));
      ctx.font = isStory ? '700 18px "Plus Jakarta Sans", sans-serif' : '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = theme.accent;
      ctx.fillText("Instagram: @Antuness.matheus", W / 2, badgeY + (isStory ? 41 : 32));
    }

    return {
      padX,
      innerW: W - padX * 2,
      contentTop: topY + (isSquare ? 68 : 76),
      contentBottom: bottomY - (isSquare ? 48 : 54),
      isStory,
      isSquare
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
    } else if (mode === "anual") {
      artists.slice(0, 5).forEach((a) => pushUrl(a.image));
      tracks.slice(0, 5).forEach((t) => pushUrl(t.album && t.album.image));
      (report.top_albums || []).slice(0, 5).forEach((al) => pushUrl(al.image));
    } else if (mode === "artistas") {
      artists.slice(0, 5).forEach((a) => pushUrl(a.image));
      (report.new_discoveries || []).slice(0, 4).forEach((d) => pushUrl(d.image));
    } else if (mode === "musicas") {
      tracks.slice(0, 5).forEach((t) => pushUrl(t.album && t.album.image));
      if (report.obsession) pushUrl(report.obsession.album_image);
    } else if (mode === "albuns") {
      (report.top_albums || []).slice(0, 6).forEach((al) => pushUrl(al.image));
    } else if (mode === "mosaico") {
      (report.top_albums || []).slice(0, 9).forEach((al) => pushUrl(al.image));
      tracks.slice(0, 9).forEach((t) => pushUrl(t.album && t.album.image));
      artists.slice(0, 9).forEach((a) => pushUrl(a.image));
    } else if (mode === "dna" || mode === "aura") {
      artists.slice(0, 3).forEach((a) => pushUrl(a.image));
      tracks.slice(0, 3).forEach((t) => pushUrl(t.album && t.album.image));
      (report.top_albums || []).slice(0, 3).forEach((al) => pushUrl(al.image));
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
    ctx.font = displayFont(isStory ? 76 : 60, 700);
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
      ctx.font = displayFont(valFontSize, 700);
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
      ctx.font = displayFont(isStory ? 30 : 25, 700);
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
    ctx.font = displayFont(isStory ? 86 : 68, 700);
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
      ctx.font = displayFont(fSize, 700);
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
    ctx.font = displayFont(isStory ? 72 : 58, 700);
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
      ctx.font = displayFont(isStory ? 44 : 36, 700);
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
    ctx.font = displayFont(isStory ? 72 : 58, 700);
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
    ctx.font = displayFont(isStory ? 54 : 42, 700);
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
      ctx.font = displayFont(isStory ? 38 : 32, 700);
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
    ctx.font = displayFont(isStory ? 72 : 58, 700);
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
      ctx.font = displayFont(isStory ? 44 : 36, 700);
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
      ctx.font = displayFont(isStory ? 44 : 36, 700);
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
      ctx.font = displayFont(isStory ? 44 : 36, 700);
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
      ctx.font = displayFont(isStory ? 36 : 30, 700);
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
    ctx.font = displayFont(isStory ? 70 : 54, 700);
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
      ctx.font = displayFont(isStory ? 38 : 30, 700);
      ctx.fillText(`${signMin}${formatNumber(delta.minutes_diff)} min (${signMin}${delta.minutes_pct}%)`, padX + 24, y + (isStory ? 96 : 82));
      ctx.fillStyle = theme.muted;
      ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${signPl}${formatNumber(delta.plays_diff)} reproduções · ${delta.new_artists_count} novos artistas`, padX + 24, y + (isStory ? 142 : 120));
    } else if ((report.top_genres || []).length > 0) {
      ctx.fillStyle = theme.accent2;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("GÊNEROS PREDOMINANTES", padX + 24, y + 38);
      ctx.fillStyle = theme.ink;
      ctx.font = displayFont(isStory ? 36 : 30, 700);
      ctx.fillText(report.top_genres.slice(0, 3).map((g) => g.label).join(" · "), padX + 24, y + (isStory ? 96 : 82));
      ctx.fillStyle = theme.muted;
      ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${report.summary.unique_artists} artistas e ${report.summary.unique_albums} álbuns analisados no seu Top`, padX + 24, y + (isStory ? 142 : 120));
    } else {
      ctx.fillStyle = theme.accent;
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText("MARCO INICIAL DO ACERVO", padX + 24, y + 38);
      ctx.fillStyle = theme.ink;
      ctx.font = displayFont(isStory ? 36 : 30, 700);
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
      ctx.font = displayFont(isStory ? 34 : 28, 700);
      const closeHeadline = report.hasExactCounts
        ? `${report.summary.total_hours} horas de música em ${report.summary.active_days} dias`
        : `${report.summary.unique_artists} artistas e ${report.summary.unique_tracks} faixas no radar`;
      drawTruncatedText(ctx, closeHeadline, padX + 24, y + 96, innerW - 48, "left");
      ctx.fillStyle = theme.muted;
      ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(report.summary.personality_tag, padX + 24, y + 140);
    }
  }

  function drawAlbunsSlide(ctx, W, H, report, options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory, isSquare } = box;
    const showMetrics = options.showMetrics !== false;
    const albums = (report.top_albums || []).slice(0, 5);
    let y = contentTop;

    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(`DISCOTECA DE ${report.short_label}`, padX, y + 14);
    y += 28;

    ctx.fillStyle = theme.ink;
    ctx.font = displayFont(isStory ? 72 : (isSquare ? 48 : 58), 700);
    ctx.fillText("Top 5 Álbuns", padX, y + (isStory ? 56 : (isSquare ? 38 : 46)));
    y += isStory ? 86 : (isSquare ? 56 : 68);

    if (!albums.length) {
      fillRoundRect(ctx, padX, y, innerW, 180, 18, theme.surface, theme.border);
      ctx.fillStyle = theme.muted;
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText("Sem álbuns destacados neste período.", padX + 28, y + 96);
      return;
    }

    const al1 = albums[0];
    const heroH = isStory ? 290 : (isSquare ? 186 : 220);
    const heroImg = isStory ? 226 : (isSquare ? 142 : 168);
    fillRoundRect(ctx, padX, y, innerW, heroH, 22, theme.surface2, theme.border);
    drawCoverOrMonogram(ctx, imgs.get(al1.image), padX + 26, y + (heroH - heroImg) / 2, heroImg, heroImg, 18, al1.name, theme, false);

    const htx = padX + 26 + heroImg + 26;
    const htw = innerW - (htx - padX) - 24;
    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent;
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText("◎ ÁLBUM Nº 1", htx, y + (isStory ? 62 : 44));

    ctx.fillStyle = theme.ink;
    ctx.font = displayFont(isStory ? 46 : (isSquare ? 32 : 38), 700);
    drawTruncatedText(ctx, al1.name || "—", htx, y + (isStory ? 122 : (isSquare ? 88 : 96)), htw, "left");

    ctx.fillStyle = theme.muted;
    ctx.font = `500 ${isStory ? 24 : 20}px "Plus Jakarta Sans", sans-serif`;
    drawTruncatedText(ctx, al1.artist_name || "Artista", htx, y + (isStory ? 164 : (isSquare ? 120 : 132)), htw, "left");

    ctx.fillStyle = theme.accent2;
    ctx.font = '600 19px "JetBrains Mono", monospace';
    const al1Metric = al1.plays && showMetrics
      ? `${formatNumber(al1.plays)} plays · ${formatNumber(al1.minutes || 0)} min`
      : (al1.unique_tracks ? `${al1.unique_tracks} faixas no seu Top` : "Disco mais ouvido");
    drawTruncatedText(ctx, al1Metric, htx, y + (isStory ? 212 : (isSquare ? 154 : 172)), htw, "left");

    y += heroH + (isStory ? 24 : 14);

    const restAlbums = albums.slice(1, 5);
    const restH = contentBottom - y;
    const gap = isStory ? 16 : 10;
    const rowH = Math.floor((restH - gap * 3) / 4);
    const thumb = Math.min(116, Math.max(54, rowH - 22));
    const maxPlays = Math.max(1, al1.plays || al1.unique_tracks || 1);

    restAlbums.forEach((al, idx) => {
      const ry = y + idx * (rowH + gap);
      fillRoundRect(ctx, padX, ry, innerW, rowH, 16, theme.surface, theme.border);

      ctx.fillStyle = theme.muted;
      ctx.font = displayFont(isStory ? 38 : (isSquare ? 26 : 32), 700);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`0${idx + 2}`, padX + 48, ry + rowH / 2);

      const ix = padX + 92;
      drawCoverOrMonogram(ctx, imgs.get(al.image), ix, ry + (rowH - thumb) / 2, thumb, thumb, 12, al.name, theme, false);

      const tx = ix + thumb + 20;
      const tw = innerW - (tx - padX) - 24;
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = theme.ink;
      ctx.font = `700 ${isStory ? 28 : (isSquare ? 21 : 24)}px "Plus Jakarta Sans", sans-serif`;
      drawTruncatedText(ctx, al.name, tx, ry + rowH * 0.42, tw, "left");

      ctx.fillStyle = theme.muted;
      ctx.font = `500 ${isStory ? 20 : 17}px "Plus Jakarta Sans", sans-serif`;
      const metric = al.plays && showMetrics
        ? `${al.artist_name} · ${formatNumber(al.plays)} plays`
        : `${al.artist_name}${al.unique_tracks ? ` · ${al.unique_tracks} faixas` : ""}`;
      drawTruncatedText(ctx, metric, tx, ry + rowH * 0.72, tw, "left");

      if (!isSquare) {
        const barW = Math.min(240, tw * 0.42);
        const barY = ry + rowH * 0.84;
        const val = al.plays || al.unique_tracks || (4 - idx);
        fillRoundRect(ctx, tx, barY, barW, 6, 999, theme.bg, null);
        fillRoundRect(ctx, tx, barY, Math.max(18, (val / maxPlays) * barW), 6, 999, theme.accent, null);
      }
    });
  }

  function drawMosaicoSlide(ctx, W, H, report, options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory, isSquare } = box;
    let y = contentTop;

    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(`MOSAICO 3×3 · ${report.short_label}`, padX, y + 14);
    y += 28;

    ctx.fillStyle = theme.ink;
    ctx.font = displayFont(isStory ? 66 : (isSquare ? 42 : 52), 700);
    drawTruncatedText(ctx, report.label || "Mosaico Musical", padX, y + (isStory ? 50 : (isSquare ? 34 : 42)), innerW, "left");
    y += isStory ? 74 : (isSquare ? 46 : 58);

    // Coleta até 9 capas únicas de álbuns / faixas / artistas
    const seen = new Set();
    const tiles = [];
    const pushItem = (imgUrl, title, subtitle) => {
      const key = imgUrl || `${title}::${subtitle}`;
      if (!title || seen.has(key) || tiles.length >= 9) return;
      seen.add(key);
      tiles.push({ imgUrl, title, subtitle: subtitle || "" });
    };

    (report.top_albums || []).forEach((al) => pushItem(al.image, al.name, al.artist_name));
    (report.top_tracks || []).forEach((t) => pushItem(t.album && t.album.image, t.name, t.artist_names));
    (report.top_artists || []).forEach((a) => pushItem(a.image, a.name, "Artista"));

    const availH = contentBottom - y - (isStory ? 170 : 0);
    const gridSize = Math.min(innerW, availH);
    const startX = (W - gridSize) / 2;
    const gap = isSquare ? 10 : 14;
    const cellSize = Math.floor((gridSize - gap * 2) / 3);

    for (let idx = 0; idx < 9; idx++) {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = startX + col * (cellSize + gap);
      const cy = y + row * (cellSize + gap);
      const tile = tiles[idx];
      const img = tile ? imgs.get(tile.imgUrl) : null;

      drawCoverOrMonogram(ctx, img, x, cy, cellSize, cellSize, 14, tile ? tile.title : `#${idx + 1}`, theme, false);

      if (tile) {
        ctx.save();
        roundRectPath(ctx, x, cy, cellSize, cellSize, 14);
        ctx.clip();
        const grad = ctx.createLinearGradient(x, cy + cellSize - 68, x, cy + cellSize);
        grad.addColorStop(0, "rgba(0,0,0,0)");
        grad.addColorStop(1, "rgba(0,0,0,0.82)");
        ctx.fillStyle = grad;
        ctx.fillRect(x, cy + cellSize - 68, cellSize, 68);

        ctx.fillStyle = "#FFFFFF";
        ctx.font = `700 ${isSquare ? 14 : 16}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        drawTruncatedText(ctx, `#${idx + 1} ${tile.title}`, x + 12, cy + cellSize - 10, cellSize - 24, "left");
        ctx.restore();
      }
    }

    if (isStory) {
      const footY = y + gridSize + 28;
      const footH = Math.max(120, contentBottom - footY);
      fillRoundRect(ctx, padX, footY, innerW, footH, 18, theme.surface, theme.border);
      const a1 = (report.top_artists || [])[0];
      const t1 = (report.top_tracks || [])[0];
      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent2;
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillText("DESTAQUES DA COLAGEM", padX + 24, footY + 38);
      ctx.fillStyle = theme.ink;
      ctx.font = displayFont(26, 700);
      const line1 = `Artista #1: ${a1 ? a1.name : "—"}  ·  Hit #1: ${t1 ? t1.name : "—"}`;
      drawTruncatedText(ctx, line1, padX + 24, footY + 84, innerW - 48, "left");
      ctx.fillStyle = theme.muted;
      ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
      const quote = (options.customQuote || "").trim() || report.summary.personality_subtitle;
      drawTruncatedText(ctx, quote, padX + 24, footY + 120, innerW - 48, "left");
    }
  }

  function drawDnaSlide(ctx, W, H, report, options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory, isSquare } = box;
    const showMetrics = options.showMetrics !== false;
    let y = contentTop;

    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(report.isAllTime ? `★ HALL DA FAMA · ${report.short_label || "ACERVO"}` : `DNA MUSICAL · ${report.short_label}`, padX, y + 14);
    y += 28;

    ctx.fillStyle = theme.ink;
    ctx.font = displayFont(isStory ? 66 : (isSquare ? 42 : 52), 700);
    drawTruncatedText(ctx, report.isAllTime ? "Meu Hall da Fama" : "DNA & Conquistas", padX, y + (isStory ? 50 : (isSquare ? 34 : 42)), innerW, "left");
    y += isStory ? 76 : (isSquare ? 48 : 60);

    // Trindade #1: Artista, Música, Álbum
    const a1 = (report.top_artists || [])[0] || {};
    const t1 = (report.top_tracks || [])[0] || {};
    const al1 = (report.top_albums || [])[0] || {};
    const triGap = 14;
    const triW = (innerW - triGap * 2) / 3;
    const triImg = isStory ? 210 : (isSquare ? 132 : 164);
    const triH = triImg + (isStory ? 124 : 96);

    [
      {
        tag: "♛ ARTISTA #1",
        name: a1.name || "—",
        sub: a1.plays && showMetrics ? `${formatNumber(a1.plays)} plays` : "Líder absoluto",
        img: a1.image,
        circle: true
      },
      {
        tag: "♪ MÚSICA #1",
        name: t1.name || "—",
        sub: t1.plays && showMetrics ? `${formatNumber(t1.plays)}x no repeat` : (t1.artist_names || "Hino"),
        img: t1.album && t1.album.image,
        circle: false
      },
      {
        tag: "◎ ÁLBUM #1",
        name: al1.name || "—",
        sub: al1.plays && showMetrics ? `${formatNumber(al1.plays)} plays` : (al1.artist_name || "Disco #1"),
        img: al1.image,
        circle: false
      }
    ].forEach((card, idx) => {
      const cx = padX + idx * (triW + triGap);
      fillRoundRect(ctx, cx, y, triW, triH, 18, theme.surface2, theme.border);
      ctx.textAlign = "center";
      ctx.fillStyle = theme.accent;
      ctx.font = '700 14px "JetBrains Mono", monospace';
      ctx.fillText(card.tag, cx + triW / 2, y + 26);

      const ix = cx + (triW - triImg) / 2;
      drawCoverOrMonogram(ctx, imgs.get(card.img), ix, y + 40, triImg, triImg, 14, card.name, theme, card.circle);

      ctx.fillStyle = theme.ink;
      ctx.font = displayFont(isStory ? 22 : 18, 700);
      drawTruncatedText(ctx, card.name, cx + triW / 2, y + 40 + triImg + 30, triW - 20, "center");

      ctx.fillStyle = theme.muted;
      ctx.font = '600 15px "JetBrains Mono", monospace';
      drawTruncatedText(ctx, card.sub, cx + triW / 2, y + 40 + triImg + 56, triW - 20, "center");
    });

    y += triH + (isStory ? 24 : 14);

    // Conquistas (Badges 2x3 ou 2x2)
    function computeFallbackAchievements(rep) {
      const s = rep.summary || {};
      const a1Obj = (rep.top_artists || [])[0] || {};
      const pd = s.peak_day || {};
      const ph = s.peak_hour || {};
      const dom = (s.periods && s.periods[s.dominant_period]) || { label: "Noite", pct: 0 };
      return [
        {
          icon: "⏱",
          title: "Tempo de Som",
          value: `${formatNumber(s.total_minutes || 0)} min`,
          desc: `${s.total_hours || 0}h · ${formatNumber(s.total_plays || 0)} plays`,
          tier: (s.total_minutes || 0) >= 3000 ? "gold" : "green"
        },
        {
          icon: "♛",
          title: "Reinado #1",
          value: a1Obj.name || "—",
          desc: a1Obj.plays ? `${formatNumber(a1Obj.plays)} plays · ${formatNumber(a1Obj.minutes || 0)} min` : "Líder absoluto",
          tier: "gold"
        },
        {
          icon: "▲",
          title: "Sequência Ativa",
          value: `${s.longest_streak_days || 0} dias seguidos`,
          desc: `${s.active_days || 0} dias ouvindo no período`,
          tier: (s.longest_streak_days || 0) >= 14 ? "gold" : "green"
        },
        {
          icon: "⌖",
          title: "Catálogo Explorado",
          value: `${formatNumber(s.unique_artists || 0)} artistas`,
          desc: `${formatNumber(s.unique_tracks || 0)} faixas · ${formatNumber(s.unique_albums || 0)} álbuns`,
          tier: "green"
        },
        {
          icon: "◈",
          title: "Dia Recorde",
          value: pd.minutes ? `${formatNumber(pd.minutes)} min` : "—",
          desc: pd.plays ? `${formatNumber(pd.plays)} plays (${pd.weekday_label || ""})` : "Ritmo constante",
          tier: (pd.minutes || 0) >= 240 ? "gold" : "green"
        },
        {
          icon: "☾",
          title: "Turno Dominante",
          value: dom.label || "Noite",
          desc: `${dom.pct || 0}% das plays · pico ${ph.label || "00h"}`,
          tier: "green"
        }
      ];
    }

    const achievements = (report.achievements && report.achievements.length)
      ? report.achievements
      : computeFallbackAchievements(report);

    const showBadges = achievements.slice(0, isStory ? 6 : 4);
    const cols = 2;
    const rows = Math.ceil(showBadges.length / cols) || 1;
    const bGap = isStory ? 16 : 12;
    const bW = (innerW - bGap) / 2;
    const remH = contentBottom - y - (isStory ? 132 : 0);
    const bH = Math.min(isStory ? 166 : 122, Math.floor((remH - bGap * (rows - 1)) / rows));

    showBadges.forEach((b, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = padX + col * (bW + bGap);
      const by = y + row * (bH + bGap);
      fillRoundRect(ctx, bx, by, bW, bH, 16, theme.surface, theme.border);

      ctx.textAlign = "left";
      ctx.fillStyle = b.tier === "gold" ? theme.accent2 : theme.accent;
      ctx.font = '700 15px "JetBrains Mono", monospace';
      drawTruncatedText(ctx, `${b.icon} ${b.title.toUpperCase()}`, bx + 20, by + 34, bW - 40, "left");

      ctx.fillStyle = theme.ink;
      ctx.font = displayFont(isStory ? 30 : 24, 700);
      drawTruncatedText(ctx, b.value, bx + 20, by + (isStory ? 84 : 68), bW - 40, "left");

      if (bH >= 100) {
        ctx.fillStyle = theme.muted;
        ctx.font = `500 ${isStory ? 18 : 15}px "Plus Jakarta Sans", sans-serif`;
        drawTruncatedText(ctx, b.desc, bx + 20, by + (isStory ? 124 : 98), bW - 40, "left");
      }
    });

    if (isStory) {
      const fy = contentBottom - 110;
      fillRoundRect(ctx, padX, fy, innerW, 102, 18, theme.surface2, theme.border);
      ctx.textAlign = "left";
      ctx.fillStyle = theme.accent;
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.fillText("PERFIL SONORO", padX + 24, fy + 36);
      ctx.fillStyle = theme.ink;
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      const quote = (options.customQuote || "").trim() || report.summary.personality_subtitle;
      drawTruncatedText(ctx, quote, padX + 24, fy + 76, innerW - 48, "left");
    }
  }

  function drawAuraSlide(ctx, W, H, report, options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory, isSquare } = box;
    const showMetrics = options.showMetrics !== false;
    const isAllTime = Boolean(report.isAllTime || report.is_all_time);
    const s = report.summary || {};
    const a1 = (report.top_artists || [])[0] || {};
    const t1 = (report.top_tracks || [])[0] || {};
    const al1 = (report.top_albums || [])[0] || {};
    let y = contentTop;

    // Cabeçalho poético centralizado
    ctx.textAlign = "center";
    ctx.fillStyle = theme.accent;
    ctx.font = '600 17px "JetBrains Mono", monospace';
    ctx.fillText(
      `✦ AURA SONORA · ${report.short_label || "ACERVO"} ✦`,
      W / 2,
      y + 14
    );
    y += 30;

    ctx.fillStyle = theme.ink;
    ctx.font = displayFont(isStory ? 62 : (isSquare ? 40 : 48), 700);
    drawTruncatedText(
      ctx,
      s.personality_tag || "Sua Aura Musical",
      W / 2,
      y + (isStory ? 46 : (isSquare ? 32 : 38)),
      innerW,
      "center"
    );
    y += isStory ? 68 : (isSquare ? 46 : 54);

    // Grande Orbe de Aura Orgânica concêntrica no centro
    const auraPalette = theme.auraColors || [theme.accent, theme.accent2, theme.accent];
    const orbR = isStory ? 265 : (isSquare ? 156 : 196);
    const orbCx = W / 2;
    const orbCy = y + orbR + (isStory ? 24 : 10);

    // Camadas suaves difusas de aura
    drawSoftAuraOrb(ctx, orbCx - orbR * 0.28, orbCy - orbR * 0.14, orbR * 1.18, auraPalette[0], 0.52);
    drawSoftAuraOrb(ctx, orbCx + orbR * 0.28, orbCy + orbR * 0.10, orbR * 1.08, auraPalette[1], 0.46);
    drawSoftAuraOrb(ctx, orbCx, orbCy + orbR * 0.22, orbR * 0.95, auraPalette[2] || auraPalette[0], 0.40);

    // Anel orgânico fino orbitando o orbe
    drawOrganicBlob(ctx, orbCx, orbCy, orbR * 0.88, orbR * 0.84, 1.8, null, theme.border);
    drawSparkleStar(ctx, orbCx - orbR * 0.82, orbCy - orbR * 0.52, 16, theme.accent);
    drawSparkleStar(ctx, orbCx + orbR * 0.84, orbCy + orbR * 0.46, 13, theme.accent2);

    // Capa principal em arco/pebble no centro do orbe
    const coverSize = isStory ? 270 : (isSquare ? 174 : 210);
    const coverX = orbCx - coverSize / 2;
    const coverY = orbCy - coverSize / 2;
    ctx.save();
    drawArchPath(ctx, coverX, coverY, coverSize, coverSize, 26);
    ctx.clip();
    const heroImg = imgs.get(a1.image) || imgs.get(al1.image) || imgs.get(t1.album && t1.album.image);
    if (heroImg && heroImg.width > 0) {
      const sc = Math.max(coverSize / heroImg.width, coverSize / heroImg.height);
      const dw = heroImg.width * sc;
      const dh = heroImg.height * sc;
      ctx.drawImage(heroImg, coverX + (coverSize - dw) / 2, coverY + (coverSize - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = theme.surface2;
      ctx.fillRect(coverX, coverY, coverSize, coverSize);
    }
    ctx.restore();
    ctx.save();
    drawArchPath(ctx, coverX, coverY, coverSize, coverSize, 26);
    ctx.strokeStyle = theme.isLight ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.38)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    // Pílulas de energia / turno logo abaixo do orbe
    let curY = orbCy + orbR + (isStory ? 24 : 10);
    const domPeriod = (s.periods && s.periods[s.dominant_period]) || { label: "Noite", pct: 0 };
    const topGenre = ((report.top_genres || [])[0] && report.top_genres[0].label) || "Som Autoral";
    const pills = [
      `✦ ${domPeriod.label} (${domPeriod.pct}%)`,
      `✦ ${topGenre}`,
      showMetrics ? `✦ ${s.total_hours || 0}h ouvidas` : `✦ ${formatNumber(s.unique_artists || 0)} artistas`
    ];
    const pGap = 12;
    const pW = (innerW - pGap * 2) / 3;
    const pH = isSquare ? 40 : 46;
    pills.forEach((txt, idx) => {
      const px = padX + idx * (pW + pGap);
      fillRoundRect(ctx, px, curY, pW, pH, 999, theme.surface, theme.border);
      ctx.fillStyle = theme.ink;
      ctx.font = '600 15px "JetBrains Mono", monospace';
      drawTruncatedText(ctx, txt, px + pW / 2, curY + pH / 2 + 1, pW - 22, "center");
    });

    curY += pH + (isStory ? 24 : 14);

    // Trindade Orgânica (Artista #1, Música #1, Álbum #1) em 3 cards fluidos
    const triGap = 14;
    const triW = (innerW - triGap * 2) / 3;
    const triH = isStory ? 210 : (isSquare ? 128 : 158);
    const cards = [
      { k: "ARTISTA #1", v: a1.name || "—", sub: a1.plays && showMetrics ? `${formatNumber(a1.plays)} plays` : "Energia líder", img: a1.image },
      { k: "HINO #1", v: t1.name || "—", sub: t1.artist_names || "No repeat", img: t1.album && t1.album.image },
      { k: "ÁLBUM #1", v: al1.name || "—", sub: al1.artist_name || "Disco guia", img: al1.image }
    ];
    cards.forEach((c, idx) => {
      const cx = padX + idx * (triW + triGap);
      fillRoundRect(ctx, cx, curY, triW, triH, 28, theme.surface, theme.border);
      const miniSz = isStory ? 66 : (isSquare ? 44 : 52);
      drawCoverOrMonogram(ctx, imgs.get(c.img), cx + (triW - miniSz) / 2, curY + 14, miniSz, miniSz, miniSz / 2, c.v, theme, true);
      ctx.fillStyle = theme.accent;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      drawTruncatedText(ctx, c.k, cx + triW / 2, curY + 14 + miniSz + 22, triW - 20, "center");
      ctx.fillStyle = theme.ink;
      ctx.font = displayFont(isStory ? 22 : (isSquare ? 16 : 18), 700);
      drawTruncatedText(ctx, c.v, cx + triW / 2, curY + 14 + miniSz + (isStory ? 54 : 44), triW - 22, "center");
      if (!isSquare) {
        ctx.fillStyle = theme.muted;
        ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
        drawTruncatedText(ctx, c.sub, cx + triW / 2, curY + 14 + miniSz + (isStory ? 82 : 68), triW - 22, "center");
      }
    });

    // Cartão poético + mini KPIs no rodapé (Story)
    if (isStory) {
      curY += triH + 22;
      const boxH = Math.max(180, contentBottom - curY - 12);
      fillRoundRect(ctx, padX, curY, innerW, boxH, 34, theme.surface2, theme.border);
      ctx.textAlign = "center";
      ctx.fillStyle = theme.accent;
      ctx.font = '700 15px "JetBrains Mono", monospace';
      ctx.fillText("✦ ESSÊNCIA SONORA ✦", W / 2, curY + 38);

      const quote = (options.customQuote || "").trim() || `“${s.personality_subtitle || "Música que acompanha cada fase."}”`;
      ctx.fillStyle = theme.ink;
      ctx.font = displayFont(25, 600);
      const words = quote.split(/\s+/);
      const lines = [];
      let line = "";
      for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > innerW - 92 && line) {
          lines.push(line);
          line = w;
          if (lines.length === 2) break;
        } else {
          line = test;
        }
      }
      if (line && lines.length < 3) lines.push(line);
      const lineStartY = curY + 84;
      lines.forEach((ln, idx) => {
        drawTruncatedText(ctx, ln, W / 2, lineStartY + idx * 36, innerW - 84, "center");
      });

      // Linha divisória suave + 3 mini métricas equilibradas
      const statY = curY + boxH - 64;
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padX + 44, statY - 26);
      ctx.lineTo(padX + innerW - 44, statY - 26);
      ctx.stroke();

      const miniStats = [
        { k: "MINUTOS", v: formatNumber(s.total_minutes || 0) },
        { k: "PLAYS REAIS", v: formatNumber(s.total_plays || 0) },
        { k: "ARTISTAS", v: formatNumber(s.unique_artists || 0) }
      ];
      const segW = innerW / 3;
      miniStats.forEach((st, idx) => {
        const sx = padX + segW * idx + segW / 2;
        ctx.fillStyle = theme.ink;
        ctx.font = displayFont(28, 700);
        ctx.fillText(st.v, sx, statY + 2);
        ctx.fillStyle = theme.muted;
        ctx.font = '600 12px "JetBrains Mono", monospace';
        ctx.fillText(st.k, sx, statY + 26);
      });
    }
  }

  function drawPostFinishOverlay(ctx, W, H, theme, finish) {
    if (finish === "sparkle") {
      drawSoftAuraOrb(ctx, W * 0.14, H * 0.18, W * 0.34, theme.accent, 0.16);
      drawSoftAuraOrb(ctx, W * 0.88, H * 0.78, W * 0.36, theme.accent2, 0.16);
      drawSparkleStar(ctx, 84, 150, 16, theme.accent);
      drawSparkleStar(ctx, W - 86, 200, 12, theme.accent2);
      drawSparkleStar(ctx, W - 92, H - 210, 18, theme.accent);
      drawSparkleStar(ctx, 98, H - 245, 11, theme.accent2);
    } else if (finish === "grain") {
      drawFilmGrainOverlay(ctx, W, H, Boolean(theme.isLight));
    }
  }

  function drawAnualSlide(ctx, W, H, report, options, theme, imgs, box) {
    const { padX, innerW, contentTop, contentBottom, isStory, isSquare } = box;
    const s = report.summary || {};
    const showMetrics = options.showMetrics !== false;
    const artists = (report.top_artists || []).slice(0, 5);
    const tracks = (report.top_tracks || []).slice(0, 5);
    const albums = (report.top_albums || []).slice(0, 5);
    const yrLabel = report.isAllTime || report.is_all_time
      ? (report.short_label || String(report.year || new Date().getFullYear()))
      : String(report.year || new Date().getFullYear());

    let y = contentTop + (isStory ? 4 : 0);

    // Kicker + Título Anual (truncado dentro de innerW)
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.fillStyle = theme.accent;
    ctx.font = `700 ${isSquare ? 15 : 17}px "JetBrains Mono", monospace`;
    drawTruncatedText(ctx, `◷ RETROSPECTIVA ${yrLabel} · RESUMO OFICIAL`, padX, y + 14, innerW, "left");
    y += isSquare ? 24 : 28;

    ctx.fillStyle = theme.ink;
    const titleSize = isSquare ? 42 : (isStory ? 58 : 48);
    ctx.font = displayFont(titleSize, 700);
    drawTruncatedText(ctx, `Meu Ano em Música · ${yrLabel}`, padX, y + titleSize * 0.78, innerW, "left");
    y += titleSize + (isStory ? 18 : 12);

    // 4 KPIs em 1 linha compacta
    const kpiGap = 12;
    const kpiW = (innerW - kpiGap * 3) / 4;
    const kpiH = isStory ? 92 : (isSquare ? 72 : 80);
    const kpis = [
      { label: "HORAS", val: `${s.total_hours || 0}h` },
      { label: "PLAYS", val: formatNumber(s.total_plays || 0) },
      { label: "ARTISTAS", val: formatNumber(s.unique_artists || 0) },
      { label: "SEQUÊNCIA", val: `${s.longest_streak_days || 0}d` }
    ];

    kpis.forEach((k, idx) => {
      const kx = padX + idx * (kpiW + kpiGap);
      fillRoundRect(ctx, kx, y, kpiW, kpiH, 16, theme.surface, theme.border);
      ctx.fillStyle = theme.muted;
      ctx.font = `600 ${isSquare ? 12 : 14}px "JetBrains Mono", monospace`;
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      drawTruncatedText(ctx, k.label, kx + 14, y + (isSquare ? 24 : 28), kpiW - 28, "left");
      ctx.fillStyle = idx === 0 ? theme.accent : theme.ink;
      const valSize = k.val.length > 6 ? (isSquare ? 22 : 26) : (isSquare ? 26 : 32);
      ctx.font = displayFont(valSize, 700);
      drawTruncatedText(ctx, k.val, kx + 14, y + (isSquare ? 56 : 68), kpiW - 28, "left");
    });

    y += kpiH + (isStory ? 18 : 12);

    // Espaço restante dividido em 2 blocos:
    // Bloco 1 (superior): Top 5 Artistas | Top 5 Músicas (lado a lado)
    // Bloco 2 (inferior): Top 5 Álbuns (largura total com capa + artista + plays)
    const availH = Math.max(240, contentBottom - y);
    const blockGap = isStory ? 16 : 12;
    const topPanelH = Math.floor((availH - blockGap) * 0.52);
    const bottomPanelH = availH - blockGap - topPanelH;

    const colGap = 16;
    const colW = (innerW - colGap) / 2;
    const cols = [
      {
        title: "♛ TOP 5 ARTISTAS",
        items: artists.map((a, idx) => ({
          rank: idx + 1,
          name: a.name || "—",
          sub: showMetrics ? `${formatNumber(a.plays || 0)} plays` : ((a.genres && a.genres[0]) || "Artista"),
          imgUrl: a.image,
          circle: true
        }))
      },
      {
        title: "♪ TOP 5 MÚSICAS",
        items: tracks.map((t, idx) => ({
          rank: idx + 1,
          name: t.name || "—",
          sub: showMetrics ? `${formatNumber(t.plays || 0)}x · ${t.artist_names || ""}` : (t.artist_names || "—"),
          imgUrl: t.album && t.album.image,
          circle: false
        }))
      }
    ];

    cols.forEach((col, cIdx) => {
      const cx = padX + cIdx * (colW + colGap);
      fillRoundRect(ctx, cx, y, colW, topPanelH, 18, theme.surface, theme.border);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = theme.accent2;
      ctx.font = `700 ${isSquare ? 14 : 16}px "JetBrains Mono", monospace`;
      drawTruncatedText(ctx, col.title, cx + 18, y + (isSquare ? 26 : 32), colW - 36, "left");

      const headerOffset = isSquare ? 36 : 46;
      const listH = topPanelH - headerOffset - 10;
      const rowH = Math.floor(listH / 5);
      const thumb = Math.min(54, Math.max(30, rowH - 12));

      col.items.forEach((item, rIdx) => {
        const ry = y + headerOffset + rIdx * rowH;
        const midY = ry + rowH / 2;

        ctx.textAlign = "left";
        ctx.fillStyle = rIdx === 0 ? theme.accent : theme.muted;
        ctx.font = `700 ${isSquare ? 15 : 18}px "JetBrains Mono", monospace`;
        ctx.textBaseline = "middle";
        ctx.fillText(`${item.rank}`, cx + 18, midY);

        const imgX = cx + 44;
        drawCoverOrMonogram(ctx, imgs.get(item.imgUrl), imgX, midY - thumb / 2, thumb, thumb, 8, item.name, theme, item.circle);

        const textX = imgX + thumb + 12;
        const textMaxW = colW - (44 + thumb + 28);
        ctx.fillStyle = theme.ink;
        ctx.font = `600 ${isStory ? 19 : (isSquare ? 14 : 16)}px "Plus Jakarta Sans", sans-serif`;
        ctx.textBaseline = "alphabetic";
        drawTruncatedText(ctx, item.name, textX, midY - 2, textMaxW, "left");

        ctx.fillStyle = theme.muted;
        ctx.font = `500 ${isStory ? 15 : (isSquare ? 12 : 13)}px "Plus Jakarta Sans", sans-serif`;
        drawTruncatedText(ctx, item.sub, textX, midY + (isSquare ? 14 : 18), textMaxW, "left");
      });
    });

    // Bloco Inferior: Top 5 Álbuns com imagem do lado
    const albY = y + topPanelH + blockGap;
    fillRoundRect(ctx, padX, albY, innerW, bottomPanelH, 18, theme.surface, theme.border);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = theme.accent2;
    ctx.font = `700 ${isSquare ? 14 : 16}px "JetBrains Mono", monospace`;
    drawTruncatedText(ctx, "◎ TOP 5 ÁLBUNS", padX + 20, albY + (isSquare ? 26 : 32), innerW - 40, "left");

    const albHeaderOffset = isSquare ? 36 : 46;
    const albListH = bottomPanelH - albHeaderOffset - 10;
    const albRowH = Math.floor(albListH / 5);
    const albThumb = Math.min(56, Math.max(30, albRowH - 12));

    albums.forEach((al, idx) => {
      const ry = albY + albHeaderOffset + idx * albRowH;
      const midY = ry + albRowH / 2;

      ctx.textAlign = "left";
      ctx.fillStyle = idx === 0 ? theme.accent : theme.muted;
      ctx.font = `700 ${isSquare ? 15 : 19}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "middle";
      ctx.fillText(`${idx + 1}`, padX + 20, midY);

      const imgX = padX + 50;
      drawCoverOrMonogram(ctx, imgs.get(al.image), imgX, midY - albThumb / 2, albThumb, albThumb, 8, al.name || "Álbum", theme, false);

      const rightLabel = showMetrics ? `${formatNumber(al.plays || 0)} plays` : "";
      ctx.font = `600 ${isSquare ? 13 : 16}px "JetBrains Mono", monospace`;
      const rightW = rightLabel ? ctx.measureText(rightLabel).width + 20 : 0;

      const textX = imgX + albThumb + 14;
      const textMaxW = innerW - (50 + albThumb + 34 + rightW);

      ctx.fillStyle = theme.ink;
      ctx.font = `600 ${isStory ? 20 : (isSquare ? 14 : 17)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textBaseline = "alphabetic";
      drawTruncatedText(ctx, al.name || "—", textX, midY - 2, textMaxW, "left");

      ctx.fillStyle = theme.muted;
      ctx.font = `500 ${isStory ? 15 : (isSquare ? 12 : 14)}px "Plus Jakarta Sans", sans-serif`;
      drawTruncatedText(ctx, al.artist_name || "—", textX, midY + (isSquare ? 14 : 18), textMaxW, "left");

      if (rightLabel) {
        ctx.fillStyle = idx === 0 ? theme.accent : theme.muted;
        ctx.font = `600 ${isSquare ? 13 : 16}px "JetBrains Mono", monospace`;
        ctx.textBaseline = "middle";
        ctx.textAlign = "right";
        ctx.fillText(rightLabel, padX + innerW - 20, midY);
      }
    });
  }

  async function renderInstagramCanvas(canvas, report, options) {
    await ensureFontsReady();

    const format = options.format === "feed" ? "feed" : (options.format === "playlist" ? "playlist" : "story");
    const mode = options.mode || "poster";
    const theme = THEMES[options.theme] || THEMES.prensa;
    const W = 1080;
    const H = format === "feed" ? 1350 : (format === "playlist" ? 1080 : 1920);

    activeRenderStyle = {
      cardShape: options.cardShape || "default",
      fontStyle: options.fontStyle || "editorial",
      finish: options.finish || "clean",
      isLight: Boolean(theme.isLight),
      theme
    };

    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;

    const urls = collectUrlsForSlide(report, mode);
    const imgs = await preloadImages(urls);

    const ctx = canvas.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.globalAlpha = 1;
    ctx.filter = "none";
    ctx.setLineDash([]);
    const themeId = options.theme || "prensa";
    if (global.SpotifyStudioThemes && global.SpotifyStudioThemes.has(themeId)) {
      global.SpotifyStudioThemes.render(themeId, ctx, W, H, report, { ...options, mode }, theme, imgs);
      drawPostFinishOverlay(ctx, W, H, theme, activeRenderStyle.finish);
      return canvas;
    }

    drawBackground(ctx, W, H, theme);
    const box = drawHeaderAndFooter(ctx, W, H, report, options, theme, options.badgeRightText);

    if (mode === "capa") {
      drawCapaSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "anual") {
      drawAnualSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "aura") {
      drawAuraSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "artistas") {
      drawArtistasSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "musicas") {
      drawMusicasSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "albuns") {
      drawAlbunsSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "mosaico") {
      drawMosaicoSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "dna") {
      drawDnaSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "ritmo") {
      drawRitmoSlide(ctx, W, H, report, options, theme, imgs, box);
    } else if (mode === "resumo") {
      drawResumoSlide(ctx, W, H, report, options, theme, imgs, box);
    } else {
      drawPosterSlide(ctx, W, H, report, options, theme, imgs, box);
    }

    drawPostFinishOverlay(ctx, W, H, theme, activeRenderStyle.finish);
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
    return renderInstagramCanvas(canvas, report, {
      ...options,
      format: options.format || "playlist",
      mode: "mosaico"
    });
  }

  const CAROUSEL_SLIDES = [
    { key: "capa", label: "01_capa", title: "SLIDE 01/06" },
    { key: "artistas", label: "02_artistas", title: "SLIDE 02/06" },
    { key: "musicas", label: "03_musicas", title: "SLIDE 03/06" },
    { key: "albuns", label: "04_albuns", title: "SLIDE 04/06" },
    { key: "ritmo", label: "05_ritmo", title: "SLIDE 05/06" },
    { key: "dna", label: "06_dna", title: "SLIDE 06/06" }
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
