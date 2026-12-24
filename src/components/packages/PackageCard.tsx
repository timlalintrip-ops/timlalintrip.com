import Link from "next/link";
import { BookActivityButton } from "@/components/booking/BookActivityButton";
import { WhatsAppAvailabilityButton } from "@/components/booking/WhatsAppAvailabilityButton";
import { CheckIcon } from "@/components/ui/icons";
import { SiteImage } from "@/components/ui/SiteImage";
import { getPackageActivities, getPackagePath, type TripPackage } from "@/content/packages";
import { SeparatePriceNote } from "./SeparatePriceNote";

type PackageCardProps = {
  item: TripPackage;
  headingLevel?: "h2" | "h3";
  sizes?: string;
};

export function PackageCard({
  item,
  headingLevel: Heading = "h3",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: PackageCardProps) {
  return (
    <article className="group relative flex h-full flex-col bg-white text-charcoal shadow-[0_1px_3px_rgb(0_0_0/0.08)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-orange has-[a:focus-visible]:outline-solid">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-deep">
        <div className="absolute inset-0 transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]">
          <SiteImage image={item.heroImage} sizes={sizes} meaningful={false} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <Heading className="text-title font-semibold">
          <Link
            href={getPackagePath(item)}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {item.shortName}
          </Link>
        </Heading>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{item.summary}</p>
        <ul className="mt-5 flex-1 space-y-2 text-[0.9375rem]">
          {getPackageActivities(item).map((activity) => (
            <li key={activity.slug} className="flex items-center gap-3">
              <CheckIcon className="size-5 shrink-0 text-orange-deep" />
              {activity.shortName}
            </li>
          ))}
        </ul>
        <p className="mt-6 font-display text-2xl font-semibold tracking-tight text-orange-deep">
          {item.practical.price}
        </p>
        <SeparatePriceNote item={item} className="mt-1 text-sm text-muted" />
        <div className="relative z-10 mt-5 flex items-center gap-2">
          <BookActivityButton
            label="Book now"
            activitySlug={item.slug}
            activityName={item.shortName}
            className="min-h-11 flex-1 px-5"
          />
          <WhatsAppAvailabilityButton
            activityName={`the ${item.shortName} package`}
            label={`Check ${item.shortName} availability on WhatsApp`}
            iconOnly
            className="min-h-11 min-w-11"
          />
        </div>
      </div>
    </article>
  );
}
