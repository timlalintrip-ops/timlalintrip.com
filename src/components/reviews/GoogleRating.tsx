import { StarIcon } from "@/components/ui/icons";
import { getGoogleBusiness } from "@/lib/google-business";

type GoogleRatingProps = {
  tone?: "light" | "dark";
  className?: string;
};

/** "★★★★★ 4.7 · 136 Google reviews", linking to the reviews on Google. */
export function GoogleRating({ tone = "dark", className = "" }: GoogleRatingProps) {
  const business = getGoogleBusiness();
  if (!business) return null;
  const { rating, reviewCount } = business.profile;
  const full = Math.round(rating);
  const muted = tone === "light" ? "text-white/80" : "text-muted";

  return (
    <a
      href={business.reviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${className}`}
    >
      <span className="inline-flex text-[#f5b301]" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <StarIcon key={index} className={`size-4 ${index < full ? "" : "opacity-30"}`} />
        ))}
      </span>
      <span className={`font-semibold ${tone === "light" ? "text-white" : "text-charcoal"}`}>
        {rating.toFixed(1)}
      </span>
      <span className={`${muted} underline-offset-4 group-hover:underline`}>
        {reviewCount} Google reviews
      </span>
    </a>
  );
}
