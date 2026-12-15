import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Academics } from "@/components/sections/Academics";
import { Certificates } from "@/components/sections/Certificates";
import { Projects } from "@/components/sections/Projects";
import { Employment } from "@/components/sections/Employment";
import { Contact } from "@/components/sections/Contact";

import { PageTransition } from "@/components/layout/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <div className="flex flex-col">
        <Hero />
        <About />
        <Academics />
        <Certificates />
        <Projects />
        <Employment />
        <Contact />
      </div>
    </PageTransition>
  );
}
