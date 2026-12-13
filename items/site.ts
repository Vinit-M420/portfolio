// Everything on the site that isn't a project. Edit here, not in the components.

export type Song = {
  title: string;
  artist: string;
  /** Spotify track link, e.g. https://open.spotify.com/track/... */
  spotifyUrl: string;
};

export type Experience = { role: string; place: string; dates: string; text?: string };

export const site = {
  url: "https://www.vinitm.com",
  name: "Vinit",
  fullName: "Vinit Motghare",
  xHandle: "@vinit_here",
  role: "Full-stack engineer",
  location: "Mumbai",
  intro:
    "I build full-stack web apps with Next.js, React and TypeScript: clean, minimal frontends on robust, secure backends.",
  about:
    "In my free time, I enjoy meeting new people, lifting weights, watching movies & anime, and trying out new food.",
  contact: "If you've got an idea or want to collaborate on an exciting project, feel free to drop me a message.",
  // Matches the resume. List only what you'd be happy to be interviewed on.
  skills: {
    Languages: ["TypeScript", "JavaScript", "SQL", "Python"],
    Frontend: ["React", "Next.js", "Tailwind", "Zustand", "Redux", "GSAP", "Figma"],
    Backend: ["Node.js", "Express.js", "REST APIs", "WebSockets", "JWT"],
    Databases: ["PostgreSQL", "MS SQL Server", "MySQL", "Oracle", "MongoDB", "Prisma", "Drizzle"],
    Data: ["GCP", "BigQuery", "Airflow"],
    Tools: ["Git", "Docker", "Jira", "Claude Code"],
  },
  // Newest first. Kept general on purpose: no client names or internal details.
  experience: [
    {
      role: "Full Stack Developer",
      place: "8848 Digital",
      dates: "Apr 2026 to now",
      text: "Moving a manufacturing company's old desktop ERP to the web. I rebuild its order, inventory and invoicing workflows in Node.js and SQL, and build parts of the frontend.",
    },
    {
      role: "Assistant Software Engineer",
      place: "Tata Consultancy Services",
      dates: "Nov 2022 to Oct 2024",
      text: "Built internal APIs, access control and report checks in Node.js and Oracle.",
    },
    {
      role: "B.E. in Information Technology",
      place: "Atharva College of Engineering",
      dates: "2018 to 2022",
    },
  ] as Experience[],
  links: {
    github: "https://github.com/Vinit-M420",
    x: "https://x.com/vinit_here",
    email: "hey@vinitm.com",
    /** A public copy: keep phone number and address out of it. */
    resume: "/vinit-motghare-resume.pdf",
  },
  images: { photo: "/vinit.webp", bokutoCut: "/bokuto-cut.webp" },
};

/** The record in the top right corner. Set to null to hide it. */
export const favouriteSong: Song | null = {
  title: "Solar Eclipse",
  artist: "Drake feat. Don Toliver",
  spotifyUrl: "https://open.spotify.com/track/4IAWZw00ZI9DLKDjesx86u",
};
