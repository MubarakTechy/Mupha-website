import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/data/site";

export function Intro() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">Who we are</p>
          <h2 className="h-display mt-4 text-4xl sm:text-5xl lg:text-6xl">
            Ceilings, walls and finishes, built with care in Abuja.
          </h2>
          <div className="mt-8 grid gap-6 text-base leading-relaxed text-graphite/80 sm:grid-cols-2">
            <p>
              {SITE.name} is an Abuja-based interior design and finishing company. We specialise in gypsum board systems and interior installations: ceilings, TV and feature walls, partitions and the detailed finishing that ties a space together.
            </p>
            <p>
              We work with homeowners, property developers, commercial property owners, architects and contractors across Nigeria, turning plain shells into rooms that feel considered, comfortable and complete.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/about" className="btn-dark">About Mupha</Link>
            <Link href="/services" className="font-semibold underline decoration-warmred decoration-2 underline-offset-8 hover:text-warmred">Our services</Link>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="relative mx-auto max-w-md pb-12 pr-10 lg:max-w-none">
            <Photo name="tray-ceiling" alt="Finished room with a recessed tray gypsum ceiling and downlights" ratio="aspect-[4/5]" sizes="(min-width:1024px) 36vw, 90vw" />
            <div className="absolute bottom-0 right-0 w-[48%] border-[6px] border-ivory">
              <Photo name="slat-tv-wall" alt="Slatted TV wall with LED lighting" ratio="aspect-square" sizes="(min-width:1024px) 16vw, 40vw" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
