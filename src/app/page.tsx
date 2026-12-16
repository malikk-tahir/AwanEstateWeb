import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ParallaxBand } from "@/components/sections/ParallaxBand";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { CallToAction } from "@/components/sections/CallToAction";
import { Values } from "@/components/sections/Values";
import { Team } from "@/components/sections/Team";
import { Awards } from "@/components/sections/Awards";
import { Brands } from "@/components/sections/Brands";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <ParallaxBand />
      <Services />
      <Projects />
      <CallToAction />
      <Team />
      <Values />
      <Awards />
      <Brands />
      <Contact />
    </main>
  );
}
