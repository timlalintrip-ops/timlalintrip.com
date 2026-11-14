import type { ReactNode } from "react";

type StickyBookingCardProps = {
  title: string;
  price?: string;
  action: ReactNode;
};

/** Slim sticky sidebar: price + book only. Practical details stay in the page body. */
export function StickyBookingCard({ title, price, action }: StickyBookingCardProps) {
  return (
    <aside
      aria-label="Book this experience"
      className="sticky top-[calc(var(--spacing-header)+1.5rem)] border border-sand-line bg-white p-6 sm:p-7"
    >
      <p className="font-sans text-xs font-semibold tracking-[0.2em] text-orange-deep uppercase">Reserve</p>
      <h2 className="mt-3 text-title font-semibold text-charcoal">{title}</h2>
      {price ? (
        <p className="mt-4 font-display text-3xl font-semibold tracking-tight text-orange-deep sm:text-4xl">
          {price}
        </p>
      ) : (
        <p className="mt-4 text-base font-semibold text-charcoal">Price on enquiry</p>
      )}
      <p className="mt-2 text-sm text-muted">Pay on arrival — no deposit to reserve</p>
      <div className="mt-6">{action}</div>
    </aside>
  );
}
