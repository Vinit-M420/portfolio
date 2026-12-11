export type ProjectType = {
  slug: string;
  title: string;
  /** One or two plain sentences. Used on the home page. */
  description: string;
  /** Checked against each repo's package.json / README. Keep it true. */
  stack: string[];
  image: { src: string; width: number; height: number; alt: string };
  /** Shown beside the picture when it needs explaining, e.g. sample data. */
  imageNote?: string;
  /** How it works, for the projects page. */
  details?: string[];
  projectUrl: string | null;
  projectGithub: string | null;
};
