"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronIcon, GoogleGIcon, StarIcon } from "@/components/ui/icons";

export type CarouselReview = {
  author: string;
  text: string;
  localGuide?: boolean;
  /** Star rating given on Google; stars are shown only when it is known. */
  rating?: number;
};

/** Reviews longer than this are clamped to four lines with a "Read more" toggle. */
const LONG_REVIEW = 150;

const AVATAR_COLOURS = ["#1f7a4d", "#c2410c", "#1d4ed8", "#7c3aed", "#b45309", "#0f766e", "#be123c", "#475569"];

function avatarColour(name: string): string {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return AVATAR_COLOURS[hash % AVATAR_COLOURS.length];
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex text-[#f5b301]" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} className={`size-5 ${index < rating ? "" : "opacity-25"}`} />
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: CarouselReview }) {
  const [expanded, setExpanded] = useState(false);
  const long = review.text.length > LONG_REVIEW;

  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-[0_1px_3px_rgb(0_0_0/0.08)] sm:p-7">
      <figcaption className="flex items-center gap-4">
        <span
          aria-hidden="true"
          style={{ backgroundColor: avatarColour(review.author) }}
          className="grid size-12 shrink-0 place-items-center rounded-full font-sans text-lg font-semibold text-white uppercase"
        >
          {review.author.charAt(0)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-sans text-base font-semibold text-charcoal">{review.author}</span>
          <span className="block text-xs text-muted">{review.localGuide ? "Local Guide · Google" : "Google review"}</span>
        </span>
        <GoogleGIcon className="size-6 shrink-0" />
      </figcaption>
      {review.rating !== undefined && (
        <div className="mt-5">
          <Stars rating={review.rating} />
        </div>
      )}
      <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-charcoal/85">
        <p className={long && !expanded ? "line-clamp-4" : undefined}>{review.text}</p>
      </blockquote>
      {long && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-3 self-start text-sm font-semibold text-muted underline-offset-4 hover:text-charcoal hover:underline"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </figure>
  );
}

/** Swipeable row of Google review cards with arrows and a scroll indicator. */
export function GoogleReviewsCarousel({ reviews }: { reviews: CarouselReview[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState({ start: 0, size: 1 });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = element;
      const size = scrollWidth > 0 ? clientWidth / scrollWidth : 1;
      setProgress({ start: scrollWidth > 0 ? scrollLeft / scrollWidth : 0, size });
    };
    update();
    element.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      element.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function scrollByCard(direction: 1 | -1) {
    const element = track.current;
    const card = element?.querySelector("li");
    if (!element || !card) return;
    element.scrollBy({ left: direction * (card.getBoundingClientRect().width + 24), behavior: "smooth" });
  }

  const scrollable = progress.size < 0.999;

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Google reviews" className="relative">
      <ul
        ref={track}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-deep [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review) => (
          <li
            key={review.author}
            className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>

      {scrollable && (
        <div className="mt-8 flex items-center gap-6">
          <div className="relative h-1 flex-1 rounded-full bg-charcoal/15" aria-hidden="true">
            <div
              className="absolute inset-y-0 rounded-full bg-charcoal/70 transition-[left] duration-150"
              style={{ left: `${progress.start * 100}%`, width: `${progress.size * 100}%` }}
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous reviews"
              className="grid size-11 place-items-center rounded-full border border-charcoal/20 bg-white text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white"
            >
              <ChevronIcon className="size-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next reviews"
              className="grid size-11 place-items-center rounded-full border border-charcoal/20 bg-white text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white"
            >
              <ChevronIcon className="size-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
