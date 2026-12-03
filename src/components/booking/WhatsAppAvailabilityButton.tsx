import { WhatsAppIcon } from "@/components/ui/icons";
import { availabilityMessage, whatsappUrl } from "@/lib/whatsapp";

type WhatsAppAvailabilityButtonProps = {
  /** Activity or trip name, added to the prefilled message. */
  activityName?: string;
  label?: string;
  className?: string;
  /** Square icon button; the label becomes its accessible name. */
  iconOnly?: boolean;
};

/** Opens WhatsApp with an availability request for the activity already written. */
export function WhatsAppAvailabilityButton({
  activityName,
  label = "Check Availability on WhatsApp",
  className = "",
  iconOnly = false,
}: WhatsAppAvailabilityButtonProps) {
  const href = whatsappUrl(availabilityMessage(activityName));
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={iconOnly ? label : undefined}
      title={iconOnly ? label : undefined}
      className={`inline-flex min-h-12 items-center justify-center gap-3 bg-[#1f7a4d] ${iconOnly ? "min-w-12 px-0" : "px-6 py-2.5"} text-center text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-[#17603c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] ${className}`}
    >
      <WhatsAppIcon className={`${iconOnly ? "size-6" : "size-5"} shrink-0`} />
      {!iconOnly && <span>{label}</span>}
    </a>
  );
}
