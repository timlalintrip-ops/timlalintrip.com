import { GoogleGIcon, StarIcon } from "@/components/ui/icons";
import type { GuestReview } from "@/content/reviews";
import { getGoogleBusiness } from "@/lib/google-business";
import { GoogleReviewsCarousel } from "./GoogleReviewsCarousel";

function ratingLabel(rating: number): string {
  if (rating >= 4.5) return "Excellent";
  if (rating >= 4) return "Very good";
  return "Good";
}

/** "Excellent ★★★★★ Based on 136 reviews · Google", linking to the reviews on Google. */
function GoogleSummary() {
  const business = getGoogleBusiness();
  if (!business) return null;
  const { rating, reviewCount } = business.profile;

  return (
    <a
      href={business.reviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center gap-2 rounded-2xl bg-white px-8 py-6 text-center shadow-[0_1px_3px_rgb(0_0_0/0.08)] transition-shadow hover:shadow-[0_4px_16px_rgb(0_0_0/0.1)]"
    >
      <span className="font-sans text-lg font-bold tracking-[0.12em] text-charcoal uppercase">
        {ratingLabel(rating)}
      </span>
      <span className="flex items-center gap-2">
        <span className="flex text-[#f5b301]" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => {
            const fill = Math.min(Math.max(rating - index, 0), 1);
            return (
              <span key={index} className="relative size-6">
                <StarIcon className="absolute inset-0 size-6 opacity-25" />
                <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                  <StarIcon className="size-6" />
                </span>
              </span>
            );
          })}
        </span>
        <span className="font-sans text-lg font-semibold text-charcoal">{rating.toFixed(1)}</span>
      </span>
      <span className="text-sm text-charcoal/80">
        Based on <strong className="font-semibold text-charcoal">{reviewCount} reviews</strong>
      </span>
      <span className="mt-1 flex items-center gap-2 font-sans text-sm font-semibold text-charcoal">
        <GoogleGIcon className="size-5" />
        <span className="underline-offset-4 group-hover:underline">Google reviews</span>
      </span>
    </a>
  );
}

type ReviewsSectionProps = {
  reviews: GuestReview[];
  title: string;
  eyebrow?: string;
  intro?: string;
  className?: string;
};

/** Guest reviews from Google in the style of a Google reviews widget, with the live rating and links to Google. */
export function ReviewsSection({
  reviews,
  title,
  eyebrow = "Guest reviews",
  intro,
  className = "bg-sand-deep",
}: ReviewsSectionProps) {
  if (reviews.length === 0) return null;
  const business = getGoogleBusiness();

  return (
    <section aria-labelledby="reviews-title" className={`py-20 sm:py-28 ${className}`}>
      <div className="container-site">
        <div className="mb-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-orange-deep">{eyebrow}</p>
            <h2 id="reviews-title" className="text-headline font-semibold">
              {title}
            </h2>
            {intro && <p className="mt-6 text-lg leading-relaxed text-muted">{intro}</p>}
          </div>
          <GoogleSummary />
        </div>

        <GoogleReviewsCarousel
          reviews={reviews.map(({ author, text, localGuide, rating }) => ({ author, text, localGuide, rating }))}
        />

        {business && (
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={business.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 bg-charcoal px-6 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-orange hover:text-charcoal"
            >
              <GoogleGIcon className="size-5 rounded-full bg-white p-0.5" />
              Read all {business.profile.reviewCount} reviews on Google
            </a>
            <a
              href={business.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center border border-charcoal/30 px-6 text-sm font-semibold tracking-wide text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-sand"
            >
              Write a review
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
