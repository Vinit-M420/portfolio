"use client";
import { useReducer } from "react";
import s from "./order.module.css";
import p from "./projects.module.css";

const MIN = 90, MAX = 115, STEP = 0.5;
const TAKE_PROFIT = 110, TRIGGER = 100, STOP_LOSS = 94;
const VISIBLE = 80; // how many price steps fit across the sheet

// The line already on the sheet before the visitor touches it: up, down or flat, half a point at a time.
const SEED = [..."uuduuuduu-uddudduddd-dudduuduu-uuduudu-dduddudddud-uuduuduudu-ddudduduud-du"].reduce(
  (line, c) => [...line, line[line.length - 1] + (c === "u" ? STEP : c === "d" ? -STEP : 0)], [103.5]);

type Mark = { tick: number; price: number };
type Order = {
  line: number[];
  entry: Mark | null;
  exit: Mark | null;
};

const fresh: Order = { line: SEED, entry: null, exit: null };

/** Walks the price there one step at a time, as a market would, so a fast drag can't jump over a level. */
function reducer(order: Order, to: number | "reset"): Order {
  if (to === "reset") return fresh;
  const line = [...order.line];
  let { entry, exit } = order;
  let price = line[line.length - 1];
  while (price !== to) {
    price += Math.sign(to - price) * STEP;
    line.push(price);
    const here = { tick: line.length - 1, price };
    if (!entry) {
      if (price <= TRIGGER) entry = here;
    } else if (!exit && (price <= STOP_LOSS || price >= TAKE_PROFIT)) {
      exit = here;
    }
  }
  return { line, entry, exit };
}

const money = (n: number) => n.toFixed(2);
const top = (price: number) => ((MAX - price) / (MAX - MIN)) * 100;

const STAGES = ["Pending", "Open", "Closed"];

function describe({ entry, exit }: Order) {
  if (!entry) return `Pending. The buy limit waits in Redis until the price falls to ${money(TRIGGER)}.`;
  if (!exit) return `Open. Filled at ${money(entry.price)}. The server closes it at ${money(TAKE_PROFIT)} or ${money(STOP_LOSS)}.`;
  const result = exit.price - entry.price;
  return `Closed at ${result > 0 ? "take profit" : "stop loss"}. Exit ${money(exit.price)} minus entry ${money(entry.price)} is a ${result > 0 ? "profit" : "loss"} of ${money(Math.abs(result))} per unit.`;
}

export function OrderLifeCycle() {
  const [order, dispatch] = useReducer(reducer, fresh);
  const { line, entry, exit } = order;
  const price = line[line.length - 1];
  const stage = exit ? 2 : entry ? 1 : 0;

  const first = Math.max(0, line.length - 1 - VISIBLE);
  const left = (tick: number) => 100 - ((line.length - 1 - tick) / VISIBLE) * 100;
  const levels = [
    { name: "Take profit", price: TAKE_PROFIT, live: stage === 1 },
    { name: "Buy limit", price: TRIGGER, live: stage === 0 },
    { name: "Stop loss", price: STOP_LOSS, live: stage === 1 },
  ];

  return (
    <section className={s.order} aria-labelledby="order-title">
      <h3 id="order-title" className={s.title}>The life of a buy limit order</h3>
      <p className={s.intro}>
        Drag the price down to fill the order, then up or down to close it. This is an illustration with made-up prices, not a live market.
      </p>

      <div className={s.sheet}>
        <div className={s.chart}>
          {levels.map((l) => (
            <div key={l.name} className={s.level} data-live={l.live || undefined} style={{ top: `${top(l.price)}%` }}>
              <span>{l.name} <b>{money(l.price)}</b></span>
            </div>
          ))}
          <div className={s.plot}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline points={line.slice(first).map((v, i) => `${left(first + i)},${top(v)}`).join(" ")} />
            </svg>
            {[{ at: entry, label: "Filled" }, { at: exit, label: "Closed" }].map(({ at, label }) => at && at.tick >= first && (
              <span key={label} aria-hidden="true" className={s.mark} data-above={at.price > TRIGGER || undefined} style={{ left: `${left(at.tick)}%`, top: `${top(at.price)}%` }}>
                <span>{label}</span>
              </span>
            ))}
            <input type="range" className={s.price} aria-label="Price" aria-orientation="vertical"
              min={MIN} max={MAX} step={STEP} value={price} aria-valuetext={money(price)}
              onChange={(e) => dispatch(Number(e.target.value))} />
            <output className={s.reading} aria-hidden="true" style={{ top: `${top(price)}%` }}>{money(price)}</output>
          </div>
        </div>

        <div className={s.panel}>
          <svg viewBox="0 0 330 96" className={`${p.pipe} ${s.stages}`} aria-hidden="true">
            {STAGES.map((name, i) => (
              <g key={name} className={p.stage} data-now={i === stage || undefined} transform={`translate(${46 + i * 119} 40)`}>
                <rect x={-44} y={-32} width={88} height={64} />
                <text textAnchor="middle" y={6}>{name}</text>
              </g>
            ))}
            {[0, 1].map((i) => (
              <g key={i}>
                <path d={`M${96 + i * 119} 40H${115 + i * 119}`} />
                <path className={p.arrow} d="M0 0L-11 4.5V-4.5Z" transform={`translate(${115 + i * 119} 40)`} />
              </g>
            ))}
            <circle r={7} cy={72} className={`${p.packet} ${s.packet}`} style={{ transform: `translateX(${46 + stage * 119}px)` }} />
          </svg>
          <p className={s.status} role="status">{describe(order)}</p>
          <button type="button" className={p.textBtn} onClick={() => dispatch("reset")}>Place a new order</button>
        </div>
      </div>
    </section>
  );
}
