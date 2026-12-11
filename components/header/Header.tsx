import { favouriteSong } from "@/items/site";
import { Record } from "./Record";
import s from "./header.module.css";

/** No navbar by choice: the page is short and reads in one direction. Only the record lives up here. */
export function Header() {
  if (!favouriteSong) return null;
  return (
    <header className={s.header}>
      <Record song={favouriteSong} />
    </header>
  );
}
