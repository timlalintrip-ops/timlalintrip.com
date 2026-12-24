import type { MetadataRoute } from "next";
import { getActivityPath, getPublishedActivities } from "@/content/activities";
import { getDestinationPath, getPublishedDestinations } from "@/content/destinations";
import { getGuidePath, getPublishedGuides } from "@/content/guides";
import { legalReview } from "@/content/legal";
import { galleryImages, hasRealPhoto, isGalleryIndexable } from "@/content/media";
import { getPackagePath, getPublishedPackages } from "@/content/packages";
import { absoluteUrl, hasContactDetails, siteConfig } from "@/lib/site-config";

type Entry = MetadataRoute.Sitemap[number];
type Frequency = NonNullable<Entry["changeFrequency"]>;

/** Last content change for pages without their own date. Update it when those pages change. */
const SITE_UPDATED_AT = "2026-10-21";
/** Launch of the packages, which also changed the home, activity and booking pages. */
const PACKAGES_UPDATED_AT = "2026-12-24";
/** New photos on the gallery page; map added to the contact page. */
const GALLERY_UPDATED_AT = "2026-12-03";
const CONTACT_UPDATED_AT = "2026-12-04";

/** Lists only canonical, indexable public URLs. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    changeFrequency: Frequency,
    priority: number,
    lastModified = SITE_UPDATED_AT,
    images?: string[],
  ): Entry => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
    ...(images && images.length > 0 ? { images } : {}),
  });

  const staticPages: Entry[] = [
    page("/", "weekly", 1, PACKAGES_UPDATED_AT),
    page("/activities", "weekly", 0.9, PACKAGES_UPDATED_AT),
    page("/packages", "weekly", 0.9, PACKAGES_UPDATED_AT),
    page("/destinations", "weekly", 0.8),
    page("/travel-guide", "weekly", 0.8),
    page("/book-now", "monthly", 0.8, PACKAGES_UPDATED_AT),
    page("/about-us", "monthly", 0.6, PACKAGES_UPDATED_AT),
  ];
  if (hasContactDetails(siteConfig.contact)) staticPages.push(page("/contact", "monthly", 0.6, CONTACT_UPDATED_AT));
  if (isGalleryIndexable()) {
    staticPages.push(
      page(
        "/gallery",
        "monthly",
        0.6,
        GALLERY_UPDATED_AT,
        galleryImages.filter(hasRealPhoto).flatMap((image) => (image.src ? [absoluteUrl(image.src)] : [])),
      ),
    );
  }
  if (legalReview.privacyPolicy.reviewed) staticPages.push(page("/privacy-policy", "yearly", 0.3));
  if (legalReview.terms.reviewed) staticPages.push(page("/terms-and-conditions", "yearly", 0.3));

  return [
    ...staticPages,
    ...getPublishedActivities().map((activity) =>
      page(
        getActivityPath(activity),
        "monthly",
        0.9,
        PACKAGES_UPDATED_AT,
        activity.heroImage.src ? [absoluteUrl(activity.heroImage.src)] : undefined,
      ),
    ),
    ...getPublishedPackages().map((item) =>
      page(
        getPackagePath(item),
        "monthly",
        0.9,
        PACKAGES_UPDATED_AT,
        item.heroImage.src ? [absoluteUrl(item.heroImage.src)] : undefined,
      ),
    ),
    ...getPublishedDestinations().map((destination) =>
      page(
        getDestinationPath(destination),
        "monthly",
        0.75,
        SITE_UPDATED_AT,
        destination.heroImage.src ? [absoluteUrl(destination.heroImage.src)] : undefined,
      ),
    ),
    ...getPublishedGuides().map((guide) =>
      page(getGuidePath(guide), "monthly", 0.7, guide.updatedAt ?? guide.publishedAt),
    ),
  ];
}
