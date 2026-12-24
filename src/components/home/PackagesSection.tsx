import { PackageCard } from "@/components/packages/PackageCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getPackageBySlug, type TripPackage } from "@/content/packages";

const featuredSlugs = ["quad-and-sandboarding", "camel-sandboarding-sunset-tea", "full-timlalin-adventure"];

export function PackagesSection() {
  const packages = featuredSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((item): item is TripPackage => item !== undefined);

  return (
    <section aria-labelledby="packages-title" className="grain bg-charcoal py-24 text-white sm:py-32">
      <div className="container-site">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-orange">Packages</p>
            <h2 id="packages-title" className="text-headline font-semibold">
              Combine activities and pay less
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-inverse">
              Five ready-made Timlalin packages from €30 per person, from a quad and sandboarding combo to a full day
              with dinner in the dunes.
            </p>
          </div>
          <ButtonLink href="/packages" variant="outline-light" withArrow className="self-start md:self-auto">
            Compare all packages
          </ButtonLink>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {packages.map((item) => (
            <li key={item.slug} className="sm:last:max-lg:hidden">
              <PackageCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
