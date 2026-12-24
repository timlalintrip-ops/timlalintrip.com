import { describe, expect, it } from "vitest";
import { fromPriceAmount } from "@/lib/format";
import { isValidActivityOption } from "@/lib/validation";
import { getActivityBySlug, getActivityPath, getPublishedActivities } from "./activities";
import { getDestinationBySlug } from "./destinations";
import { getGuideBySlug, getGuidePath, getPublishedGuides, parseRichText } from "./guides";
import { getPackagePath, getPublishedPackages, getSeparatePrice, packagesHubFaqs } from "./packages";

const packages = getPublishedPackages();
const knownPaths = new Set([
  "/packages",
  ...getPublishedActivities().map(getActivityPath),
  ...getPublishedGuides().map(getGuidePath),
  ...packages.map(getPackagePath),
]);

function euroAmounts(text: string): number[] {
  return [...text.matchAll(/€(\d+)/g)].map((match) => Number(match[1]));
}

describe("packages", () => {
  it("have slugs that cannot be confused with activities or destinations in the booking form", () => {
    expect(new Set(packages.map((item) => item.slug)).size).toBe(packages.length);
    for (const { slug } of packages) {
      expect(getActivityBySlug(slug), slug).toBeUndefined();
      expect(getDestinationBySlug(slug), slug).toBeUndefined();
      expect(isValidActivityOption(slug), slug).toBe(true);
    }
  });

  it.each(packages.map((item) => [item.slug, item] as const))("%s has valid metadata, activities and links", (_, item) => {
    expect(item.metaTitle.length).toBeLessThanOrEqual(47);
    expect(item.metaDescription.length).toBeGreaterThanOrEqual(110);
    expect(item.metaDescription.length).toBeLessThanOrEqual(170);
    for (const slug of item.activitySlugs) expect(getActivityBySlug(slug), slug).toBeDefined();
    for (const slug of item.relatedGuideSlugs) expect(getGuideBySlug(slug), slug).toBeDefined();
    expect(item.plan).toHaveLength(item.activitySlugs.length + (item.slug === "quad-and-sandboarding" ? 1 : 0));

    const images = [item.heroImage, ...item.galleryImages].map((image) => image.id);
    expect(new Set(images).size).toBe(images.length);

    const links = [...item.overview, ...item.faqs.map((faq) => faq.answer)]
      .flatMap(parseRichText)
      .flatMap((part) => (part.href ? [part.href] : []));
    for (const href of links) expect(knownPaths, `${item.slug} → ${href}`).toContain(href);
  });

  it("quote the same price in the copy as in the practical details", () => {
    for (const item of packages) {
      const price = fromPriceAmount(item.practical.price);
      const separate = getSeparatePrice(item).total;
      expect(price, item.slug).toBeDefined();
      expect(euroAmounts(item.metaDescription), item.slug).toContain(price);
      expect(euroAmounts(item.intro)[0], item.slug).toBe(price);
      if (item.metaTitle.includes("€")) expect(euroAmounts(item.metaTitle), item.slug).toEqual([price]);
      for (const amount of euroAmounts(item.intro)) expect([price, separate], item.slug).toContain(amount);
    }
  });

  it("answer hub questions with links to existing pages", () => {
    for (const faq of packagesHubFaqs) {
      for (const part of parseRichText(faq.answer)) if (part.href) expect(knownPaths, part.href).toContain(part.href);
    }
  });
});
