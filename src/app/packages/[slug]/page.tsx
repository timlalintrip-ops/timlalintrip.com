import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MeetingPointMap } from "@/components/activities/MeetingPointMap";
import { PracticalDetails } from "@/components/activities/PracticalDetails";
import { BookActivityButton } from "@/components/booking/BookActivityButton";
import { BookingCta } from "@/components/booking/BookingCta";
import { StickyBookingCard } from "@/components/booking/StickyBookingCard";
import { StickyMobileBookBar } from "@/components/booking/StickyMobileBookBar";
import { WhatsAppAvailabilityButton } from "@/components/booking/WhatsAppAvailabilityButton";
import { PackageCard } from "@/components/packages/PackageCard";
import { SeparatePriceNote } from "@/components/packages/SeparatePriceNote";
import { GoogleRating } from "@/components/reviews/GoogleRating";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { RichText } from "@/components/ui/RichText";
import { SiteImage } from "@/components/ui/SiteImage";
import { getActivityPath } from "@/content/activities";
import { getGuidePath, getGuidesBySlugs } from "@/content/guides";
import {
  getPackageActivities,
  getPackageBySlug,
  getPackagePath,
  getPublishedPackages,
} from "@/content/packages";
import { getReviewsForActivities } from "@/content/reviews";
import { buildMetadata, missingPageMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  jsonLdGraph,
  organizationSchema,
  packageTripSchema,
  touristAttractionSchema,
} from "@/lib/structured-data";

// Fully static, and unknown slugs render notFound() before streaming (real 404 status).
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getPublishedPackages().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getPackageBySlug(slug);
  if (!item) return missingPageMetadata("Package not found");
  const { src, width, height, alt } = item.heroImage;

  return buildMetadata({
    title: item.metaTitle,
    description: item.metaDescription,
    path: getPackagePath(item),
    image: src ? { src, width, height, alt } : undefined,
  });
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const item = getPackageBySlug(slug);
  if (!item) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Packages", path: "/packages" },
    { name: item.shortName, path: getPackagePath(item) },
  ];
  const activities = getPackageActivities(item);
  const guides = getGuidesBySlugs(item.relatedGuideSlugs);
  const reviews = getReviewsForActivities(item.activitySlugs, 8);
  const otherPackages = getPublishedPackages()
    .filter((candidate) => candidate.slug !== item.slug)
    .slice(0, 3);
  const bookingName = `${item.shortName} package`;

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          organizationSchema(),
          touristAttractionSchema(),
          packageTripSchema(item),
          breadcrumbSchema(breadcrumbs),
          faqSchema(item.faqs),
        )}
      />
      <PageHero eyebrow="Package" title={item.name} intro={item.intro} breadcrumbs={breadcrumbs} image={item.heroImage}>
        <GoogleRating tone="light" className="mb-4" />
        <p className="font-display text-3xl font-semibold tracking-tight text-orange sm:text-4xl">
          {item.practical.price}
        </p>
        <SeparatePriceNote item={item} className="mt-1 text-sm font-medium text-white/70" />
        <p className="mt-1 mb-6 text-sm font-medium text-white/70">Pay on arrival · no deposit required</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BookActivityButton
            label="Book this package"
            activitySlug={item.slug}
            activityName={bookingName}
            withArrow
          />
          <WhatsAppAvailabilityButton activityName={`the ${bookingName}`} />
          <ButtonLink href="/packages" variant="outline-light">
            All packages
          </ButtonLink>
        </div>
      </PageHero>

      <div className="container-site grid gap-14 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,22rem)] lg:gap-16 lg:py-24">
        <div className="min-w-0">
          <section aria-labelledby="overview-title">
            <p className="eyebrow mb-4 text-orange-deep">Overview</p>
            <h2 id="overview-title" className="text-headline font-semibold">
              About this package
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-charcoal/80 [&_a]:font-semibold [&_a]:text-orange-deep [&_a]:underline [&_a]:underline-offset-4">
              {item.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="plan-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
            <p className="eyebrow mb-4 text-orange-deep">The plan</p>
            <h2 id="plan-title" className="text-headline font-semibold">
              How the visit runs
            </h2>
            <ol className="mt-10 border-t border-sand-line">
              {item.plan.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[3rem_1fr] border-b border-sand-line py-6">
                  <span aria-hidden="true" className="font-display text-2xl font-semibold text-orange-deep">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              The order can change with the weather, the light and your group. We confirm the times with you before the
              day.
            </p>
          </section>

          <section aria-labelledby="photos-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
            <h2 id="photos-title" className="text-headline mb-10 font-semibold">
              Photos
            </h2>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {item.galleryImages.map((image) => (
                <li key={image.id} className="relative aspect-[4/5] overflow-hidden bg-sand-deep">
                  <SiteImage image={image} sizes="(min-width: 1024px) 33vw, 50vw" />
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="faq-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
            <h2 id="faq-title" className="text-headline mb-10 font-semibold">
              Frequently asked questions
            </h2>
            <FaqAccordion faqs={item.faqs} />
          </section>

          <PracticalDetails practical={item.practical} hidePrice />

          <MeetingPointMap meetingPoint={item.practical.meetingPoint} />

          <section aria-labelledby="read-more-title" className="mt-16 border-t border-sand-line pt-16">
            <h2
              id="read-more-title"
              className="font-sans text-xs font-semibold tracking-[0.2em] text-orange-deep uppercase"
            >
              Read more before you go
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              {[
                ...activities.map((activity) => ({ href: getActivityPath(activity), label: activity.name })),
                ...guides.map((guide) => ({ href: getGuidePath(guide), label: guide.title })),
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-display text-xl font-semibold underline decoration-sand-line decoration-1 underline-offset-8 transition-colors hover:decoration-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="relative hidden lg:block">
          <StickyBookingCard
            title={item.shortName}
            price={item.practical.price}
            action={
              <div className="flex flex-col gap-3">
                <BookActivityButton
                  label="Book now"
                  activitySlug={item.slug}
                  activityName={bookingName}
                  variant="dark"
                  className="w-full"
                />
                <WhatsAppAvailabilityButton activityName={`the ${bookingName}`} className="w-full px-4" />
              </div>
            }
          />
        </div>
      </div>

      <ReviewsSection
        reviews={reviews}
        title="What guests say about these activities"
        className="border-t border-sand-line"
      />

      <section aria-labelledby="other-packages-title" className="bg-sand-deep py-20 sm:py-28">
        <div className="container-site">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 id="other-packages-title" className="text-headline font-semibold">
              Other packages
            </h2>
            <ButtonLink href="/packages" variant="text" withArrow>
              Compare all packages
            </ButtonLink>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {otherPackages.map((other) => (
              <li key={other.slug}>
                <PackageCard item={other} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pb-24 lg:pb-0">
        <BookingCta title={`Ready to book the ${bookingName}?`} activitySlug={item.slug} activityName="this package" />
      </div>

      <StickyMobileBookBar
        activitySlug={item.slug}
        activityName={item.shortName}
        price={item.practical.price}
        label="Book now"
      />
    </>
  );
}
