import { site } from "@/items/site";
import s from "./about.module.css";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={`${s.about} section-line`}>
      <div>
        <h2 id="about-title">About me</h2>
        <p>{site.about}</p>
      </div>
      <div>
        <h2 id="skills-title">What I build with</h2>
        <table className={s.parts} aria-labelledby="skills-title">
          <tbody>
            {Object.entries(site.skills).map(([group, items]) => (
              <tr key={group}><th scope="row">{group}</th><td>{items.join(", ")}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
