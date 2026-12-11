import { site } from "@/items/site";
import s from "./footer.module.css";

/** Closes the sheet the way a drawing does, with its title block. */
export function Footer() {
  const { name, location, contact, links } = site;
  return (
    <footer id="contact" className={s.footer}>
      <div>
        <h2 className="sr-only">Contact</h2>
        <p className={s.contact}>{contact}</p>
        <a href={`mailto:${links.email}`} className={s.email}>{links.email}</a>
        {/* "Download resume" goes here */}
      </div>
      <dl className={s.titleBlock}>
        <div><dt>Drawn by</dt><dd>{name}</dd></div>
        <div><dt>Based in</dt><dd>{location}</dd></div>
        <div><dt>Code</dt><dd><a href={links.github} className="link">GitHub</a></dd></div>
        <div><dt>Messages</dt><dd><a href={links.x} className="link">X</a></dd></div>
      </dl>
    </footer>
  );
}
