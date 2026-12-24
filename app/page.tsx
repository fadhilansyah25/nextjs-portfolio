import About from "@/components/about";
import Contact from "@/components/contact";
import Educations from "@/components/educations";
import Exprerience from "@/components/experience";
import Intro from "@/components/intro";
import SectionDivider from "@/components/section-divider";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <main className="flex flex-col items-center px-4">
      <Intro />
      <SectionDivider />
      <About />
      <Skills />
      <Exprerience />
      <Educations />
      <Contact />
    </main>
  );
}
