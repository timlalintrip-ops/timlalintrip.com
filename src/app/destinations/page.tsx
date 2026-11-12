import type { Metadata } from "next";
import { BookingCta } from "@/components/booking/BookingCta";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { getDestinationPath, getPublishedDestinations } from "@/content/destinations";
import { staticPageSeo } from "@/content/static-pages";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-config";
import { breadcrumbSchema, jsonLdGraph } from "@/lib/structured-data";

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Destinations", path: "/destinations" },
];

export const metadata: Metadata = buildMetadata(staticPageSeo.destinations);

export default function DestinationsPage() {
  const destinations = getPublishedDestinations();

  return (
    <>
      <JsonLd
        data={jsonLdGraph(breadcrumbSchema(breadcrumbs), {
          "@type": "ItemList",
          name: "Destinations near Agadir",
          itemListElement: destinations.map((destination, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(getDestinationPath(destination)),
            name: destination.name,
          })),
        })}
      />
      <PageHero
        eyebrow="Destinations"
        title="Day trips near Agadir"
        intro="Reserve Paradise Valley, Crocoparc or Souss-Massa National Park with hotel pickup. Send an enquiry to book — pay on arrival, no deposit required."
        breadcrumbs={breadcrumbs}
      />

      <section aria-labelledby="all-destinations" className="py-20 sm:py-28">
        <div className="container-site">
          <h2 id="all-destinations" className="sr-only">
            All destinations
          </h2>
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <li key={destination.slug}>
                <DestinationCard destination={destination} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
