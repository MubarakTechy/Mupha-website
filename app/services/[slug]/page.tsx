import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { SERVICES, getService } from "@/lib/data/services";
import { whatsappLink } from "@/lib/data/site";
import { IMAGES } from "@/lib/data/images";
import { buildMetadata, serviceJsonLd } from "@/lib/utils/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}`, image: IMAGES[s.image].src });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = SERVICES.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd data={serviceJsonLd({ name: s.title, description: s.seoDescription, path: `/services/${s.slug}` })} />
      <PageHero
        eyebrow="Service"
        title={s.title}
        lead={s.summary}
        crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <Photo name={s.image} alt={`${s.title}: example from Mupha Interior Design`} ratio="aspect-[4/5]" sizes="(min-width:1024px) 46vw, 92vw" priority />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="eyebrow">The problem it solves</p>
            <h2 className="h-display mt-3 text-3xl sm:text-4xl">Why this matters for your space.</h2>
            <p className="mt-5 leading-relaxed text-graphite/80">{s.problem}</p>
            <h2 className="h-display mt-12 text-3xl sm:text-4xl">How we approach it</h2>
            {s.approach.map((p) => <p key={p.slice(0, 20)} className="mt-4 leading-relaxed text-graphite/80">{p}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="bg-graphite py-16 text-ivory sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-display text-3xl sm:text-4xl">Benefits to you</h2>
            <ul className="mt-6 space-y-4">
              {s.benefits.map((b) => (
                <li key={b} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-warmred" aria-hidden />{b}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h-display text-3xl sm:text-4xl">Typical applications</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.applications.map((a) => <li key={a} className="border border-ivory/25 px-4 py-2 text-sm">{a}</li>)}
            </ul>
            <p className="mt-8 border-l-2 border-warmred pl-4 text-sm leading-relaxed text-ivory/75">{s.local}</p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-site">
          <h2 className="h-display text-3xl sm:text-4xl">More from this service</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {s.gallery.slice(0, 4).map((g) => (
              <Photo key={g} name={g} alt={`${s.short} photograph`} ratio="aspect-[3/4]" sizes="(min-width:768px) 22vw, 46vw" />
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={`/get-a-quote?service=${encodeURIComponent(s.title)}`} className="btn-primary">Request a quote for {s.short.toLowerCase()}</Link>
            <a href={whatsappLink(s.waMessage)} target="_blank" rel="noopener noreferrer" className="btn-dark"><MessageCircle size={17} aria-hidden /> Ask on WhatsApp</a>
            <Link href="/projects" className="btn-outline">See our projects</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-graphite/15 py-14">
        <div className="container-site">
          <h2 className="font-display text-2xl">Other services</h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/services/${o.slug}`} className="font-semibold underline decoration-warmred decoration-2 underline-offset-8 hover:text-warmred">{o.title}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
