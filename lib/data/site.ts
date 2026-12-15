export const SITE = {
  name: "Mupha Interior Design Limited",
  shortName: "Mupha Interior Design",
  rc: "RC No. 9774121",
  tagline: "Designing Space, Creating Lifestyle.",
  description:
    "Mupha Interior Design Limited is an Abuja-based interior design and finishing company specialising in gypsum board ceilings, POP ceiling designs, TV wall and feature wall installations, interior partitioning and soundproofing across Nigeria.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  phone: { display: "+234 902 208 5109", tel: "+2349022085109" },
  whatsapp: { display: "+234 810 677 5651", number: "2348106775651" },
  // Email is intentionally configurable: two different addresses appear in the supplied materials.
  email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim(),
  location: {
    locality: "Abuja",
    region: "Federal Capital Territory",
    country: "Nigeria",
    countryCode: "NG",
    display: "Abuja, FCT, Nigeria",
  },
} as const;

export function whatsappLink(message = "Hello Mupha Interior Design, I would like to make an enquiry about your interior design services.") {
  return `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export const PROCESS = [
  { title: "Initial Enquiry", text: "Tell us about the space and what you want to achieve, by form, phone or WhatsApp." },
  { title: "Consultation & Requirements", text: "We talk through your goals, preferences, lighting, finishes and practical constraints." },
  { title: "Assessment & Quotation", text: "We assess the project and prepare a clear quotation for the agreed scope of work." },
  { title: "Project Execution", text: "Our team carries out the installation and finishing work on site to the agreed design." },
  { title: "Final Review & Handover", text: "We review the finished work with you, address any final details, then hand the space over." },
] as const;

export const WHY = [
  { title: "Quality workmanship", text: "Clean lines, true edges and tidy joints: finishing is where gypsum and POP work shows its quality." },
  { title: "Attention to detail", text: "From cove lighting recesses to wall panel alignment, the small details decide how a room feels." },
  { title: "Practical interior solutions", text: "Designs that look good and also make sense for how the space is lit, used and maintained." },
  { title: "Professional project execution", text: "A defined process from enquiry to handover, so you know what is happening at each stage." },
  { title: "Residential and commercial work", text: "Homes, apartments, offices and public-facing spaces, each approached on its own terms." },
] as const;
