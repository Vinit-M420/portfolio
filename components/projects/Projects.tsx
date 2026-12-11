import Link from "next/link";
import { ProjectItems } from "@/items/projectItems";
import { ProjectPicture } from "./ProjectPicture";
import { ProjectText } from "./ProjectText";
import s from "./projects.module.css";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className={s.home}>
      <div className={`${s.top} section-line`}>
        <h2 id="projects-title">Projects</h2>
        <Link href="/projects" className="link">See them in detail</Link>
      </div>
      <div className={s.gallery}>
        {ProjectItems.map((project) => (
          <article key={project.slug}>
            <ProjectPicture project={project} href={`/projects#${project.slug}`} label={`${project.title} in detail`}
              sizes="(max-width: 699px) 94vw, (max-width: 1200px) 47vw, 552px" />
            <ProjectText project={project} as="h3" />
          </article>
        ))}
      </div>
    </section>
  );
}
