
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/data/site";

const heroImages = [
  "/images/logo/interior-1.jpg",
  "/images/logo/interior-2.jpg",
  "/images/logo/interior-5.jpg",
  "/images/logo/interior-4.jpg",
];

export function Hero() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-graphite text-ivory sm:min-h-[740px] lg:min-h-[800px]"
      aria-label="Mupha Interior Design introduction"
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0 -z-20 bg-graphite">
        {heroImages.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              activeImage === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image}
              alt=""
              fill
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              quality={75}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/50" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />

      {/* Content */}
      <div className="container-site relative z-10 w-full py-24 sm:py-28 lg:py-32">
        <div className="max-w-4xl">
          <Reveal>
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-warmred" />

              <p className="eyebrow !text-ivory/90">
                Interior Design &amp; Finishing · Abuja, Nigeria
              </p>
            </div>

            {/* Heading */}
            <h1 className="h-display mt-7 max-w-4xl text-5xl leading-[1.08] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              Transforming Spaces Into{" "}
              <span className="italic text-warmred">
                Places
              </span>{" "}
              You’ll Love.
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              From beautifully designed ceilings to refined interior
              finishes, Mupha Interior Design brings craftsmanship
              and thoughtful design together to transform residential
              and commercial spaces.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/projects"
                className="btn-outline-light inline-flex items-center justify-center gap-3"
              >
                Explore Our Projects
                <ArrowRight size={17} aria-hidden />
              </Link>

              <Link
                href="/get-a-quote"
                className="btn-primary inline-flex items-center justify-center gap-3"
              >
                Request a Quote
                <ArrowUpRight size={17} aria-hidden />
              </Link>
            </div>

            {/* Tagline */}
            <p className="mt-12 max-w-lg border-l-2 border-warmred pl-5 font-display text-lg italic text-white/90 sm:text-xl">
              {SITE.tagline}
            </p>
          </Reveal>
        </div>

        {/* Slideshow Navigation */}
        <div className="mt-16 flex items-center gap-3">
          {heroImages.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Show background image ${index + 1}`}
              aria-pressed={activeImage === index}
              className={`h-1 rounded-full transition-all duration-500 ${
                activeImage === index
                  ? "w-12 bg-warmred"
                  : "w-6 bg-white/50 hover:bg-white"
              }`}
            />
          ))}

          <span className="ml-3 text-xs tracking-[0.2em] text-white/60">
            0{activeImage + 1} / 0{heroImages.length}
          </span>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-white/10">
        <div className="h-full w-1/3 bg-warmred" />
      </div>
    </section>
  );
}
