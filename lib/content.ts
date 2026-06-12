export const faqs: { q: string; a: string }[] = [
  {
    q: "What is an IPTV subscription and how does it work in 2026?",
    a: "An IPTV subscription streams live TV channels, movies and series over the internet instead of satellite or cable. After you buy, you receive an M3U link and Xtream Codes login that work in any IPTV player on Smart TV, Firestick, Android, iOS, MAG or PC.",
  },
  {
    q: "Can I watch the World Cup 2026 with this IPTV service?",
    a: "Yes. Our best IPTV service carries every major sports network broadcasting the World Cup 2026 in 4K and FHD, including pre-game and post-game coverage, so you never miss a match.",
  },
  {
    q: "How fast do I receive my login after I buy IPTV?",
    a: "Delivery is instant and automatic. The moment your payment is confirmed, our system emails your M3U URL, Xtream Codes and portal details — usually within 60 seconds.",
  },
  {
    q: "Which devices are compatible?",
    a: "Smart TV (Samsung, LG, Android TV), Amazon Firestick, Android phones/boxes, iPhone & iPad, MAG boxes, Enigma2 receivers and Windows/Mac computers. If it runs an IPTV app, it works.",
  },
  {
    q: "Is the streaming really in 4K quality?",
    a: "Yes. Premium channels and VOD are available in 4K UHD where the source provides it, with FHD/HD fallbacks. A stable 25 Mbps connection is recommended for smooth 4K IPTV.",
  },
  {
    q: "Do you offer a free trial?",
    a: "We offer a 24-hour trial so you can test channel quality and stability on your own devices before choosing a longer plan.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept credit/debit cards (Stripe), PayPal, and cryptocurrency (USDT, BTC and more via NOWPayments). Manual bank transfer is also available on request.",
  },
  {
    q: "Will the stream buffer or freeze?",
    a: "Our servers use anti-freeze load balancing and multiple backup lines to keep playback smooth. Most buffering is caused by slow local Wi-Fi — we provide a quick setup guide to fix it.",
  },
  {
    q: "Is there a money-back guarantee?",
    a: "Yes. If you experience a technical issue we can't resolve within your first 7 days, we offer a money-back guarantee. Just contact our 24/7 support.",
  },
  {
    q: "How many devices can I use at the same time?",
    a: "It depends on your plan — from 1 connection on the entry plan up to 3 simultaneous connections on the 12-month plan. You can always upgrade later.",
  },
];

export type Testimonial = {
  name: string;
  location: string;
  countryCode: string;
  text: string;
  rating: number;
  date: string;
  plan: string;
  source: "Google" | "Trustpilot";
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "James Whitmore",
    location: "Manchester, UK",
    countryCode: "GB",
    text: "Cancelled Sky Sports last month — was paying £92/month. StreamX costs me about £7/month on the annual plan and I actually get MORE channels. Watched every Premier League match in 4K this season, zero buffering on my Firestick 4K. Setup took literally 4 minutes following their guide.",
    rating: 5,
    date: "January 18, 2026",
    plan: "12 Months",
    source: "Google",
    avatar: "/images/reviews/james.jpg",
  },
  {
    name: "Sofía Martín",
    location: "Madrid, Spain",
    countryCode: "ES",
    text: "Lo compré principalmente por La Liga y Champions League. La calidad 4K en mi Samsung Smart TV es impresionante — mucho mejor que la app de mi operador. El soporte por WhatsApp me respondió en menos de 5 minutos cuando tuve una duda con el M3U. Muy contenta.",
    rating: 5,
    date: "February 3, 2026",
    plan: "6 Months",
    source: "Trustpilot",
    avatar: "/images/reviews/sofia.jpg",
  },
  {
    name: "Karim Benali",
    location: "Lyon, France",
    countryCode: "FR",
    text: "J'ai testé le trial 24h avant de m'engager — smart move. Tout fonctionnait du premier coup sur mon MAG 524. Les chaînes arabes, beIN et Canal+ sont là. Livraison par email en 45 secondes après paiement PayPal. Franchement le meilleur IPTV que j'ai eu en 3 ans.",
    rating: 5,
    date: "December 29, 2025",
    plan: "12 Months",
    source: "Google",
    avatar: "/images/reviews/karim.jpg",
  },
  {
    name: "Michael Torres",
    location: "Houston, Texas",
    countryCode: "US",
    text: "Skeptical at first — tried the free trial and ordered 6 months same day. Every UFC PPV, NBA games, NFL Sunday Ticket channels all work. Using TiviMate on my Nvidia Shield. Had one small issue with EPG, support fixed it via WhatsApp in 20 min. Solid service.",
    rating: 5,
    date: "January 7, 2026",
    plan: "6 Months",
    source: "Trustpilot",
    avatar: "/images/reviews/michael.jpg",
  },
  {
    name: "Ahmed Al-Rashid",
    location: "Dubai, UAE",
    countryCode: "AE",
    text: "Paid with USDT, credentials arrived in under a minute. Arabic, English, Indian and sports packages all included. beIN Sports works perfectly for F1 and football. My whole family uses it on 3 devices with the 12-month plan. Worth every dirham.",
    rating: 5,
    date: "February 11, 2026",
    plan: "12 Months",
    source: "Google",
    avatar: "/images/reviews/ahmed.jpg",
  },
  {
    name: "Lucas Ferreira",
    location: "São Paulo, Brazil",
    countryCode: "BR",
    text: "Uso no Fire Stick e no celular Android. Brasileirão, Premier League e filmes da HBO — tudo rodando liso. A qualidade 4K no Wi-Fi de 100Mbps é perfeita. Recomendo começar com o trial de 24h, foi o que me convenceu.",
    rating: 5,
    date: "January 22, 2026",
    plan: "1 Month",
    source: "Trustpilot",
    avatar: "/images/reviews/lucas.jpg",
  },
  {
    name: "Emma Richardson",
    location: "Toronto, Canada",
    countryCode: "CA",
    text: "We cut our cable bill from $145 CAD to about $20 CAD/month. Kids love the Disney content, my husband watches NHL and I binge series in 4K. Email delivery was instant after Stripe payment. Already renewed for another year.",
    rating: 5,
    date: "November 15, 2025",
    plan: "12 Months",
    source: "Google",
    avatar: "/images/reviews/emma.jpg",
  },
  {
    name: "Youssef El Amrani",
    location: "Casablanca, Morocco",
    countryCode: "MA",
    text: "Kan7taj IPTV bach nchouf Botola w Ligue 1. StreamX 3tani kolchi f 4K 3la Smart TV dyali. WhatsApp support kayjawb bel darija w bel français — mzyan bezaf. Trial 24h khddam bla mochkil, w mn ba3d khrit 6 mois.",
    rating: 5,
    date: "February 5, 2026",
    plan: "6 Months",
    source: "Google",
    avatar: "/images/reviews/youssef.jpg",
  },
];

/** Aggregate stats shown in the reviews header */
export const reviewStats = {
  average: 4.9,
  total: 2847,
  breakdown: [
    { stars: 5, percent: 92 },
    { stars: 4, percent: 6 },
    { stars: 3, percent: 1 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 0 },
  ],
};

export const devices: {
  slug: string;
  name: string;
  icon: string;
  short: string;
  steps: string[];
}[] = [
  {
    slug: "smart-tv",
    name: "Smart TV",
    icon: "📺",
    short: "Samsung, LG & Android TV",
    steps: [
      "Open the app store on your Smart TV and search for an IPTV player such as 'Smart IPTV', 'IPTV Smarters Pro' or 'NET IPTV'.",
      "Install and open the app, then note the MAC address shown on screen (for Smart IPTV) or choose 'Login with Xtream Codes API'.",
      "Enter the Xtream host, username and password from your delivery email — or paste your M3U URL.",
      "Load the playlist and wait a few seconds for channels and EPG to populate.",
      "Open Live TV and start watching. Use the search bar to find your favourite channels fast.",
    ],
  },
  {
    slug: "firestick",
    name: "Amazon Firestick",
    icon: "🔥",
    short: "Fire TV Stick & Fire TV Cube",
    steps: [
      "From the Firestick home, go to Settings → My Fire TV → Developer Options and turn ON 'Apps from Unknown Sources'.",
      "Search for and install the 'Downloader' app from the Amazon Appstore.",
      "In Downloader, install 'IPTV Smarters Pro' (or 'TiviMate' for advanced users).",
      "Open the player and choose 'Login with Xtream Codes API'.",
      "Enter your host, username and password from the email, then enjoy in 4K.",
    ],
  },
  {
    slug: "android",
    name: "Android Phone / Box",
    icon: "🤖",
    short: "Phones, tablets & TV boxes",
    steps: [
      "Open the Google Play Store and install 'IPTV Smarters Pro' or 'TiviMate'.",
      "Open the app and select 'Add Playlist' → 'Xtream Codes API'.",
      "Enter the host, username and password from your delivery email.",
      "Tap Add — channels, movies and series will sync automatically.",
      "For the best experience on TV boxes, set playback decoder to 'Hardware (HW)'.",
    ],
  },
  {
    slug: "iphone",
    name: "iPhone / iPad",
    icon: "",
    short: "iOS & iPadOS",
    steps: [
      "Open the App Store and install 'IPTV Smarters Player' or 'GSE Smart IPTV'.",
      "Open the app and choose 'Add New User' → 'Login with Xtream Codes API'.",
      "Type any name, then enter the host, username and password from your email.",
      "Save and let the playlist load.",
      "Use AirPlay to cast to your Apple TV or Smart TV if you prefer the big screen.",
    ],
  },
  {
    slug: "mag",
    name: "MAG / Enigma2",
    icon: "🛰️",
    short: "MAG boxes & Enigma2 receivers",
    steps: [
      "On your MAG box, go to Settings → System Settings → Servers → Portals.",
      "Enter the Portal URL from your delivery email into 'Portal 1 URL'.",
      "Save and reboot the device from the menu.",
      "Send us your device MAC address via WhatsApp so we can activate your line.",
      "After activation, the channel list will load automatically on reboot.",
    ],
  },
  {
    slug: "pc",
    name: "Windows / Mac PC",
    icon: "💻",
    short: "Desktop & laptop",
    steps: [
      "Download and install VLC Media Player or the 'IPTV Smarters' desktop app.",
      "In VLC: Media → Open Network Stream, then paste your M3U URL and press Play.",
      "For Smarters: open the app and log in with your Xtream host, username and password.",
      "Browse Live TV, Movies and Series from the sidebar.",
      "Use fullscreen (press F) for the best viewing experience.",
    ],
  },
];

export const compatibleDevices = [
  "Smart TV",
  "Firestick",
  "Android",
  "iOS",
  "MAG",
  "PC",
];
