"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { Photo } from "@/components/ui/Photo";

export function ServicesIndex() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-ivory-deep py-20 sm:py-28">
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="eyebrow">What we do</p>
          <h2 className="h-display mt-4 text-4xl sm:text-5xl lg:text-6xl">Six services, one finishing standard.</h2>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <ul className="lg:col-span-7">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className="border-t border-graphite/20 last:border-b">
                <Link
                  href={`/services/${s.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[72px_1fr] items-center gap-4 py-6 sm:grid-cols-[96px_1fr_auto] sm:gap-6 sm:py-7"
                >
                  <div className="lg:hidden">
                    <Photo name={s.image} alt={s.title} ratio="aspect-square" sizes="96px" hideBadge />
                  </div>
                  <div className="hidden font-display text-3xl text-graphite/30 transition group-hover:text-warmred lg:block">0{i + 1}</div>
                  <div className="col-start-2 lg:col-start-2">
                    <h3 className={`font-display text-2xl leading-tight transition sm:text-3xl ${active === i ? "text-warmred" : ""}`}>{s.title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-graphite/70">{s.summary}</p>
                  </div>
                  <ArrowUpRight className="hidden transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-warmred sm:block" size={26} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>

          <div className="relative hidden lg:col-span-5 lg:block" aria-hidden>
            <div className="sticky top-28 aspect-[4/5] overflow-hidden">
              {SERVICES.map((s, i) => (
                <div key={s.slug} className={`absolute inset-0 transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}>
                  <Photo name={s.image} alt="" ratio="h-full w-full" sizes="40vw" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
