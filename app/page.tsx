import { About } from "@/components/about/About";
import { Experience } from "@/components/experience/Experience";
import { Hero } from "@/components/hero/Hero";
import { Projects } from "@/components/projects/Projects";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <Projects />
      <Experience />
      <About />
    </>
  );
}
