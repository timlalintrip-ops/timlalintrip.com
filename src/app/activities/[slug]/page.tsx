import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActivityCard } from "@/components/activities/ActivityCard";
import { PracticalDetails } from "@/components/activities/PracticalDetails";
import { BookingCta } from "@/components/booking/BookingCta";
import { StickyBookingCard } from "@/components/booking/StickyBookingCard";
import { StickyMobileBookBar } from "@/components/booking/StickyMobileBookBar";
import { WhatsAppAvailabilityButton } from "@/components/booking/WhatsAppAvailabilityButton";
import { MeetingPointMap } from "@/components/activities/MeetingPointMap";
import { PackageCard } from "@/components/packages/PackageCard";
import { GoogleRating } from "@/components/reviews/GoogleRating";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { BookActivityButton } from "@/components/booking/BookActivityButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { RichText } from "@/components/ui/RichText";
import { SiteImage } from "@/components/ui/SiteImage";
import {
  getActivityBySlug,
  getActivityPath,
  getPublishedActivities,
  getRelatedActivities,
} from "@/content/activities";
import { getGuidePath, getGuidesBySlugs } from "@/content/guides";
import { getPackagesWithActivity } from "@/content/packages";
import { getReviewsForActivity } from "@/content/reviews";
import { buildMetadata, missingPageMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  jsonLdGraph,
  organizationSchema,
  touristAttractionSchema,
  touristTripSchema,
} from "@/lib/structured-data";

// Fully static, and unknown slugs render notFound() before streaming (real 404 status).
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getPublishedActivities().map((activity) => ({ slug: activity.slug }));
}

export async function generateMetadata({ params }: PageProps<"/activities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) return missingPageMetadata("Activity not found");

  return buildMetadata({
    title: activity.metaTitle,
    description: activity.metaDescription,
    path: getActivityPath(activity),
    image: activity.heroImage.src
      ? {
          src: activity.heroImage.src,
          width: activity.heroImage.width,
          height: activity.heroImage.height,
          alt: activity.heroImage.alt,
        }
      : undefined,
  });
}

export default async function ActivityPage({ params }: PageProps<"/activities/[slug]">) {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) notFound();

  const path = getActivityPath(activity);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Activities", path: "/activities" },
    { name: activity.shortName, path },
  ];
  const related = getRelatedActivities(activity);
  const guides = getGuidesBySlugs(activity.relatedGuideSlugs);
  const extraPhotos = activity.galleryImages.filter(
    (image) => image.src && image.id !== activity.heroImage.id,
  );
  const photoLayout =
    extraPhotos.length === 1
      ? { grid: "max-w-md", item: "aspect-[4/5]", sizes: "(min-width: 640px) 448px, 100vw" }
      : extraPhotos.length === 2
        ? { grid: "max-w-3xl sm:grid-cols-2", item: "aspect-[4/5]", sizes: "(min-width: 640px) 384px, 100vw" }
        : extraPhotos.length === 3
        ? { grid: "sm:grid-cols-3", item: "aspect-[4/5]", sizes: "(min-width: 640px) 33vw, 100vw" }
        : extraPhotos.length === 4
          ? {
              grid: "sm:grid-cols-2 lg:grid-cols-4",
              item: "aspect-[4/5]",
              sizes: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
            }
          : {
              grid: "sm:grid-cols-2 lg:grid-cols-3",
              item: "aspect-[4/5]",
              sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
            };
  const faqs = activity.faqs ?? [];
  const reviews = getReviewsForActivity(activity.slug, 8);
  const isDunesActivity = activity.kind !== "day-trip";
  const packages = getPackagesWithActivity(activity.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          organizationSchema(),
          ...(isDunesActivity
            ? [touristAttractionSchema(), touristTripSchema(activity, path)]
            : [touristTripSchema(activity, path)]),
          breadcrumbSchema(breadcrumbs),
          ...(faqs.length > 0 ? [faqSchema(faqs)] : []),
        )}
      />
      <PageHero
        eyebrow={isDunesActivity ? "Activity" : "Day trip"}
        title={activity.name}
        intro={activity.intro}
        breadcrumbs={breadcrumbs}
        image={activity.heroImage}
      >
        <GoogleRating tone="light" className="mb-4" />
        {activity.practical?.price ? (
          <p className="mb-5 font-display text-3xl font-semibold tracking-tight text-orange sm:text-4xl">
            {activity.practical.price}
            <span className="mt-1 block font-sans text-sm font-medium tracking-normal text-white/70">
              Pay on arrival · no deposit required
            </span>
          </p>
        ) : (
          <p className="mb-5 text-base font-semibold text-orange">
            Price confirmed when you enquire
            <span className="mt-1 block font-medium text-white/70">Pay on arrival · no deposit required</span>
          </p>
        )}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BookActivityButton
            label="Book this activity"
            activitySlug={activity.slug}
            activityName={activity.shortName}
            withArrow
          />
          <WhatsAppAvailabilityButton activityName={activity.shortName} />
          <ButtonLink href="/activities" variant="outline-light">
            All activities
          </ButtonLink>
        </div>
      </PageHero>

      <div className="container-site grid gap-14 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,22rem)] lg:gap-16 lg:py-24">
        <div className="min-w-0">
          <section aria-labelledby="overview-title">
            <p className="eyebrow mb-4 text-orange-deep">Overview</p>
            <h2 id="overview-title" className="text-headline font-semibold">
              About the experience
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-charcoal/80 [&_a]:font-semibold [&_a]:text-orange-deep [&_a]:underline [&_a]:underline-offset-4">
              {activity.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="expect-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
            <p className="eyebrow mb-4 text-orange-deep">What to expect</p>
            <h2 id="expect-title" className="text-headline max-w-2xl font-semibold">
              What the experience feels like
            </h2>
            <ul className="mt-10 grid gap-10 sm:grid-cols-2 xl:grid-cols-3">
              {activity.expectations.map((item, index) => (
                <li key={item.title} className="border-t border-charcoal/20 pt-6">
                  <span aria-hidden="true" className="font-display text-sm font-semibold text-orange-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-title font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {extraPhotos.length > 0 && (
            <section aria-labelledby="photos-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
              <h2 id="photos-title" className="text-headline mb-10 font-semibold">
                Photos
              </h2>
              <ul className={`grid gap-4 ${photoLayout.grid}`}>
                {extraPhotos.map((image) => (
                  <li key={image.id} className={`relative overflow-hidden bg-sand-deep ${photoLayout.item}`}>
                    <SiteImage image={image} sizes={photoLayout.sizes} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {faqs.length > 0 && (
            <section aria-labelledby="faq-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
              <h2 id="faq-title" className="text-headline mb-10 font-semibold">
                Frequently asked questions
              </h2>
              <div className="border-t border-sand-line">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group border-b border-sand-line py-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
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

          <PracticalDetails practical={activity.practical} hidePrice />

          {isDunesActivity && <MeetingPointMap meetingPoint={activity.practical?.meetingPoint} />}

          {guides.length > 0 && (
            <section aria-labelledby="guides-title" className="mt-16 border-t border-sand-line pt-16">
              <h2
                id="guides-title"
                className="font-sans text-xs font-semibold tracking-[0.2em] text-orange-deep uppercase"
              >
                Plan your visit
              </h2>
              <ul className="mt-6 flex flex-col gap-4">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={getGuidePath(guide)}
                      className="font-display text-xl font-semibold underline decoration-sand-line decoration-1 underline-offset-8 transition-colors hover:decoration-orange"
                    >
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="relative hidden lg:block">
          <StickyBookingCard
            title={activity.shortName}
            price={activity.practical?.price}
            action={
              <div className="flex flex-col gap-3">
                <BookActivityButton
                  label="Book now"
                  activitySlug={activity.slug}
                  activityName={activity.shortName}
                  variant="dark"
                  className="w-full"
                />
                <WhatsAppAvailabilityButton activityName={activity.shortName} className="w-full px-4" />
              </div>
            }
          />
        </div>
      </div>

      {packages.length > 0 && (
        <section aria-labelledby="packages-title" className="border-t border-sand-line py-20 sm:py-28">
          <div className="container-site">
            <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 id="packages-title" className="text-headline max-w-2xl font-semibold">
                Packages with {activity.shortName.toLowerCase()}
              </h2>
              <ButtonLink href="/packages" variant="text" withArrow>
                Compare all packages
              </ButtonLink>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {packages.map((item) => (
                <li key={item.slug}>
                  <PackageCard item={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ReviewsSection
        reviews={reviews}
        title={`What guests say about ${activity.shortName.toLowerCase()}`}
        className="border-t border-sand-line"
      />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-sand-deep py-20 sm:py-28">
          <div className="container-site">
            <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 id="related-title" className="text-headline font-semibold">
                Combine it with
              </h2>
              <ButtonLink href="/activities" variant="text" withArrow>
                All activities
              </ButtonLink>
            </div>
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-3 lg:gap-x-8">
              {related.map((item) => (
                <ActivityCard
                  key={item.slug}
                  activity={item}
                  sizes="(min-width: 1344px) 400px, (min-width: 640px) 33vw, 100vw"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="pb-24 lg:pb-0">
        <BookingCta
          title={`Ready for ${activity.shortName.toLowerCase()} at Timlalin?`}
          activitySlug={activity.slug}
          activityName={activity.shortName}
        />
      </div>

      <StickyMobileBookBar
        activitySlug={activity.slug}
        activityName={activity.shortName}
        price={activity.practical?.price}
        label="Book now"
      />
    </>
  );
}
