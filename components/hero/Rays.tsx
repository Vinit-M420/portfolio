import s from "./hero.module.css";

const COUNT = 44;
// Uneven but fixed, so server and client agree
const vary = (i: number) => ((i * 7919) % 97) / 97;
const polar = (r: number, turn: number) => {
  const a = turn * Math.PI * 2;
  return `${(50 + r * Math.cos(a)).toFixed(2)} ${(46 + r * Math.sin(a)).toFixed(2)}`;
};

/** Ruled lines converging on the figure, inside the plate. */
export function Rays() {
  const d = Array.from({ length: COUNT }, (_, i) => {
    const turn = (i + vary(i) * 0.6) / COUNT;
    const half = 0.0012 + vary(i + 5) * 0.0032;
    return `M${polar(37 + vary(i + 11) * 16, turn)}L${polar(90, turn - half)}L${polar(90, turn + half)}Z`;
  }).join("");
  return <svg className={s.rays} viewBox="0 0 100 100"><path d={d} /></svg>;
}

/** The same lines thrown clear of the plate at the moment of impact. */
export function Sparks() {
  return (
    <svg aria-hidden="true" className={s.sparks} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: COUNT }, (_, i) => {
        const turn = (i + vary(i) * 0.6) / COUNT;
        return <path key={i} data-spark pathLength={1} d={`M${polar(30, turn)}L${polar(62 + vary(i + 3) * 14, turn)}`} />;
      })}
    </svg>
  );
}
