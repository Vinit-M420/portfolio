import Link from "next/link";
import { ProjectItems } from "@/items/projectItems";
import { OrderLifeCycle } from "./OrderLifeCycle";
import { ProjectPicture } from "./ProjectPicture";
import { ProjectText } from "./ProjectText";
import s from "./projects.module.css";

export function AllProjects() {
  return (
    <div className={s.page}>
      <div>
        <p className={s.back}><Link href="/" className="link">Back to home</Link></p>
        <h1>Projects</h1>
      </div>
      {ProjectItems.map((project, i) => (
        <article key={project.slug} id={project.slug}>
          <div className={s.row}>
            <ProjectPicture project={project} href={(project.projectUrl ?? project.projectGithub)!}
              label={project.projectUrl ? `Visit ${project.title}` : `${project.title} code`} priority={i === 0} sizes="(max-width: 900px) 95vw, (max-width: 1200px) 62vw, 736px" />
            <div>
              <ProjectText project={project} as="h2" />
              {project.imageNote && <p className={s.note}>{project.imageNote}</p>}
            </div>
          </div>
          {project.details && (
            <ul className={s.details}>{project.details.map((d) => <li key={d}>{d}</li>)}</ul>
          )}
          {project.slug === "exness-clone" && <OrderLifeCycle />}
        </article>
      ))}
    </div>
  );
}
