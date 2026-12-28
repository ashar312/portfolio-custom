import { PageLine } from "@/components/PageLine";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <main>
      {/* Lives here, not in the layout: it measures the plates once on mount, so
          it has to mount and unmount with the page that owns them. */}
      <PageLine />
      <Hero />
      <Manifesto />
      <Work />
      <Capabilities />
      <Clients />
      <About />
      <Contact />
    </main>
  );
}
