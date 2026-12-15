"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { NAV, SITE } from "@/lib/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-graphite/10 bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
      <div className="container-site flex h-[68px] items-center justify-between gap-4 lg:h-20">
        <Link href="/" aria-label={`${SITE.name}, home`} className="shrink-0">
          <Image src="/images/logo/mupha-logo.png" alt={`${SITE.name} logo`} width={548} height={167} priority className="h-10 w-auto sm:h-11 lg:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`relative py-2 text-sm font-semibold tracking-wide transition hover:text-warmred ${active(n.href) ? "text-warmred" : "text-graphite"}`}
            >
              {n.label}
              {active(n.href) && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-warmred" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${SITE.phone.tel}`} className="hidden items-center gap-2 text-sm font-semibold xl:flex" aria-label={`Call ${SITE.phone.display}`}>
            <Phone size={15} className="text-warmred" aria-hidden /> {SITE.phone.display}
          </a>
          <Link href="/get-a-quote" className="btn-primary hidden !min-h-[44px] sm:inline-flex">Get a Quote</Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-graphite/20 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-graphite text-ivory lg:hidden"
          >
            <nav aria-label="Mobile" className="container-site flex min-h-full flex-col justify-between py-8">
              <ul>
                {NAV.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }} className="border-b border-ivory/10">
                    <Link href={n.href} className={`flex items-center justify-between py-5 font-display text-3xl ${active(n.href) ? "text-warmred" : ""}`}>
                      {n.label}
                      <span className="text-xs font-sans text-ivory/40">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 space-y-3">
                <Link href="/get-a-quote" className="btn-primary w-full">Get a Quote</Link>
                <a href={`tel:${SITE.phone.tel}`} className="btn-outline-light w-full"><Phone size={16} aria-hidden /> {SITE.phone.display}</a>
                <p className="pt-3 text-center text-xs text-ivory/50">{SITE.location.display}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
