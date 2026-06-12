export interface RegionData {
  id: string;
  name: string;
  intensity: number; // 0–100 scale for map color
  airstrikesAvoided: number;
  ceasefireConfidence: number; // 0–100
  dealProximityLabel: string;
  keyQuote: string;
  lastUpdated: string;
}

export interface NewsItem {
  source: string;
  url: string;
  headline: string;
  timestamp: string;
}

export const regions: RegionData[] = [
  {
    id: "tehran",
    name: "Tehran Province",
    intensity: 85,
    airstrikesAvoided: 12,
    ceasefireConfidence: 74,
    dealProximityLabel: "Framework approved — final signing imminent",
    keyQuote: "Final points of the deal have been approved by Tehran leadership.",
    lastUpdated: "2026-06-11 14:30 UTC",
  },
  {
    id: "hormuz",
    name: "Strait of Hormuz",
    intensity: 92,
    airstrikesAvoided: 18,
    ceasefireConfidence: 68,
    dealProximityLabel: "Will reopen under deal framework",
    keyQuote: "The deal will include opening the Strait of Hormuz.",
    lastUpdated: "2026-06-11 16:00 UTC",
  },
  {
    id: "isfahan",
    name: "Isfahan Region",
    intensity: 60,
    airstrikesAvoided: 4,
    ceasefireConfidence: 55,
    dealProximityLabel: "Skirmishes paused, deal pending",
    keyQuote: "Strikes called off as negotiations progress.",
    lastUpdated: "2026-06-11 12:00 UTC",
  },
  {
    id: "fars",
    name: "Fars Province",
    intensity: 45,
    airstrikesAvoided: 2,
    ceasefireConfidence: 40,
    dealProximityLabel: "Low-intensity zone, cautious optimism",
    keyQuote: "Local officials report reduced military activity.",
    lastUpdated: "2026-06-10 09:00 UTC",
  },
  {
    id: "khorasan",
    name: "Khorasan Area",
    intensity: 30,
    airstrikesAvoided: 1,
    ceasefireConfidence: 35,
    dealProximityLabel: "Minimal direct impact, monitoring",
    keyQuote: "No major incidents reported in past 48 hours.",
    lastUpdated: "2026-06-11 08:00 UTC",
  },
  {
    id: "gulf",
    name: "Persian Gulf Waters",
    intensity: 78,
    airstrikesAvoided: 9,
    ceasefireConfidence: 65,
    dealProximityLabel: "Naval standoff de-escalating",
    keyQuote: "Patrols reduced after Trump's announcement.",
    lastUpdated: "2026-06-11 15:00 UTC",
  },
];

export const newsFeed: NewsItem[] = [
  {
    source: "NPR",
    url: "https://www.npr.org/2026/06/11/nx-s1-5854970/trump-iran-peace-deal-cancel-strikes",
    headline: "Trump now says a peace deal will be announced 'soon,' cancels further strikes",
    timestamp: "2026-06-11 17:00 UTC",
  },
  {
    source: "Sky News",
    url: "https://news.sky.com/story/iran-war-latest-trump-strikes-strait-hormuz-israel-hezbollah-live-13509565",
    headline: "Trump cancels Iran strikes as he says deal to be signed shortly",
    timestamp: "2026-06-11 16:45 UTC",
  },
  {
    source: "WSJ",
    url: "https://www.wsj.com/world/middle-east/trump-iran-strikes-peace-talks-38996e77",
    headline: "Trump Cancels Iran Strikes, Says Peace Deal Could Be Signed in 'Coming Days'",
    timestamp: "2026-06-11 16:00 UTC",
  },
  {
    source: "USA Today",
    url: "https://www.usatoday.com/story/news/world/2026/06/11/iran-war-updates-trump-ceasefire--live/90498952007",
    headline: "Trump says he called off strikes on Iran tonight. Live war updates.",
    timestamp: "2026-06-11 15:30 UTC",
  },
];
// fix later
// good enough
// trying
