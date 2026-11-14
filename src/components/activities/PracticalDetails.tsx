import { hasPracticalInfo, type PracticalInfo } from "@/content/activities";

type PracticalDetailsProps = {
  practical?: PracticalInfo;
  /** When true, hide price (shown in the sticky booking card instead). */
  hidePrice?: boolean;
};

const fieldLabels: { key: "duration" | "minimumAge" | "price" | "meetingPoint" | "transport"; label: string }[] = [
  { key: "duration", label: "Duration" },
  { key: "minimumAge", label: "Minimum age" },
  { key: "price", label: "Price" },
  { key: "meetingPoint", label: "Meeting point" },
  { key: "transport", label: "Transport" },
];

function ListBlock({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="border-b border-sand-line py-4">
      <dt className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{title}</dt>
      <dd className="mt-2">
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

/** Practical details in the page body — not sticky. */
export function PracticalDetails({ practical, hidePrice = false }: PracticalDetailsProps) {
  if (!hasPracticalInfo(practical) && !practical?.price) {
    return (
      <section aria-labelledby="practical-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
        <h2 id="practical-title" className="text-headline font-semibold">
          Practical information
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-charcoal/80">
          Timing, pricing, meeting point and what is included are confirmed with you directly when you send an
          enquiry, so you have accurate details for your date and group.
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="practical-title" className="mt-16 border-t border-sand-line pt-16 sm:mt-20 sm:pt-20">
      <h2 id="practical-title" className="text-headline font-semibold">
        Practical information
      </h2>
      <dl className="mt-8 max-w-2xl">
        {fieldLabels.map(({ key, label }) =>
          practical?.[key] && !(hidePrice && key === "price") ? (
            <div key={key} className="border-b border-sand-line py-4">
              <dt className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{label}</dt>
              <dd className={`mt-1 font-medium ${key === "price" ? "font-display text-2xl text-orange-deep" : ""}`}>
                {practical[key]}
              </dd>
            </div>
          ) : null,
        )}
        <ListBlock title="Included" items={practical?.inclusions} />
        <ListBlock title="What to bring" items={practical?.whatToBring} />
        <ListBlock title="Safety and restrictions" items={practical?.safety} />
        {practical?.bookingNotes && (
          <div className="border-b border-sand-line py-4">
            <dt className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Booking</dt>
            <dd className="mt-1">{practical.bookingNotes}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}
