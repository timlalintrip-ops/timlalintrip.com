import { getSeparatePrice, type TripPackage } from "@/content/packages";
import { fromPriceAmount } from "@/lib/format";

/**
 * "€65 booked separately": the sum of the published single prices. Only shown
 * when the package costs less than that sum.
 */
export function SeparatePriceNote({ item, className = "" }: { item: TripPackage; className?: string }) {
  const price = fromPriceAmount(item.practical.price);
  const separate = getSeparatePrice(item);
  if (price === undefined || separate.total <= price) return null;

  return (
    <p className={className}>
      From €{separate.total} booked separately{separate.complete ? "" : ", before tea"}
    </p>
  );
}
