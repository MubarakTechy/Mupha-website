import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { PROJECTS, STATUS_LABEL, type Project } from "@/lib/data/projects";

const pick = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;

function Item({ p, ratio, sizes, delay = 0 }: { p: Project; ratio: string; sizes: string; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <Link href={`/projects/${p.slug}`} className="group block">
        <div className="overflow-hidden">
          <Photo name={p.image} alt={p.alt} ratio={ratio} sizes={sizes} imgClassName="transition duration-700 group-hover:scale-105" />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-warmred">{p.category} · {STATUS_LABEL[p.status]}</p>
            <h3 className="mt-1.5 font-display text-2xl leading-snug">{p.title}</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-graphite/70">{p.description}</p>
          </div>
          <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-graphite/25 transition group-hover:border-warmred group-hover:bg-warmred group-hover:text-ivory" aria-hidden>
            <ArrowUpRight size={18} />
          </span>
        </div>
        <span className="sr-only">View project</span>
      </Link>
    </Reveal>
  );
}

export function FeaturedProjects() {
  const a = pick("layered-petal-feature-wall");
  const b = pick("cove-lit-geometric-ceiling");
  const c = pick("slatted-tv-wall-led-lighting");
  const d = pick("lobby-ceiling-light-channels");
  const e = pick("backlit-circle-cutout-wall");
  const sz = "(min-width:768px) 45vw, 92vw";
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Selected work</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl lg:text-6xl">The work speaks first.</h2>
          </div>
          <Link href="/projects" className="btn-outline self-start sm:self-auto">View all projects</Link>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
          <div className="space-y-14">
            <Item p={a} ratio="aspect-[4/5]" sizes={sz} />
            <Item p={c} ratio="aspect-[3/4]" sizes={sz} />
            <Item p={e} ratio="aspect-[4/5]" sizes={sz} />
          </div>
          <div className="space-y-14 md:pt-24">
            <Item p={b} ratio="aspect-[4/5]" sizes={sz} delay={0.1} />
            <Item p={d} ratio="aspect-[3/4]" sizes={sz} />
          </div>
        </div>
      </div>
    </section>
  );
}
