import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Academics } from "@/components/sections/Academics";
import { Certificates } from "@/components/sections/Certificates";
import { Projects } from "@/components/sections/Projects";
import { Employment } from "@/components/sections/Employment";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="page-enter flex flex-col">
      <Hero />
      <About />
      <Academics />
      <Certificates />
      <Projects />
      <Employment />
      <Contact />
    </div>
  );
}
