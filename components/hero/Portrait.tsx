"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { PenTool, Undo2 } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PATH_LENGTH, penAt, plot } from "./plotter";
import { Rays, Sparks } from "./Rays";
import s from "./hero.module.css";

gsap.registerPlugin(useGSAP);

// Where each corner bracket is thrown. The top right one takes the fist and never sits straight again.
const KNOCK = { tl: [-9, -9, -5], tr: [13, -13, 12], bl: [-9, 9, 5], br: [9, 9, -5] } as const;
const BENT = { x: 7, y: -7, rotation: 5 };

/**
 * The photo, and the drawing that replaces it. Two stages:
 *   plot:  a pen hatches the drawing over the photo. One scrubbable timeline, so it can retrace.
 *   break: the figure grows out of the plate until the frame's edges stop it.
 * `stage` always animates from wherever things are, which is what makes every press safe.
 */
export function Portrait({ photo, figure, name }: { photo: string; figure: string; name: string }) {
  const root = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fig = useRef<HTMLImageElement>(null);
  const plotTl = useRef<gsap.core.Timeline | null>(null);
  const stage = useRef<gsap.core.Timeline | null>(null);
  const press = useRef(0);
  const [drawn, setDrawn] = useState(false); // what the visitor asked for
  const [armed, setArmed] = useState(false); // whether the drawing may download

  // The drawing waits until the page has loaded so it never competes with the photo
  useEffect(() => {
    let timer: number;
    const arm = () => { timer = window.setTimeout(() => setArmed(true), 300); };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => { window.removeEventListener("load", arm); clearTimeout(timer); };
  }, []);

  const { contextSafe } = useGSAP(() => {}, { scope: root });

  const corner = (c: string) => root.current!.closest("[data-sheet]")!.querySelector(`[data-corner=${c}]`);
  const corners = Object.keys(KNOCK) as (keyof typeof KNOCK)[];

  /** The transform that lays the figure exactly over the plotted drawing. Its origin is bottom centre. */
  const inPlate = () => {
    const f = fig.current!, p = plate.current!, box = f.parentElement!;
    const left = box.offsetLeft + f.offsetLeft, top = box.offsetTop + f.offsetTop;
    return {
      x: p.offsetLeft + p.offsetWidth / 2 - (left + f.offsetWidth / 2),
      y: p.offsetTop + p.offsetHeight - (top + f.offsetHeight),
      scale: p.offsetWidth / f.offsetWidth,
    };
  };
  const blankPaper = () => plot(canvas.current!, PATH_LENGTH, 1.5, null);

  const breakOut = contextSafe(() => {
    stage.current?.kill();
    const img = fig.current!;
    const tl = gsap.timeline();
    stage.current = tl;
    if (gsap.getProperty(img, "opacity") !== 1) {
      const home = inPlate();
      blankPaper();
      gsap.set(img, { ...home, autoAlpha: 1 });
      // Plate and figure crouch together, so the artwork's cropped edges stay on the plate's
      tl.to(img, { scale: home.scale * 0.94, duration: 0.15, ease: "power2.out" })
        .to(plate.current, { scale: 0.94, duration: 0.15, ease: "power2.out" }, "<");
    }
    tl.to(img, { x: 0, y: 0, scale: 1.06, duration: 0.13, ease: "power2.in" })
      .addLabel("hit")
      // Settles from above 1 only: any less would show where the artwork itself is cropped
      .to(img, { scale: 1, duration: 0.4, ease: "power3.out" }, "hit")
      .to("[data-burst]", { clipPath: "circle(110% at 50% 46%)", duration: 0.3, ease: "power2.out" }, "hit-=0.07")
      .fromTo("[data-spark]", { strokeDashoffset: 1, autoAlpha: 1 }, { strokeDashoffset: -1, duration: 0.42, ease: "power2.out", stagger: { amount: 0.06, from: "random" }, immediateRender: false }, "hit-=0.04")
      .set("[data-spark]", { autoAlpha: 0 })
      .fromTo(plate.current, { x: -7, y: 8 }, { x: 0, y: 0, scale: 1, duration: 0.5, ease: "elastic.out(1.1, 0.35)", immediateRender: false }, "hit");
    corners.forEach((c) => {
      const [x, y, rotation] = KNOCK[c];
      tl.to(corner(c), { x, y, rotation, duration: 0.05, ease: "none" }, "hit")
        .to(corner(c), { ...(c === "tr" ? BENT : { x: 0, y: 0, rotation: 0 }), duration: 0.6, ease: "elastic.out(1, 0.35)" }, "hit+=0.05");
    });
  });

  const pullBack = contextSafe(() => {
    stage.current?.kill();
    stage.current = gsap.timeline({ defaults: { duration: 0.3, ease: "power3.inOut" }, onComplete: unplot })
      .to(fig.current, inPlate())
      .to("[data-burst]", { clipPath: "circle(0% at 50% 46%)" }, 0)
      .to("[data-spark]", { autoAlpha: 0, duration: 0.1 }, 0)
      .to([plate.current, ...corners.map(corner)], { x: 0, y: 0, scale: 1, rotation: 0 }, 0);
  });

  const unplot = contextSafe(() => {
    plot(canvas.current!, PATH_LENGTH, 1.5, fig.current); // ink back on the paper before the figure goes
    gsap.set(fig.current, { autoAlpha: 0 });
    plotTl.current!.timeScale(2).reverse();
  });

  const buildPlot = contextSafe(() => {
    const pen = { len: 0, width: 0.86 };
    const draw = () => {
      plot(canvas.current!, pen.len, pen.width, fig.current);
      // Percentages, so a resize can't leave the parked pen outside the sheet
      const [left, top] = penAt(pen.len).map((v) => `${v * 100}%`);
      gsap.set("[data-beam=x]", { top });
      gsap.set("[data-beam=y]", { left });
      gsap.set("[data-pen]", { left, top });
    };
    return gsap.timeline({ paused: true, onUpdate: draw, onComplete: breakOut })
      .set("[data-gantry]", { autoAlpha: 1 }, 0.001)
      .to(pen, { len: PATH_LENGTH, duration: 1.65, ease: "sine.inOut" }, 0.01)
      .to("[data-gantry]", { autoAlpha: 0, duration: 0.15 })
      .to(pen, { width: 1.5, duration: 0.15, ease: "none" }, "<"); // close the gaps in the hatching
  });

  /** Straight to either end state, for reduced motion. */
  const jump = contextSafe((next: boolean) => {
    stage.current?.kill();
    plotTl.current!.pause().progress(next ? 1 : 0, true);
    plot(canvas.current!, next ? PATH_LENGTH : 0, 1.5, null);
    gsap.set(fig.current, { x: 0, y: 0, scale: 1, autoAlpha: next ? 1 : 0 });
    gsap.set("[data-burst]", { clipPath: `circle(${next ? 110 : 0}% at 50% 46%)` });
    gsap.set("[data-spark], [data-gantry]", { autoAlpha: 0 });
    gsap.set([plate.current, ...corners.map(corner)], { x: 0, y: 0, scale: 1, rotation: 0 });
    if (next) gsap.set(corner("tr"), BENT);
  });

  const swap = async () => {
    const next = !drawn, id = ++press.current;
    flushSync(() => { setArmed(true); setDrawn(next); });
    const img = fig.current!;
    await img.decode().catch(() => {});
    if (id !== press.current || !root.current) return; // pressed again, or gone, while it loaded
    if (!img.naturalWidth) return setDrawn(false);

    const tl = (plotTl.current ??= buildPlot());
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return jump(next);
    const plotted = tl.progress() === 1;
    if (next) {
      if (plotted) breakOut();
      else tl.timeScale(1).play();
    } else if (plotted) pullBack();
    else tl.timeScale(2).reverse();
  };

  return (
    <div ref={root} className={s.portrait}>
      <div ref={plate} className={s.plate}>
        <Image src={photo} alt={drawn ? "" : `${name} in a red kurta, smiling`} fill priority
          sizes="(max-width: 699px) 70vw, (max-width: 1200px) 35vw, 414px" className={s.photo} />
        <canvas ref={canvas} aria-hidden="true" className={s.canvas} />
        <div data-burst aria-hidden="true" className={s.burst}><Rays /></div>
      </div>
      <Sparks />
      <div className={s.figure}>
        {armed && (
          <Image ref={fig} src={figure} alt={drawn ? "Ink drawing of Bokuto mid-cheer, arms thrown up, bursting out of the frame" : ""}
            width={1200} height={1200} loading="eager" fetchPriority="low"
            sizes="(max-width: 699px) 94vw, (max-width: 1200px) 47vw, 552px" className={s.figureImg} />
        )}
      </div>
      <div data-gantry aria-hidden="true" className={s.gantry}>
        <span data-beam="x" className={s.beamX} />
        <span data-beam="y" className={s.beamY} />
        <span data-pen className={s.pen} />
      </div>
      <button type="button" onClick={swap} className={s.swap}>
        {drawn ? <Undo2 aria-hidden size={18} /> : <PenTool aria-hidden size={18} />}
        {drawn ? "Back to the photo" : "Redraw me as Bokuto"}
      </button>
    </div>
  );
}
