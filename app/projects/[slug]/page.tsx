import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Photo } from "@/components/ui/Photo";
import { CtaBand } from "@/components/sections/CtaBand";
import { IMAGES } from "@/lib/data/images";
import { PROJECTS, STATUS_LABEL, getProject } from "@/lib/data/projects";
import { getService } from "@/lib/data/services";
import { whatsappLink } from "@/lib/data/site";
import { buildMetadata } from "@/lib/utils/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.title}: ${p.category}`,
    description: `${p.description} A ${STATUS_LABEL[p.status].toLowerCase()} from Mupha Interior Design, Abuja.`,
    path: `/projects/${p.slug}`,
    image: IMAGES[p.image].src,
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const service = p.service ? getService(p.service) : undefined;
  const related = PROJECTS.filter((o) => o.category === p.category && o.slug !== p.slug).slice(0, 3);
  const msg = `Hello Mupha Interior Design, I saw "${p.title}" on your website and would like to enquire about something similar.`;

  return (
    <>
      <section className="py-10 sm:py-14">
        <div className="container-site">
          <Breadcrumbs items={[{ name: "Projects", path: "/projects" }, { name: p.title, path: `/projects/${p.slug}` }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Photo name={p.image} alt={p.alt} sizes="(min-width:1024px) 58vw, 92vw" priority />
            </div>
            <div className="lg:col-span-5 lg:pt-6">
              <p className="eyebrow">{p.category} · {STATUS_LABEL[p.status]}</p>
              <h1 className="h-display mt-4 text-4xl sm:text-5xl">{p.title}</h1>
              <p className="mt-6 leading-relaxed text-graphite/80">{p.description}</p>
              {p.status === "concept" && <p className="mt-4 border-l-2 border-warmred bg-ivory-deep p-4 text-sm">This is a design visualisation, not a photograph of a completed project.</p>}
              {p.status === "in-progress" && <p className="mt-4 border-l-2 border-warmred bg-ivory-deep p-4 text-sm">Photographed on site while the work was still under construction.</p>}
              {service && (
                <p className="mt-6 text-sm">Related service: <Link href={`/services/${service.slug}`} className="font-semibold underline decoration-warmred decoration-2 underline-offset-4 hover:text-warmred">{service.title}</Link></p>
              )}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link href={`/get-a-quote${service ? `?service=${encodeURIComponent(service.title)}` : ""}`} className="btn-primary">Request something similar</Link>
                <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="btn-dark"><MessageCircle size={17} aria-hidden /> Enquire on WhatsApp</a>
              </div>
              <Link href="/projects" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold hover:text-warmred"><ArrowLeft size={16} aria-hidden /> All projects</Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-graphite/15 py-14 sm:py-20">
          <div className="container-site">
            <h2 className="h-display text-3xl">More {p.category.toLowerCase()}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/projects/${r.slug}`} className="group block">
                    <Photo name={r.image} alt={r.alt} ratio="aspect-[4/5]" sizes="(min-width:640px) 30vw, 92vw" imgClassName="transition duration-700 group-hover:scale-105" />
                    <h3 className="mt-3 font-display text-xl group-hover:text-warmred">{r.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
