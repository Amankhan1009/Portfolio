import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Writing } from "@/components/sections/Writing";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Projects />
        <Experience />
        <Writing />
        <About />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
