import type { Metadata } from "next";
import { SITE } from "@/lib/data/site";

const DEFAULT_OG = "/images/og-default.jpg";

export function buildMetadata({
  title,
  description,
  path = "/",
  image = DEFAULT_OG,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.shortName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_NG",
      siteName: SITE.name,
      title: fullTitle,
      description,
      url: path,
      images: [{ url: image, width: 1200, height: 630, alt: `${SITE.name}: ${SITE.tagline}` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

const abs = (p: string) => `${SITE.url}${p}`;

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": abs("/#business"),
    name: SITE.name,
    alternateName: SITE.shortName,
    slogan: SITE.tagline,
    description: SITE.description,
    url: abs("/"),
    logo: abs("/images/logo/mupha-logo.png"),
    image: abs("/images/og-default.jpg"),
    telephone: SITE.phone.tel,
    ...(SITE.email ? { email: SITE.email } : {}),
    identifier: "RC 9774121",
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location.locality,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.countryCode,
    },
    areaServed: [
      { "@type": "City", name: "Abuja" },
      { "@type": "Country", name: "Nigeria" },
    ],
    contactPoint: [
      { "@type": "ContactPoint", telephone: SITE.phone.tel, contactType: "customer service", areaServed: "NG", availableLanguage: "English" },
    ],
    knowsAbout: ["Gypsum board ceilings", "POP ceiling design", "TV wall design", "Interior partitioning", "Soundproofing", "Interior finishing"],
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs("/#organization"),
    name: SITE.name,
    url: abs("/"),
    logo: abs("/images/logo/mupha-logo.png"),
    slogan: SITE.tagline,
    telephone: SITE.phone.tel,
  };
}

export function websiteJsonLd() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: SITE.name, publisher: { "@id": abs("/#organization") } };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function serviceJsonLd(s: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: abs(s.path),
    provider: { "@id": abs("/#business") },
    areaServed: [{ "@type": "City", name: "Abuja" }, { "@type": "Country", name: "Nigeria" }],
  };
}
