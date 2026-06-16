import Hero from "@/components/Hero/Hero";
import AboutMe from "@/components/AboutMe/AboutMe";
import Projects from "@/components/Projects/Projects";
import SkillsSpecs from "@/components/SkillsSpecs/SkillsSpecs";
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
