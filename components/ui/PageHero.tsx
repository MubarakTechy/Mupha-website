import { Breadcrumbs } from "./Breadcrumbs";
import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs: { name: string; path: string }[];
}) {
  return (
    <section className="bg-graphite text-ivory">
      <div className="container-site pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
        <Breadcrumbs items={crumbs} light />
        <Reveal>
          <p className="eyebrow mt-10">{eyebrow}</p>
          <h1 className="h-display mt-4 max-w-4xl text-[2.5rem] sm:text-6xl lg:text-7xl">{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">{lead}</p>}
        </Reveal>
      </div>
    </section>
  );
}
