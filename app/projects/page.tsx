import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { buildMetadata } from "@/lib/utils/seo";

export const metadata = buildMetadata({
  title: "Projects: Gypsum & POP Ceilings, TV Walls and Feature Walls",
  description:
    "Browse real interior projects by Mupha Interior Design in Abuja: POP and gypsum ceilings, TV walls, backlit feature walls and on-site work in progress.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Our work, in the details."
        lead="Photographs of completed and in-progress installations. Design visualisations are kept separate and clearly labelled."
        crumbs={[{ name: "Projects", path: "/projects" }]}
      />
      <section className="py-14 sm:py-20">
        <div className="container-site"><ProjectGallery /></div>
      </section>
      <CtaBand />
    </>
  );
}
