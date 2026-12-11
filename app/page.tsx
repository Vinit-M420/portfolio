import { About } from "@/components/about/About";
import { Hero } from "@/components/hero/Hero";
import { Projects } from "@/components/projects/Projects";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      {/* Experience goes here once the resume is ready */}
      <About />
    </>
  );
}
