import { Reveal } from "@/components/ui/Reveal";
import { PROCESS } from "@/lib/data/site";

export function Process() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="eyebrow">How it works</p>
          <h2 className="h-display mt-4 text-4xl sm:text-5xl lg:text-6xl">From first message to handover.</h2>
        </div>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
          <span aria-hidden className="absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-px bg-graphite/20 md:left-0 md:top-[1.35rem] md:h-px md:w-full" />
          {PROCESS.map((s, i) => (
            <li key={s.title} className="relative pl-14 md:pl-0 md:pt-14">
              <Reveal delay={i * 0.07}>
                <span className="absolute left-0 top-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center bg-warmred font-display text-lg text-ivory md:top-0">{i + 1}</span>
                <h3 className="font-display text-xl leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite/70">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
