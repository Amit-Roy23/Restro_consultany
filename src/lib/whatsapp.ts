import { siteConfig } from "@/config/site";

/** Opening message for chats started from the website (the team reads English). */
export const WHATSAPP_GREETING =
  "Hello Resto Consultancy! I found you on your website and would like to discuss my restaurant / hospitality project.";

/** wa.me link to the official WhatsApp, with an optional pre-filled message. */
export function whatsappHref(
  text: string = WHATSAPP_GREETING,
  number = siteConfig.contact.whatsapp,
) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
