import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SERVICE_OPTIONS } from "@/lib/utils/validation";
import { PROCESS } from "@/lib/data/site";
import { buildMetadata } from "@/lib/utils/seo";

export const metadata = buildMetadata({
  title: "Get a Quote: Interior Design & Finishing in Abuja",
  description: "Request a quotation from Mupha Interior Design for gypsum ceilings, POP designs, TV walls, partitioning, soundproofing or interior finishing in Abuja and across Nigeria.",
  path: "/get-a-quote",
});

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const preset = service && SERVICE_OPTIONS.includes(service) ? service : "";
  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title="Tell us what you need."
        lead="Share a few details about your project and we will come back to you about the next steps toward a quotation."
        crumbs={[{ name: "Get a Quote", path: "/get-a-quote" }]}
      />
      <section className="py-14 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:order-1 lg:col-span-7">
            <EnquiryForm type="quote" defaultService={preset} />
          </div>
          <aside className="lg:col-span-5">
            <h2 className="h-display text-3xl">What happens next</h2>
            <ol className="mt-6 divide-y divide-graphite/15 border-y border-graphite/15">
              {PROCESS.slice(1, 5).map((s, i) => (
                <li key={s.title} className="flex gap-4 py-5">
                  <span className="font-display text-3xl leading-none text-warmred">0{i + 1}</span>
                  <div><h3 className="font-semibold">{s.title}</h3><p className="mt-1 text-sm text-graphite/70">{s.text}</p></div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-graphite/65">Photos, drawings or inspiration images help. You can send them on WhatsApp after submitting your request.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
