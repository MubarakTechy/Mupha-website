"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { CATEGORIES, PROJECTS, STATUS_LABEL, type ProjectCategory } from "@/lib/data/projects";

const REAL: ProjectCategory[] = ["Ceiling Designs", "TV Walls", "Feature Walls", "Work in Progress"];

export function ProjectGallery() {
  const [cat, setCat] = useState<"All work" | ProjectCategory>("All work");

  const items = useMemo(
    () => (cat === "All work" ? PROJECTS.filter((p) => REAL.includes(p.category)) : PROJECTS.filter((p) => p.category === cat)),
    [cat]
  );
  const filters = ["All work", ...CATEGORIES] as const;

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={cat === f}
            onClick={() => setCat(f)}
            className={`min-h-[44px] shrink-0 border px-5 text-sm font-semibold transition ${cat === f ? "border-warmred bg-warmred text-ivory" : "border-graphite/25 hover:border-graphite"}`}
          >
            {f}
          </button>
        ))}
      </div>

      {cat === "Design Concepts" && (
        <p className="mt-6 border-l-2 border-warmred bg-ivory-deep p-4 text-sm text-graphite/80">
          These are design visualisations that show the kind of finish we build towards. They are not photographs of completed projects.
        </p>
      )}
      <p className="mt-6 text-sm text-graphite/60" aria-live="polite">{items.length} {items.length === 1 ? "image" : "images"}</p>

      <ul className="mt-4 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6 [&>li]:break-inside-avoid">
        {items.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="group block">
              <div className="overflow-hidden">
                <Photo name={p.image} alt={p.alt} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" priority={i < 2} imgClassName="transition duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-3">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-warmred">{p.category} · {STATUS_LABEL[p.status]}</p>
                <h3 className="mt-1 font-display text-xl leading-snug group-hover:text-warmred">{p.title}</h3>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
