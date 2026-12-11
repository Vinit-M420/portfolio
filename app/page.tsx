import { About } from "@/components/about/About";
import { Experience } from "@/components/experience/Experience";
import { Hero } from "@/components/hero/Hero";
import { Projects } from "@/components/projects/Projects";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <About />
    </>
  );
}
