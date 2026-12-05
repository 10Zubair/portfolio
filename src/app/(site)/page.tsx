import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
// Hidden for now; restore together with <OtherWork /> below.
// import { OtherWork } from "@/components/sections/other-work";
import { Stats } from "@/components/sections/stats";
import { Work } from "@/components/sections/work";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Work />
      <Experience />
      <Capabilities />
      {/* <OtherWork /> */}
      <Contact />
    </>
  );
}
