import { site } from "@/items/site";
import s from "./experience.module.css";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className={`${s.experience} section-line`}>
      <div className={s.top}>
        <h2 id="experience-title">Experience and education</h2>
        <a href={site.links.resume} download className="link">Download resume</a>
      </div>
      <ol className={s.list}>
        {site.experience.map(({ role, place, dates, text }) => (
          <li key={role}>
            <div>
              <h3>{role}</h3>
              <p>{place}</p>
            </div>
            <div>
              <p className={s.dates}>{dates}</p>
              {text && <p className={s.text}>{text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
