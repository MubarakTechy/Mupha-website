import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Process } from "@/components/sections/Process";
import { CtaBand } from "@/components/sections/CtaBand";
import { buildMetadata } from "@/lib/utils/seo";

export const metadata = buildMetadata({
  title: "Interior Designers in Abuja | Gypsum & POP Ceilings, TV Walls | Mupha Interior Design",
  description:
    "Mupha Interior Design is an interior design and finishing company in Abuja: gypsum ceilings, POP ceiling designs, TV and feature walls, partitioning and soundproofing across Nigeria. Request a quote.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesIndex />
      <FeaturedProjects />
      <WhyChoose />
      <Process />
      <CtaBand />
    </>
  );
}
