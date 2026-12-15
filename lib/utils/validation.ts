import { SERVICES } from "@/lib/data/services";

export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Other / not sure yet"];
export const PROPERTY_OPTIONS = ["Residential (home / apartment)", "Commercial (office / shop / venue)", "Development / multiple units", "Other"];
export const TIMELINE_OPTIONS = ["As soon as possible", "Within 1 to 3 months", "Planning ahead", "Just exploring"];

export type EnquiryInput = {
  type: "contact" | "quote";
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
  propertyType?: string;
  timeline?: string;
  website?: string; // honeypot
};

export type FieldErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(v: EnquiryInput): FieldErrors {
  const e: FieldErrors = {};
  const name = v.name.trim();
  if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > 100) e.name = "Name is too long.";

  const digits = v.phone.replace(/[^\d]/g, "");
  if (!v.phone.trim()) e.phone = "Please enter a phone number.";
  else if (!/^[\d\s()+\-]+$/.test(v.phone) || digits.length < 7 || digits.length > 15) e.phone = "Enter a valid phone number, e.g. 0802 123 4567 or +234 802 123 4567.";

  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim()) || v.email.length > 150) e.email = "Enter a valid email address, e.g. name@example.com.";

  if (!v.service) e.service = "Please choose the service you need.";
  else if (!SERVICE_OPTIONS.includes(v.service)) e.service = "Please choose a service from the list.";

  const loc = v.location.trim();
  if (loc.length < 2) e.location = "Please tell us where the project is located.";
  else if (loc.length > 150) e.location = "Location is too long.";

  const msg = v.message.trim();
  if (msg.length < 15) e.message = "Please describe your project in at least a sentence (15+ characters).";
  else if (msg.length > 3000) e.message = "Description is too long (3000 characters maximum).";

  if (v.type === "quote") {
    if (v.propertyType && !PROPERTY_OPTIONS.includes(v.propertyType)) e.propertyType = "Please choose an option.";
  }
  return e;
}
