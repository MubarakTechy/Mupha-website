import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { SERVICES } from "@/lib/data/services";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/utils/seo";

export const metadata = buildMetadata({
  title: "About Mupha Interior Design: Interior Design Company in Abuja",
  description:
    "Learn about Mupha Interior Design Limited (RC 9774121), an Abuja interior design and finishing company specialising in gypsum ceilings, POP designs, feature walls and partitioning.",
  path: "/about",
});

const CLIENTS = ["Homeowners", "Residential property developers", "Commercial property owners", "Architects", "Building contractors", "Property investors", "Businesses improving their interiors"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Designing space, creating lifestyle."
        lead="Mupha Interior Design Limited is an Abuja-based company focused on interior installations, gypsum board systems and the finishing that makes a space feel complete."
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Who we are</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl">An Abuja interior design and finishing company.</h2>
            <div className="mt-8 space-y-5 leading-relaxed text-graphite/80">
              <p>{SITE.name} designs and installs the interior elements that define how a space looks and feels: suspended gypsum and POP ceilings, TV and feature walls, partitions and acoustic treatments, finished with attention to the details that clients notice most.</p>
              <p>We are registered in Nigeria ({SITE.rc}) and operate from Abuja, Federal Capital Territory, taking on residential and commercial projects for clients across the country.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <Photo name="lobby-ceiling" alt="Lobby ceiling with sculpted triangular light channels" ratio="aspect-[3/4]" sizes="(min-width:1024px) 22vw, 46vw" />
              <Photo name="floating-layered-ceiling-concept" alt="Triangular feature wall with LED edge lighting and wood slats" ratio="aspect-[3/4] mt-10" sizes="(min-width:1024px) 22vw, 46vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-graphite py-20 text-ivory sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">What we stand for</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl">Craft, clarity and finish.</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            {[
              ["Considered design", "We look at how a room is used and lit before deciding what its ceiling or feature wall should do."],
              ["Honest communication", "Clear scope, clear quotation and a straightforward process, so you know what to expect."],
              ["Careful finishing", "Joints, edges and lighting recesses are where quality shows, so we treat them as the main event."],
              ["Practical solutions", "Designs that suit your budget, your building and the way you live or work."],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-warmred pt-5">
                <h3 className="font-display text-2xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">Areas of specialisation</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl">What we install and finish.</h2>
            <ul className="mt-8 divide-y divide-graphite/15 border-y border-graphite/15">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="flex items-center justify-between py-4 font-semibold hover:text-warmred">{s.title} <span aria-hidden>→</span></Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow">Who we work with</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl">Clients of every size.</h2>
            <p className="mt-6 leading-relaxed text-graphite/80">From a single living room to multi-unit developments, we work with:</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {CLIENTS.map((c) => <li key={c} className="border border-graphite/25 px-4 py-2 text-sm">{c}</li>)}
            </ul>
            <div className="mt-10 border-l-2 border-warmred bg-ivory-deep p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-graphite/60">Business details</p>
              <dl className="mt-3 space-y-1.5 text-sm">
                <div className="flex gap-2"><dt className="font-semibold">Company:</dt><dd>{SITE.name}</dd></div>
                <div className="flex gap-2"><dt className="font-semibold">Registration:</dt><dd>{SITE.rc}</dd></div>
                <div className="flex gap-2"><dt className="font-semibold">Based in:</dt><dd>{SITE.location.display}</dd></div>
                <div className="flex gap-2"><dt className="font-semibold">Serving:</dt><dd>Clients across Nigeria</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
