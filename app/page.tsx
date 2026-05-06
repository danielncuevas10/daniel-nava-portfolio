import Image from "next/image";
import Hero from "@/components/Hero/Hero";
import AboutMe from "@/components/AboutMe/AboutMe";
import Projects from "@/components/Projects/Projects";
import Bringing from "@/components/Bringing/Bringing";
import SkillsSpecs from "@/components/SkillsSpecs/SkillsSpects";
import Contact from "@/components/Contact/Contact";

export default function Home() {
  return (
    <div>
      <Hero />
      <AboutMe />
      <Projects />
      <SkillsSpecs />
      <Contact />
    </div>
  );
}
