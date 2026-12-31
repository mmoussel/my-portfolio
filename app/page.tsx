import About from "@/components/about";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Intro from "@/components/intro";
import Projects from "@/components/projects";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <main className="page-gutter">
      {/* data-column: the 3D background reads its edges to find the margins. */}
      <div
        data-column
        className="mx-auto flex max-w-5xl flex-col gap-24 pb-24 sm:gap-40 sm:pb-40"
      >
        <Intro />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </div>
    </main>
  );
}
