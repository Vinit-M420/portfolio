import Image from "next/image";
import Link from "next/link";
import type { ProjectType } from "@/types/projecttype";
import { Pipeline } from "./Pipeline";
import s from "./projects.module.css";

/** Every project gets the same 7:4 picture, cropped from the top. The data pipeline has no screen, so it gets a diagram. */
export function ProjectPicture({ project: { slug, image }, href, label, sizes, priority }: {
  project: ProjectType;
  href: string;
  /** Where the picture leads, for screen readers. */
  label: string;
  sizes: string;
  /** Only for a picture that is on screen when the page opens. */
  priority?: boolean;
}) {
  return (
    <Link href={href} aria-label={label} className={s.picture}>
      <span className={s.crop}>
        {slug === "reddit-data-pipeline"
          ? <Pipeline />
          : <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} />}
      </span>
    </Link>
  );
}
