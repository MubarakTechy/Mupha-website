import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SITE, whatsappLink } from "@/lib/data/site";

export function CtaBand({ title = "Let’s Bring Your Space to Life.", text = "Tell us about your project and we will respond with the next steps toward a quotation." }: { title?: string; text?: string }) {
  return (
    <section className="bg-ivory-deep">
      <div className="container-site grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">Start a project</p>
          <h2 className="h-display mt-4 text-4xl sm:text-6xl">{title}</h2>
          <p className="mt-5 max-w-xl text-graphite/75">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/get-a-quote" className="btn-primary">Request a Quote</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-dark"><MessageCircle size={17} aria-hidden /> WhatsApp</a>
            <a href={`tel:${SITE.phone.tel}`} className="btn-outline"><Phone size={16} aria-hidden /> {SITE.phone.display}</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <Photo name="organic-wall" alt="Sculpted backlit wall panel with wave edges and circular cut-out" ratio="aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width:1024px) 38vw, 92vw" hideBadge />
        </Reveal>
      </div>
    </section>
  );
}
