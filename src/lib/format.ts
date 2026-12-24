const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Formats an ISO date (YYYY-MM-DD) deterministically, independent of server time zone. */
export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

/** Reads the amount from a confirmed "From €25 per person" price. Any other wording returns undefined. */
export function fromPriceAmount(price: string | undefined): number | undefined {
  const match = price?.match(/^From €(\d+(?:\.\d+)?) per person$/);
  return match ? Number(match[1]) : undefined;
}
