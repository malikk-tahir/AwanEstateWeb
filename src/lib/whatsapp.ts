import { siteConfig } from "@/config/site";
import type { InquiryValues } from "@/lib/validations";

// wa.me only accepts digits, so "+92 333-510 2235" style numbers are normalised.
const whatsappNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, "");

/** wa.me chat link to the owner's WhatsApp number with a pre-filled message. */
export function whatsappLink(message: string = siteConfig.contact.whatsappMessage) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Formats a contact-form inquiry as a WhatsApp message (*text* renders bold). */
export function inquiryMessage(values: InquiryValues) {
  const lines = [
    "*New property inquiry from the website*",
    "",
    `*Name:* ${values.fullName}`,
    `*Email:* ${values.email}`,
    `*Phone:* ${values.phone}`,
    `*Interested in:* ${values.interest}`,
  ];
  if (values.message) lines.push("", `*Message:*`, values.message);
  return lines.join("\n");
}
