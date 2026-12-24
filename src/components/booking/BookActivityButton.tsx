import type { Variant } from "@/components/ui/ButtonLink";
import { getPublishedActivities } from "@/content/activities";
import { getPublishedDestinations } from "@/content/destinations";
import { getPublishedPackages } from "@/content/packages";
import { siteConfig } from "@/lib/site-config";
import { bookingLimits, GENERAL_ENQUIRY } from "@/lib/validation";
import type { ActivityOption } from "./BookingForm";
import { BookingDialog } from "./BookingDialog";

export function getBookingActivityOptions(): ActivityOption[] {
  return [
    ...getPublishedPackages().map((item) => ({
      value: item.slug,
      label: `${item.shortName} package`,
      group: "Packages",
    })),
    ...getPublishedActivities().map((activity) => ({
      value: activity.slug,
      label: activity.shortName,
      group: "Single activities",
    })),
    ...getPublishedDestinations().map((destination) => ({
      value: destination.slug,
      label: destination.shortName,
      group: "Day trips",
    })),
    { value: GENERAL_ENQUIRY, label: "Not sure yet — help me choose" },
  ];
}

type BookActivityButtonProps = {
  label: string;
  activitySlug?: string;
  activityName?: string;
  variant?: Variant;
  className?: string;
  withArrow?: boolean;
};

/** Opens the booking form in a popup, with the activity preselected. */
export function BookActivityButton({ activitySlug, ...props }: BookActivityButtonProps) {
  return (
    <BookingDialog
      {...props}
      activityOptions={getBookingActivityOptions()}
      defaultActivity={activitySlug}
      limits={bookingLimits}
      whatsappNumber={siteConfig.contact.whatsapp}
    />
  );
}
