import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PracticalDetails } from "@/components/activities/PracticalDetails";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { BookingCta } from "@/components/booking/BookingCta";
import { StickyBookingCard } from "@/components/booking/StickyBookingCard";
import { StickyMobileBookBar } from "@/components/booking/StickyMobileBookBar";
import { WhatsAppAvailabilityButton } from "@/components/booking/WhatsAppAvailabilityButton";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { GuideCard } from "@/components/guides/GuideCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { BookActivityButton } from "@/components/booking/BookActivityButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { RichText } from "@/components/ui/RichText";
import { SiteImage } from "@/components/ui/SiteImage";
import { getActivityBySlug, type Activity } from "@/content/activities";
import {
  getDestinationBySlug,
  getDestinationPath,
  getDestinationsBySlugs,
  getPublishedDestinations,
} from "@/content/destinations";
import { getGuidesBySlugs } from "@/content/guides";
import { buildMetadata, missingPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, jsonLdGraph, organizationSchema, touristTripSchema } from "@/lib/structured-data";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getPublishedDestinations().map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) return missingPageMetadata("Destination not found");

  return buildMetadata({
    title: destination.metaTitle,
    description: destination.metaDescription,
    path: getDestinationPath(destination),
    image: destination.heroImage.src
      ? {
          src: destination.heroImage.src,
          width: destination.heroImage.width,
          height: destination.heroImage.height,
          alt: destination.heroImage.alt,
        }
      : undefined,
  });
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const path = getDestinationPath(destination);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: destination.shortName, path },
  ];
  const relatedActivities = destination.relatedActivitySlugs
    .map((activitySlug) => getActivityBySlug(activitySlug))
    .filter((activity): activity is Activity => activity !== undefined);
  const relatedDestinations = getDestinationsBySlugs(destination.relatedDestinationSlugs).filter(
    (related) => related.slug !== destination.slug,
  );
  const relatedGuides = getGuidesBySlugs(destination.relatedGuideSlugs);
  const faqs = destination.faqs ?? [];
  const gallery = destination.galleryImages.filter(
    (image) => image.id !== destination.heroImage.id || Boolean(image.src),
  );

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          organizationSchema(),
          touristTripSchema(
            {
              name: destination.name,
              metaDescription: destination.metaDescription,
              heroImage: destination.heroImage,
              kind: "day-trip",
            },
            path,
          ),
          breadcrumbSchema(breadcrumbs),
          ...(faqs.length > 0 ? [faqSchema(faqs)] : []),
        )}
      />
      <PageHero
        eyebrow="Day trip"
        title={destination.title}
        intro={destination.intro}
        breadcrumbs={breadcrumbs}
        image={destination.heroImage}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BookActivityButton
            label="Reserve this trip"
            activitySlug={destination.slug}
            activityName={destination.shortName}
            withArrow
          />
          <WhatsAppAvailabilityButton activityName={destination.shortName} />
          <ButtonLink href="/destinations" variant="outline-light">
            All destinations
          </ButtonLink>
        </div>
      </PageHero>

      <div className="container-site grid gap-14 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,22rem)] lg:gap-16 lg:py-24">
        <div className="min-w-0">
          <section aria-labelledby="overview-title">
            <p className="eyebrow mb-4 text-orange-deep">Overview</p>
            <h2 id="overview-title" className="text-headline font-semibold">
              About the trip
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-charcoal/80 [&_a]:font-semibold [&_a]:text-orange-deep [&_a]:underline [&_a]:underline-offset-4">
              {destination.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="expect-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
            <h2 id="expect-title" className="text-headline max-w-2xl font-semibold">
              What to expect
            </h2>
            <ul className="mt-10 grid gap-10 sm:grid-cols-2 xl:grid-cols-3">
              {destination.expectations.map((item) => (
                <li key={item.title} className="border-t border-charcoal/20 pt-6">
                  <h3 className="text-title font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {destination.sections.map((section) => (
            <section
              key={section.heading}
              aria-labelledby={section.heading}
              className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20"
            >
              <h2 id={section.heading} className="text-headline font-semibold">
                {section.heading}
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-charcoal/80">
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>
              {section.list && (
                <ul className="mt-6 space-y-2 text-charcoal/80">
                  {section.list.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden />
                      <span>
                        <RichText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {section.image && (
                <div className="relative mt-8 aspect-[4/3] overflow-hidden bg-sand-deep">
                  <SiteImage image={section.image} sizes="(min-width: 1024px) 40vw, 100vw" showPlaceholderBrief />
                </div>
              )}
            </section>
          ))}

          {gallery.some((image) => image.src) && (
            <section aria-labelledby="photos-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
              <h2 id="photos-title" className="text-headline mb-10 font-semibold">
                Photos
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {gallery
                  .filter((image) => image.src)
                  .map((image) => (
                    <li key={image.id} className="relative aspect-[4/3] overflow-hidden bg-sand-deep">
                      <SiteImage image={image} sizes="(min-width: 640px) 50vw, 100vw" />
                    </li>
                  ))}
              </ul>
            </section>
          )}

          <PracticalDetails practical={destination.practical} hidePrice />

          {faqs.length > 0 && (
            <section aria-labelledby="faq" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
              <h2 id="faq" className="text-headline font-semibold">
                Frequently asked questions
              </h2>
              <div className="mt-10 border-t border-sand-line">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group border-b border-sand-line py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-charcoal">
                      {faq.question}
                      <span
                        aria-hidden="true"
                        className="text-2xl text-orange-deep transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-4 leading-relaxed text-muted [&_a]:font-semibold [&_a]:text-orange-deep [&_a]:underline [&_a]:underline-offset-4">
                      <RichText text={faq.answer} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="relative hidden lg:block">
          <StickyBookingCard
            title={destination.shortName}
            price={destination.practical?.price}
            action={
              <div className="flex flex-col gap-3">
                <BookActivityButton
                  label="Reserve now"
                  activitySlug={destination.slug}
                  activityName={destination.shortName}
                  variant="dark"
                  className="w-full"
                />
                <WhatsAppAvailabilityButton activityName={destination.shortName} className="w-full px-4" />
              </div>
            }
          />
        </div>
      </div>

      {relatedActivities.length > 0 && (
        <section aria-labelledby="related-activities-title" className="bg-sand-deep py-20 sm:py-28">
          <div className="container-site">
            <h2 id="related-activities-title" className="text-headline mb-12 font-semibold">
              Related activities
            </h2>
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
              {relatedActivities.map((activity) => (
                <ActivityCard key={activity.slug} activity={activity} />
              ))}
            </div>
          </div>
        </section>
      )}

      {(relatedDestinations.length > 0 || relatedGuides.length > 0) && (
        <section aria-labelledby="keep-exploring-title" className="py-20 sm:py-28">
          <div className="container-site">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 id="keep-exploring-title" className="text-headline font-semibold">
                Keep exploring
              </h2>
              <Link href="/destinations" className="link-underline text-sm font-semibold text-orange-deep hover:text-charcoal">
                All destinations
              </Link>
            </div>
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {relatedDestinations.map((related) => (
                <li key={related.slug}>
                  <DestinationCard destination={related} />
                </li>
              ))}
              {relatedGuides.map((related) => (
                <li key={related.slug}>
                  <GuideCard guide={related} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="pb-24 lg:pb-0">
        <BookingCta
          title={`Ready for ${destination.shortName}?`}
          activitySlug={destination.slug}
          activityName={destination.shortName}
        />
      </div>

      <StickyMobileBookBar
        activitySlug={destination.slug}
        activityName={destination.shortName}
        price={destination.practical?.price}
        label="Reserve now"
      />
    </>
  );
}
