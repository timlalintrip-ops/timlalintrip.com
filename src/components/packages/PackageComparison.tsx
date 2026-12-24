import Link from "next/link";
import { CheckIcon } from "@/components/ui/icons";
import { getActivityPath, getPublishedActivities } from "@/content/activities";
import { getPackagePath, type TripPackage } from "@/content/packages";

/** Activities against packages, with prices. Scrolls sideways on small screens. */
export function PackageComparison({ packages }: { packages: TripPackage[] }) {
  const activities = getPublishedActivities().filter((activity) =>
    packages.some((item) => item.activitySlugs.includes(activity.slug)),
  );

  return (
    <div
      role="region"
      aria-labelledby="compare-title"
      tabIndex={0}
      className="relative overflow-x-auto border border-sand-line bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-deep"
    >
      <table className="w-full min-w-[54rem] border-collapse text-left text-[0.9375rem]">
        <thead>
          <tr className="border-b border-sand-line align-bottom">
            <th scope="col" className="sticky left-0 z-10 w-40 bg-white p-4 font-semibold">
              Included
            </th>
            {packages.map((item) => (
              <th key={item.slug} scope="col" className="p-4 font-semibold">
                <Link href={getPackagePath(item)} className="underline-offset-4 hover:text-orange-deep hover:underline">
                  {item.shortName}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.slug} className="border-b border-sand-line">
              <th scope="row" className="sticky left-0 z-10 bg-white p-4 font-medium">
                <Link href={getActivityPath(activity)} className="underline-offset-4 hover:text-orange-deep hover:underline">
                  {activity.shortName}
                </Link>
              </th>
              {packages.map((item) => {
                const included = item.activitySlugs.includes(activity.slug);
                return (
                  <td key={item.slug} className="p-4">
                    {included ? (
                      <CheckIcon className="size-5 text-orange-deep" />
                    ) : (
                      <span aria-hidden="true" className="text-muted">
                        –
                      </span>
                    )}
                    <span className="sr-only">{included ? "Included" : "Not included"}</span>
                  </td>
                );
              })}
            </tr>
          ))}
          <tr className="border-b border-sand-line align-top">
            <th scope="row" className="sticky left-0 z-10 bg-white p-4 font-medium">
              Best for
            </th>
            {packages.map((item) => (
              <td key={item.slug} className="p-4 text-muted">
                {item.bestFor}
              </td>
            ))}
          </tr>
          <tr className="align-top">
            <th scope="row" className="sticky left-0 z-10 bg-white p-4 font-medium">
              Price per person
            </th>
            {packages.map((item) => (
              <td key={item.slug} className="p-4 font-display text-lg font-semibold text-orange-deep">
                {item.practical.price.replace(" per person", "")}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
