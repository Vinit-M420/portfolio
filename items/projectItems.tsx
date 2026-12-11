import { ProjectType } from "@/types/projecttype";

// Order is the order on the page. The first project is the featured one.
export const ProjectItems: ProjectType[] = [
  {
    slug: "exness-clone",
    title: "Exness Clone",
    description:
      "A trading platform built to learn how an order really executes, from live prices to limit orders, stop loss and take profit. No real money involved.",
    stack: ["Next.js", "Bun", "Hono", "Postgres", "Drizzle", "Redis", "WebSockets"],
    image: {
      src: "/exness.webp",
      width: 2880,
      height: 1800,
      alt: "Exness Clone dashboard: instruments list, Bitcoin candle chart, open orders, and a buy and sell form",
    },
    imageNote: "Shown with sample data",
    details: [
      "Prices arrive from Finnhub and stream to the browser over WebSockets.",
      "Margin comes off the wallet atomically in Postgres, so two orders can’t overdraw it.",
      "Limit orders wait in Redis until the price reaches their trigger. The server closes a trade when it hits its take profit or stop loss.",
      "Pressing Buy twice still places one order, because each order carries an idempotency key.",
    ],
    projectUrl: null,
    projectGithub: "https://github.com/Vinit-M420/exness-clone",
  },
  {
    slug: "tripbucket",
    title: "TripBucket",
    description: "Build your travel bucket list, plan an itinerary for each trip, and share the ones you're proud of.",
    stack: ["React", "TypeScript", "Express", "MongoDB"],
    image: {
      src: "/tripbucket.png",
      width: 2822,
      height: 1446,
      alt: "TripBucket home page: “Build your Travel Era” over a dotted world map",
    },
    projectUrl: "https://tripbucket.vercel.app/",
    projectGithub: "https://github.com/Vinit-M420/TripBucket",
  },
  {
    slug: "wallp",
    title: "Wallp",
    description: "A community hub for discovering and sharing AI-generated wallpapers. Frontend only.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Zustand"],
    image: {
      src: "/wallp.webp",
      width: 2800,
      height: 1600,
      alt: "Wallp home page: “Your friendly AI Wallpaper Destination” over tilted wallpapers, in its dark theme",
    },
    projectUrl: "https://wallp-frontend.vercel.app/",
    projectGithub: "https://github.com/Vinit-M420/wallp-AI-wallpaper-hub",
  },
  {
    slug: "reddit-data-pipeline",
    title: "Reddit Data Pipeline",
    description: "Pulls a subreddit's hottest posts, transforms them, and loads them into BigQuery for analysis.",
    stack: ["Python", "Airflow", "Docker", "GCP", "BigQuery"],
    image: {
      src: "/redditarch.png",
      width: 1544,
      height: 825,
      alt: "Pipeline diagram: PRAW, Extract, Transform, Load, Analyze, Insights",
    },
    projectUrl: null,
    projectGithub: "https://github.com/Vinit-M420/reddit-data-pipeline-gcp",
  },
];

export const projectBySlug = (slug: string): ProjectType => {
  const project = ProjectItems.find((p) => p.slug === slug);
  if (!project) throw new Error(`No project with slug "${slug}" in items/projectItems.tsx`);
  return project;
};
