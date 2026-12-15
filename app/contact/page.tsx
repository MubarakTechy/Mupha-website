import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SITE, whatsappLink } from "@/lib/data/site";
import { buildMetadata } from "@/lib/utils/seo";

export const metadata = buildMetadata({
  title: "Contact Mupha Interior Design: Abuja, Nigeria",
  description: "Contact Mupha Interior Design in Abuja by phone, WhatsApp or enquiry form for gypsum ceilings, POP designs, TV walls, partitioning and interior finishing.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your space."
        lead="Call, message us on WhatsApp or send an enquiry. The quickest way to get started is to tell us what you need and where the project is."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <section className="py-14 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <aside className="space-y-6 lg:col-span-5">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-[#1f9d55] p-6 text-white transition hover:bg-[#178246]">
              <MessageCircle size={32} aria-hidden />
              <span><span className="block text-lg font-semibold">Chat on WhatsApp</span><span className="text-sm text-white/85">{SITE.whatsapp.display}</span></span>
            </a>
            <ul className="divide-y divide-graphite/15 border border-graphite/15 bg-white/60">
              <li className="flex gap-4 p-5">
                <Phone className="mt-1 shrink-0 text-warmred" size={20} aria-hidden />
                <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-graphite/55">Phone</p><a href={`tel:${SITE.phone.tel}`} className="mt-1 block text-lg font-semibold hover:text-warmred">{SITE.phone.display}</a></div>
              </li>
              {SITE.email && (
                <li className="flex gap-4 p-5">
                  <Mail className="mt-1 shrink-0 text-warmred" size={20} aria-hidden />
                  <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-graphite/55">Email</p><a href={`mailto:${SITE.email}`} className="mt-1 block break-all text-lg font-semibold hover:text-warmred">{SITE.email}</a></div>
                </li>
              )}
              <li className="flex gap-4 p-5">
                <MapPin className="mt-1 shrink-0 text-warmred" size={20} aria-hidden />
                <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-graphite/55">Location</p><p className="mt-1 text-lg font-semibold">{SITE.location.display}</p><p className="mt-1 text-sm text-graphite/65">Serving clients across Nigeria</p></div>
              </li>
            </ul>
            <p className="text-sm text-graphite/60">{SITE.name} · {SITE.rc}</p>
          </aside>
          <div className="lg:col-span-7">
            <h2 className="h-display text-3xl sm:text-4xl">Send an enquiry</h2>
            <p className="mb-8 mt-3 text-graphite/70">All fields are required so we can respond properly.</p>
            <EnquiryForm type="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
