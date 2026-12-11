import type { ProjectType } from "@/types/projecttype";
import s from "./projects.module.css";

export function ProjectText({ project, as: Heading }: { project: ProjectType; as: "h2" | "h3" }) {
  const { title, description, stack, projectUrl, projectGithub } = project;
  return (
    <div className={s.text}>
      <Heading className={s.title}>{title}</Heading>
      <p className={s.links}>
        {projectUrl && <a className="link" href={projectUrl}>Visit site<span className="sr-only">: {title}</span></a>}
        {projectGithub && <a className="link" href={projectGithub}>View code<span className="sr-only">: {title}</span></a>}
      </p>
      <p className={s.description}>{description}</p>
      <p className={s.stack}><span className="sr-only">Built with </span>{stack.join(", ")}</p>
    </div>
  );
}
