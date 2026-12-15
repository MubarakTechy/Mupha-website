import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { SERVICES } from "@/lib/data/services";
import { buildMetadata } from "@/lib/utils/seo";

export const metadata = buildMetadata({
  title: "Interior Design & Finishing Services in Abuja",
  description:
    "Gypsum ceiling installation, POP ceiling designs, TV wall and feature walls, interior partitioning, soundproofing and interior finishing in Abuja and across Nigeria.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Interior installations and finishing, done properly."
        lead="Six specialist services for homes and commercial spaces in Abuja and across Nigeria. Each one is described below, with real photographs and a direct route to a quotation."
        crumbs={[{ name: "Services", path: "/services" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="container-site space-y-20 sm:space-y-28">
          {SERVICES.map((s, i) => (
            <article key={s.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <Reveal className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <Link href={`/services/${s.slug}`} className="group block overflow-hidden">
                  <Photo name={s.image} alt={`${s.title}: example of our work`} ratio="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]" sizes="(min-width:1024px) 46vw, 92vw" imgClassName="transition duration-700 group-hover:scale-105" />
                </Link>
              </Reveal>
              <Reveal delay={0.08} className={`lg:col-span-6 ${i % 2 ? "lg:order-1" : ""}`}>
                <span className="font-display text-5xl text-warmred/80">0{i + 1}</span>
                <h2 className="h-display mt-3 text-3xl sm:text-5xl">{s.title}</h2>
                <p className="mt-5 leading-relaxed text-graphite/80">{s.problem}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-warmred" aria-hidden />{b}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={`/services/${s.slug}`} className="btn-dark">Learn more <ArrowRight size={16} aria-hidden /></Link>
                  <Link href={`/get-a-quote?service=${encodeURIComponent(s.title)}`} className="btn-primary">Get a quote for this</Link>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
