import { BookActivityButton } from "@/components/booking/BookActivityButton";
import { WhatsAppAvailabilityButton } from "@/components/booking/WhatsAppAvailabilityButton";

type StickyMobileBookBarProps = {
  activitySlug: string;
  activityName: string;
  price?: string;
  label?: string;
};

/** Fixed bottom book CTA (plus WhatsApp) for activity/destination detail pages on small screens. */
export function StickyMobileBookBar({
  activitySlug,
  activityName,
  price,
  label = "Book now",
}: StickyMobileBookBarProps) {
  return (
    <div
      data-mobile-book-bar
      className="fixed inset-x-0 bottom-0 z-40 border-t border-sand-line bg-sand/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(28,25,23,0.08)] backdrop-blur-sm lg:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-charcoal">{activityName}</p>
          {price ? (
            <p className="truncate font-display text-lg font-semibold text-orange-deep">
              {/* "From €30": the full wording is cut off next to the two buttons on phones. */}
              {price.replace(" per person", "")}
            </p>
          ) : (
            <p className="truncate text-xs text-muted">Price on enquiry · pay on arrival</p>
          )}
        </div>
        <WhatsAppAvailabilityButton activityName={activityName} iconOnly className="shrink-0" />
        <BookActivityButton
          label={label}
          activitySlug={activitySlug}
          activityName={activityName}
          className="shrink-0 min-h-12 px-5"
          withArrow
        />
      </div>
    </div>
  );
}
