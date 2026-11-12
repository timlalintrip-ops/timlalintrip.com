import { DestinationCard } from "@/components/destinations/DestinationCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getPublishedDestinations } from "@/content/destinations";

export function DestinationsSection() {
  const destinations = getPublishedDestinations();

  return (
    <section aria-labelledby="destinations-title" className="border-t border-sand-line bg-sand-deep py-24 sm:py-32">
      <div className="container-site">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-orange-deep">Day trips</p>
            <h2 id="destinations-title" className="text-headline font-semibold">
              Destinations near Agadir
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Paradise Valley, Crocoparc and Souss-Massa National Park — reserve a half-day trip with hotel pickup.
              Pay on arrival.
            </p>
          </div>
          <ButtonLink href="/destinations" variant="outline-dark" withArrow className="self-start md:self-auto">
            View all destinations
          </ButtonLink>
        </div>
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <li key={destination.slug}>
              <DestinationCard destination={destination} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
