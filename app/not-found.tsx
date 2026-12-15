import Link from "next/link";
import { SITE } from "@/lib/data/site";

export default function NotFound() {
  return (
    <section className="py-28 sm:py-40">
      <div className="container-site max-w-2xl">
        <p className="eyebrow">404</p>
        <h1 className="h-display mt-4 text-5xl sm:text-6xl">This page could not be found.</h1>
        <p className="mt-5 text-graphite/75">The page may have moved. Try one of the links below or contact {SITE.shortName}.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-dark">Back to home</Link>
          <Link href="/projects" className="btn-outline">View projects</Link>
        </div>
      </div>
    </section>
  );
}
