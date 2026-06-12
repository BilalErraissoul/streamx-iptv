/** Local HQ images — /public/images */

export const images = {
  heroBg: "/images/exclusive/world-cup-final.jpg",
  heroScreen: "/images/hero-screen.jpg",
  worldCup: "/images/exclusive/world-cup-2026.jpg",
  sports: "/images/exclusive/champions-league.jpg",
  movies: "/images/exclusive/trending-movies.jpg",
  series: "/images/exclusive/series-binge.jpg",
  smartTv: "/images/smart-tv.jpg",
  firestick: "/images/firestick.jpg",
  mobile: "/images/mobile.jpg",
  ctaBg: "/images/exclusive/cinema-premiere.jpg",
  arena: "/images/exclusive/nba-finals.jpg",
  cinema: "/images/exclusive/blockbuster-2026.jpg",
  stadium: "/images/exclusive/world-cup-final.jpg",
  concert: "/images/concert.jpg",
  kids: "/images/kids.jpg",
  documentary: "/images/documentary.jpg",
} as const;

/** Hot & exclusive — drives impulse buys */
export const trendingExclusive = [
  {
    title: "FIFA World Cup 2026",
    subtitle: "Every match · Every nation · Full 4K",
    image: "/images/exclusive/world-cup-2026.jpg",
    badge: "EXCLUSIVE",
    badgeClass: "bg-emerald-600",
    hot: true,
  },
  {
    title: "World Cup Final — Live",
    subtitle: "July 19, 2026 · MetLife Stadium",
    image: "/images/exclusive/world-cup-final.jpg",
    badge: "LIVE EVENT",
    badgeClass: "bg-red-600",
    hot: true,
  },
  {
    title: "Champions League 2026",
    subtitle: "Every knockout · Every goal · UCL in 4K",
    image: "/images/exclusive/champions-league.jpg",
    badge: "HOT",
    badgeClass: "bg-orange-600",
    hot: true,
  },
  {
    title: "UFC PPV — Every Fight",
    subtitle: "All numbered events · No extra fees",
    image: "/images/exclusive/ufc-ppv.jpg",
    badge: "PPV INCLUDED",
    badgeClass: "bg-red-700",
    hot: false,
  },
  {
    title: "Formula 1 — Full Season",
    subtitle: "Every race · Every practice · Onboard cams",
    image: "/images/exclusive/f1-racing.jpg",
    badge: "NEW 2026",
    badgeClass: "bg-red-600",
    hot: true,
  },
  {
    title: "NBA Playoffs & Finals",
    subtitle: "Every game · All 82+ playoffs live",
    image: "/images/exclusive/nba-finals.jpg",
    badge: "LIVE",
    badgeClass: "bg-orange-500",
    hot: false,
  },
  {
    title: "Blockbusters 2026",
    subtitle: "Latest Hollywood hits · Same day as cinema",
    image: "/images/exclusive/blockbuster-2026.jpg",
    badge: "TRENDING",
    badgeClass: "bg-purple-600",
    hot: true,
  },
  {
    title: "Top Series — Binge Now",
    subtitle: "New seasons weekly · Full boxsets 4K",
    image: "/images/exclusive/series-binge.jpg",
    badge: "BINGE",
    badgeClass: "bg-blue-600",
    hot: false,
  },
  {
    title: "Trending Movies",
    subtitle: "60,000+ VOD · Updated every day",
    image: "/images/exclusive/trending-movies.jpg",
    badge: "VOD 4K",
    badgeClass: "bg-violet-600",
    hot: true,
  },
  {
    title: "Premier League & La Liga",
    subtitle: "All European leagues · All derbies live",
    image: "/images/exclusive/football-celebration.jpg",
    badge: "SPORTS",
    badgeClass: "bg-emerald-700",
    hot: false,
  },
];

export const showcaseCards = [
  {
    title: "World Cup 2026",
    subtitle: "Every match · Every goal · 4K",
    image: images.worldCup,
    gradient: "from-emerald-600/60 via-emerald-950/30 to-transparent",
    tag: "🏆 EXCLUSIVE",
    size: "large" as const,
  },
  {
    title: "UFC & PPV Events",
    subtitle: "Every fight night · Zero extra cost",
    image: "/images/exclusive/ufc-ppv.jpg",
    gradient: "from-red-700/60 via-red-950/30 to-transparent",
    tag: "🥊 LIVE PPV",
    size: "medium" as const,
  },
  {
    title: "Blockbusters 2026",
    subtitle: "Trending movies · Updated daily",
    image: "/images/exclusive/trending-movies.jpg",
    gradient: "from-purple-600/60 via-purple-950/30 to-transparent",
    tag: "🎬 TRENDING",
    size: "medium" as const,
  },
  {
    title: "F1 · NBA · Champions League",
    subtitle: "All major sports in one plan",
    image: "/images/exclusive/f1-racing.jpg",
    gradient: "from-blue-600/60 via-blue-950/30 to-transparent",
    tag: "⚡ HOT",
    size: "medium" as const,
  },
];

export const visualMosaic = [
  {
    title: "World Cup 2026",
    desc: "Exclusive · Every match 4K",
    image: "/images/exclusive/world-cup-2026.jpg",
    span: "lg:col-span-2 lg:row-span-2",
    accent: "from-emerald-500/30",
  },
  {
    title: "UFC PPV Live",
    desc: "Every main card included",
    image: "/images/exclusive/ufc-ppv.jpg",
    span: "lg:col-span-1 lg:row-span-1",
    accent: "from-red-600/30",
  },
  {
    title: "Blockbusters 2026",
    desc: "Trending Hollywood hits",
    image: "/images/exclusive/blockbuster-2026.jpg",
    span: "lg:col-span-1 lg:row-span-1",
    accent: "from-purple-500/30",
  },
  {
    title: "Champions League",
    desc: "UCL knockout live 4K",
    image: "/images/exclusive/champions-league.jpg",
    span: "lg:col-span-1 lg:row-span-1",
    accent: "from-blue-500/30",
  },
  {
    title: "Formula 1 2026",
    desc: "Full season · Every race",
    image: "/images/exclusive/f1-racing.jpg",
    span: "lg:col-span-1 lg:row-span-1",
    accent: "from-red-500/30",
  },
  {
    title: "Top Series 2026",
    desc: "Binge new seasons 4K",
    image: "/images/exclusive/series-binge.jpg",
    span: "lg:col-span-1 lg:row-span-1",
    accent: "from-indigo-500/30",
  },
  {
    title: "NBA & NFL Playoffs",
    desc: "Every game · Zero blackout",
    image: "/images/exclusive/nba-finals.jpg",
    span: "lg:col-span-2 lg:row-span-1",
    accent: "from-orange-500/30",
  },
];

export const filmstripImages = trendingExclusive.map((t) => ({
  image: t.image,
  label: t.title,
  badge: t.badge,
}));

export const deviceImages = [
  { name: "Smart TV", image: images.smartTv, slug: "smart-tv" },
  { name: "Firestick", image: images.firestick, slug: "firestick" },
  { name: "Android", image: images.mobile, slug: "android" },
  { name: "iPhone", image: "/images/iphone.jpg", slug: "iphone" },
  { name: "MAG", image: "/images/mag.jpg", slug: "mag" },
  { name: "PC", image: "/images/pc.jpg", slug: "pc" },
];

export const channelLogos = [
  "ESPN", "beIN", "Sky Sports", "DAZN", "HBO", "Netflix",
  "Prime Video", "Canal+", "MBC", "Fox Sports", "BBC", "CNN",
  "Disney+", "Apple TV+", "Ligue 1", "La Liga", "Serie A", "Bundesliga",
  "World Cup 2026", "UFC", "F1 TV", "NBA TV",
];

export const testimonialAvatars = [
  "/images/reviews/james.jpg",
  "/images/reviews/sofia.jpg",
  "/images/reviews/karim.jpg",
  "/images/reviews/michael.jpg",
  "/images/reviews/ahmed.jpg",
  "/images/reviews/lucas.jpg",
  "/images/reviews/emma.jpg",
  "/images/reviews/youssef.jpg",
];
