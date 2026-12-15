"use client";

import Link from "next/link";
import { SITE } from "@/lib/data/site";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="py-28 sm:py-40">
      <div className="container-site max-w-2xl">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="h-display mt-4 text-5xl">We hit an unexpected problem.</h1>
        <p className="mt-5 text-graphite/75">Please try again. If it continues, call {SITE.phone.display}.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button onClick={reset} className="btn-dark">Try again</button>
          <Link href="/" className="btn-outline">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
