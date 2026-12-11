"use client";
import { ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import s from "./hero.module.css";

gsap.registerPlugin(useGSAP);

/** The hero. Only the corner brackets draw themselves on load; text and images are never hidden. */
export function HeroSheet({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-corner]", { scale: 0, duration: 0.7, ease: "power3.inOut" });
    });
  }, { scope: root });
  return (
    <section ref={root} data-sheet className={s.hero}>
      {children}
    </section>
  );
}
