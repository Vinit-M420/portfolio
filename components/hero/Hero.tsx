import Image from "next/image";
import { FileText, Mail } from "lucide-react";
import { site } from "@/items/site";
import { Greeting } from "./Greeting";
import { HeroSheet } from "./HeroSheet";
import { Portrait } from "./Portrait";
import s from "./hero.module.css";

export function Hero() {
  const { name, role, location, intro, links, images } = site;
  return (
    <HeroSheet>
      <div className={s.text}>
        <Greeting name={name} />
        <p className={s.role}>{role} <span>based in {location}</span></p>
        <p className={s.lede}>{intro}</p>
        <ul className={s.links}>
          <li><a href={`mailto:${links.email}`} className={s.primary}><Mail aria-hidden size={20} />{links.email}</a></li>
          <li><a href={links.resume} className="link"><FileText aria-hidden size={19} />Resume</a></li>
          <li><a href={links.github} className="link"><Image src="/github-mark-white.svg" alt="" width={20} height={20} />GitHub</a></li>
          <li><a href={links.x} className="link"><Image src="/xlogo.svg" alt="" width={17} height={17} />X</a></li>
        </ul>
      </div>
      <div className={s.frame}>
        <Portrait photo={images.photo} figure={images.bokutoCut} name={name} />
        {["tl", "tr", "bl", "br"].map((c) => (
          <span key={c} aria-hidden="true" data-corner={c} className={`${s.corner} ${s[c]}`} />
        ))}
      </div>
    </HeroSheet>
  );
}
