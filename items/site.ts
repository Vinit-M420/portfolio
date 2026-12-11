// Everything on the site that isn't a project. Edit here, not in the components.

export type Song = {
  title: string;
  artist: string;
  /** Spotify track link, e.g. https://open.spotify.com/track/... */
  spotifyUrl: string;
};

export const site = {
  url: "https://www.vinitm.com",
  name: "Vinit",
  role: "Full-stack engineer",
  location: "Mumbai",
  intro:
    "I build full-stack web apps with Next.js, React and TypeScript: clean, minimal frontends on robust, secure backends.",
  about:
    "In my free time, I enjoy meeting new people, lifting weights, watching movies & anime, and trying out new food.",
  contact: "If you've got an idea or want to collaborate on an exciting project, feel free to drop me a message.",
  skills: {
    Languages: ["TypeScript", "Python", "SQL"],
    Frontend: ["React", "Next.js", "Tailwind", "Zustand", "GSAP", "Figma"],
    Backend: ["Node.js", "Express.js", "REST APIs"],
    Databases: ["MongoDB", "PostgreSQL", "Prisma", "Oracle"],
    Data: ["GCP", "Snowflake", "Airflow"],
    Tools: ["Git", "Jira"],
  },
  links: {
    github: "https://github.com/Vinit-M420",
    x: "https://x.com/vinit_here",
    email: "hey@vinitm.com",
  },
  images: { photo: "/vinit.webp", bokutoCut: "/bokuto-cut.webp" },
};

/** The record in the top right corner. Set to null to hide it. */
export const favouriteSong: Song | null = {
  title: "Solar Eclipse",
  artist: "Drake feat. Don Toliver",
  spotifyUrl: "https://open.spotify.com/track/4IAWZw00ZI9DLKDjesx86u",
};
