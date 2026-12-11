"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import s from "./projects.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Stages, order and shapes follow public/redditarch.png.
const STAGES = [
  { label: ["PRAW"], shape: "source" },
  { label: ["Extract", "DAG"], shape: "box" },
  { label: ["Transform", "DAG"], shape: "box" },
  { label: ["Load", "DAG"], shape: "cloud" },
  { label: ["Analyze", "DAG"], shape: "cylinder" },
  { label: ["Insights"], shape: "page" },
] as const;

// There and back, so it fills the same 7:4 picture as the screenshots.
const BOX = [560, 320];
const SCALE = 0.9;
const POS = [[94, 88], [280, 88], [466, 88], [466, 232], [280, 232], [94, 232]];

const R = 58; // half the size of a stage
const SHAPES = {
  source: <circle r={R - 4} />,
  box: <rect x={-R + 4} y={-R + 4} width={2 * R - 8} height={2 * R - 8} />,
  cloud: <path d="M-42 34C-66 34-68 6-47 0C-58-22-34-38-18-28C-8-50 26-48 32-28C54-34 66-10 50 2C70 14 58 38 36 34C22 48-2 48-12 38C-22 46-36 44-42 34Z" />,
  cylinder: <><path d="M-46-40V40C-46 62 46 62 46 40V-40" /><ellipse cy={-40} rx={46} ry={17} /></>,
  page: <path d="M-46-56H18L46-28V56H-46ZM18-56V-28H46" />,
};

export function Pipeline() {
  const root = useRef<HTMLSpanElement>(null);
  const run = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      // One post travels the pipeline when the drawing scrolls into view, and again when you point at it
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
      run.current = tl;
      POS.forEach(([cx, cy], i) => {
        const stage = `[data-stage="${i}"]`;
        if (i) tl.to("[data-packet]", { attr: { cx, cy }, duration: 0.6, ease: "power1.inOut" });
        tl.to(stage, { stroke: "#FF5F57", duration: 0.12 }, i ? "-=0.15" : 0)
          .to(stage, { stroke: "#ffffff", duration: 0.5 }, "+=0.2");
      });
      return () => { run.current = null; };
    });
  }, { scope: root });

  const gap = R * SCALE + 9;
  return (
    <span ref={root} className={s.pipeline} onPointerEnter={() => { if (!run.current?.isActive()) run.current?.restart(); }}>
      <span className="sr-only">
        Pipeline order: PRAW, then the Extract, Transform, Load and Analyze DAGs, ending in Insights. Airflow runs the DAGs on one subreddit’s hottest posts, and the data lands in BigQuery.
      </span>
      <svg viewBox={`0 0 ${BOX[0]} ${BOX[1]}`} className={s.pipe} aria-hidden="true">
        {POS.slice(1).map(([x2, y2], i) => {
          const [x1, y1] = POS[i];
          const dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1);
          const ex = x2 - dx * gap, ey = y2 - dy * gap;
          return (
            <g key={i}>
              <path d={`M${x1 + dx * gap} ${y1 + dy * gap}L${ex} ${ey}`} />
              <path className={s.arrow} d="M0 0L-13 4.5V-4.5Z" transform={`translate(${ex} ${ey}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI})`} />
            </g>
          );
        })}
        <circle data-packet r={7} className={s.packet} cx={POS[0][0]} cy={POS[0][1]} />
        {STAGES.map((st, i) => (
          <g key={i} data-stage={i} className={s.stage} transform={`translate(${POS[i][0]} ${POS[i][1]}) scale(${SCALE})`}>
            {SHAPES[st.shape]}
            <text textAnchor="middle" y={(st.label.length > 1 ? -4 : 7) + (st.shape === "cylinder" ? 14 : 0)}>
              {st.label.map((l, j) => <tspan key={j} x={0} dy={j * 23}>{l}</tspan>)}
            </text>
          </g>
        ))}
      </svg>
    </span>
  );
}
