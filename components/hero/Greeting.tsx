import s from "./hero.module.css";

export function Greeting({ name }: { name: string }) {
  return (
    <h1 className={s.h1}>
      Hey I&apos;m <span className={s.name}>{name}.</span>
    </h1>
  );
}
