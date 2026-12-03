import { siteConfig } from "./site-config";

/** wa.me link with a prefilled message, or undefined when no WhatsApp number is configured. */
export function whatsappUrl(message: string): string | undefined {
  const number = siteConfig.contact.whatsapp;
  if (!number) return undefined;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function availabilityMessage(activityName?: string): string {
  const subject = activityName ? `${activityName} at Timlalin` : "your activities at Timlalin";
  return [
    `Hello ${siteConfig.name}, I would like to check availability for ${subject}.`,
    "Date: ",
    "Number of people: ",
    "Hotel / pickup: ",
  ].join("\n");
}
