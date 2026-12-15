import { Reveal } from "@/components/ui/Reveal";
import { WHY } from "@/lib/data/site";

export function WhyChoose() {
  return (
    <section className="bg-graphite py-20 text-ivory sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Why Mupha</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl">What you can expect from working with us.</h2>
          </div>
        </div>
        <ul className="lg:col-span-8">
          {WHY.map((w, i) => (
            <li key={w.title} className="border-t border-ivory/15 last:border-b">
              <Reveal delay={i * 0.04}>
                <div className="grid grid-cols-[3rem_1fr] gap-4 py-7 sm:grid-cols-[5rem_1fr_1.2fr] sm:gap-6 sm:py-9">
                  <span className="font-display text-3xl text-warmred sm:text-4xl">0{i + 1}</span>
                  <h3 className="font-display text-2xl leading-tight sm:text-3xl">{w.title}</h3>
                  <p className="col-start-2 text-sm leading-relaxed text-ivory/70 sm:col-start-3 sm:text-base">{w.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
