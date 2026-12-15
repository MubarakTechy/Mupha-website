import type { EnquiryInput } from "@/lib/utils/validation";

/** Builds the pre-written WhatsApp message that is sent to Mupha's WhatsApp number. */
export function buildEnquiryMessage(v: EnquiryInput) {
  const title = v.type === "quote" ? "NEW QUOTE REQUEST" : "NEW WEBSITE ENQUIRY";
  const lines = [
    `*${title}* (from the Mupha website)`,
    "",
    `*Name:* ${v.name.trim()}`,
    `*Phone:* ${v.phone.trim()}`,
    `*Email:* ${v.email.trim()}`,
    `*Service:* ${v.service}`,
    `*Project location:* ${v.location.trim()}`,
    ...(v.propertyType ? [`*Property type:* ${v.propertyType}`] : []),
    ...(v.timeline ? [`*Timeline:* ${v.timeline}`] : []),
    "",
    `*Project description:*`,
    v.message.trim().slice(0, 1200),
  ];
  return lines.join("\n");
}