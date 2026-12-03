import { MapPinIcon } from "@/components/ui/icons";
import { getGoogleBusiness } from "@/lib/google-business";

type MeetingPointMapProps = {
  /** Plain-text meeting point shown above the map. */
  meetingPoint?: string;
};

/** Google Maps embed of the meeting point, with directions links. Loads only when scrolled near. */
export function MeetingPointMap({ meetingPoint }: MeetingPointMapProps) {
  const business = getGoogleBusiness();
  if (!business) return null;

  return (
    <section aria-labelledby="map-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
      <p className="eyebrow mb-4 text-orange-deep">Location</p>
      <h2 id="map-title" className="text-headline font-semibold">
        Where we meet
      </h2>
      {meetingPoint && (
        <p className="mt-6 flex max-w-2xl gap-3 text-lg leading-relaxed text-charcoal/80">
          <MapPinIcon className="mt-1 size-5 shrink-0 text-orange-deep" />
          <span>{meetingPoint}</span>
        </p>
      )}
      <div className="relative mt-8 aspect-[4/3] overflow-hidden border border-sand-line bg-sand-deep sm:aspect-[16/9]">
        <iframe
          src={business.embedUrl}
          title={`${business.profile.name} on Google Maps`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={business.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-3 bg-charcoal px-6 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-orange hover:text-charcoal"
        >
          Get directions
        </a>
        <a
          href={business.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-3 border border-charcoal/30 px-6 text-sm font-semibold tracking-wide text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-sand"
        >
          Open in Google Maps
        </a>
      </div>
    </section>
  );
}
