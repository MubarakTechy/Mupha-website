
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Instagram,
  Music2,
} from "lucide-react";
import { NAV, SITE } from "@/lib/data/site";
import { SERVICES } from "@/lib/data/services";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/muphainterio/",
    icon: Instagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@muphainteriordesign",
    icon: Music2,
  },
  {
    label: "X",
    href: "https://x.com/UMupha84448",
    icon: null,
  },
];

const WHATSAPP_NUMBER = "2348106775651";
const PHONE_NUMBER = "+2348106775651";
const EMAIL = "muphainterior@gmail.com";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-graphite text-ivory">
      <div className="container-site px-5 py-14 sm:px-8 sm:py-16 lg:py-20">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-12 lg:gap-12">

          {/* Brand Section */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-4">

            {/* Logo */}
            <Link
              href="/"
              aria-label={`${SITE.name} homepage`}
              className="inline-flex max-w-full bg-ivory p-3 sm:p-4"
            >
              <Image
                src="/images/logo/mupha-logo.png"
                alt={`${SITE.name} logo`}
                width={548}
                height={167}
                priority={false}
                className="h-auto max-h-12 w-auto max-w-full object-contain sm:max-h-14"
              />
            </Link>

            {/* Description */}
            <p className="mt-6 max-w-md text-sm leading-7 text-ivory/70 sm:text-base">
              {SITE.description}
            </p>

            {/* CTA */}
            <Link
              href="/get-a-quote"
              className="btn-primary mt-7 inline-flex w-full items-center justify-center rounded-[20px] px-6 py-3 text-sm sm:w-auto"
            >
              Request a Quote
            </Link>

            {/* Social Links */}
            <div className="mt-9">
              <h2 className="eyebrow !font-sans">
                Follow Us
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Mupha Interior Design on ${social.label}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/15 text-ivory/80 transition-all duration-300 hover:border-warmred hover:bg-warmred hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warmred"
                    >
                      {Icon ? (
                        <Icon size={19} aria-hidden />
                      ) : (
                        <span className="text-base font-bold" aria-hidden>
                          𝕏
                        </span>
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Explore */}
          <div className="min-w-0 lg:col-span-2">
            <h2 className="eyebrow !font-sans">
              Explore
            </h2>

            <ul className="mt-5 space-y-4 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="inline-block break-words text-ivory/75 transition-colors duration-300 hover:text-warmred"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  href="/get-a-quote"
                  className="inline-block text-ivory/75 transition-colors duration-300 hover:text-warmred"
                >
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="min-w-0 lg:col-span-3">
            <h2 className="eyebrow !font-sans">
              Services
            </h2>

            <ul className="mt-5 space-y-4 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-block break-words text-ivory/75 transition-colors duration-300 hover:text-warmred"
                  >
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-3">
            <h2 className="eyebrow !font-sans">
              Contact
            </h2>

            <ul className="mt-5 space-y-5 text-sm text-ivory/75">

              {/* Phone */}
              <li className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-warmred"
                  aria-hidden
                />

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="break-words transition-colors hover:text-warmred"
                >
                  08106775651
                </a>
              </li>

              {/* WhatsApp */}
              <li className="flex items-start gap-3">
                <MessageCircle
                  size={18}
                  className="mt-0.5 shrink-0 text-warmred"
                  aria-hidden
                />

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words transition-colors hover:text-warmred"
                >
                  WhatsApp 08106775651
                </a>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3">
                <Mail
                  size={18}
                  className="mt-0.5 shrink-0 text-warmred"
                  aria-hidden
                />

                <a
                  href={`mailto:${EMAIL}`}
                  className="min-w-0 break-all transition-colors hover:text-warmred"
                >
                  {EMAIL}
                </a>
              </li>

              {/* Location */}
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-warmred"
                  aria-hidden
                />

                <span className="min-w-0 break-words leading-relaxed">
                  {SITE.location.display}
                </span>
              </li>

            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-14 border-t border-ivory/10 pt-7 sm:mt-16 sm:pt-8">
          <div className="flex flex-col gap-4 text-center text-xs leading-relaxed text-ivory/50 sm:flex-row sm:items-center sm:justify-between sm:text-left">

            <p>
              © {new Date().getFullYear()} {SITE.name}. {SITE.rc}.
            </p>

            <a href="https://www.worbixagency.com.ng" target="_blank" rel="noopener noreferrer" className="max-w-xl italic sm:text-right">
              {"Design and development by  WorbixAgency"}
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
}
