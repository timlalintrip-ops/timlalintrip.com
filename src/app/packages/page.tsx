import type { Metadata } from "next";
import Link from "next/link";
import { BookingCta } from "@/components/booking/BookingCta";
import { WhatsAppAvailabilityButton } from "@/components/booking/WhatsAppAvailabilityButton";
import { PackageCard } from "@/components/packages/PackageCard";
import { PackageComparison } from "@/components/packages/PackageComparison";
import { GoogleRating } from "@/components/reviews/GoogleRating";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { media } from "@/content/media";
import { getPackagePath, getPublishedPackages, packagesHubFaqs } from "@/content/packages";
import { guestReviews } from "@/content/reviews";
import { staticPageSeo } from "@/content/static-pages";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-config";
import { breadcrumbSchema, faqSchema, jsonLdGraph, organizationSchema } from "@/lib/structured-data";

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Packages", path: "/packages" },
];

export const metadata: Metadata = buildMetadata(staticPageSeo.packages);

export default function PackagesPage() {
  const packages = getPublishedPackages();

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema(breadcrumbs),
          {
            "@type": "ItemList",
            name: "Timlalin packages",
            itemListElement: packages.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(getPackagePath(item)),
              name: item.name,
            })),
          },
          faqSchema(packagesHubFaqs),
        )}
      />
      <PageHero
        eyebrow="Packages"
        title="Timlalin Packages near Agadir"
        intro="Quad, camel, sandboarding, canyon, sunset tea and dinner, combined into five packages at one price per person. From €30, paid on arrival."
        breadcrumbs={breadcrumbs}
        image={media.sunsetGroup}
      >
        <GoogleRating tone="light" className="mb-6" />
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="#compare-title" withArrow>
            Compare the packages
          </ButtonLink>
          <WhatsAppAvailabilityButton activityName="a package" />
        </div>
      </PageHero>

      <section aria-labelledby="all-packages" className="bg-sand-deep py-20 sm:py-28">
        <div className="container-site">
          <h2 id="all-packages" className="text-headline mb-12 max-w-2xl font-semibold">
            Choose your package
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {packages.map((item) => (
              <li key={item.slug}>
                <PackageCard item={item} />
              </li>
            ))}
            <li>
              <div className="flex h-full flex-col justify-between gap-8 bg-charcoal p-6 text-white sm:p-8">
                <div>
                  <h3 className="text-title font-semibold">Something different in mind?</h3>
                  <p className="mt-4 leading-relaxed text-white/75">
                    Tell us which activities you want, how many people are coming and where you are staying. We reply
                    with a plan and a price for your group. A{" "}
                    <Link href="/activities/buggy-adventure" className="font-semibold text-orange underline underline-offset-4">
                      buggy tour
                    </Link>{" "}
                    or{" "}
                    <Link
                      href="/activities/horse-riding-agadir"
                      className="font-semibold text-orange underline underline-offset-4"
                    >
                      horse riding near Agadir
                    </Link>{" "}
                    can be quoted too.
                  </p>
                </div>
                <WhatsAppAvailabilityButton activityName="a custom package" label="Ask on WhatsApp" />
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="compare-title" className="py-20 sm:py-28">
        <div className="container-site">
          <h2 id="compare-title" className="text-headline max-w-2xl scroll-mt-28 font-semibold">
            Compare what is included
          </h2>
          <p className="mt-6 mb-10 max-w-2xl text-lg leading-relaxed text-muted">
            Every package includes a local guide and starts at the Timlalin Dunes near Tamri, about 60 km north of
            Agadir. Hotel pickup from Agadir, Taghazout or Imsouane is an extra. Single activity prices are in the{" "}
            <Link
              href="/travel-guide/timlalin-trip-prices"
              className="font-semibold text-orange-deep underline underline-offset-4"
            >
              price guide
            </Link>
            .
          </p>
          <PackageComparison packages={packages} />
        </div>
      </section>

      <section aria-labelledby="faq-title" className="border-t border-sand-line py-20 sm:py-28">
        <div className="container-site max-w-4xl">
          <h2 id="faq-title" className="text-headline mb-10 font-semibold">
            Package questions
          </h2>
          <FaqAccordion faqs={packagesHubFaqs} />
        </div>
      </section>

      <ReviewsSection reviews={guestReviews.slice(0, 8)} title="What guests say after their day" />

      <BookingCta title="Not sure which package fits your group?" />
    </>
  );
}
