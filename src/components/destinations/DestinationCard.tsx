import Link from "next/link";
import { getDestinationPath, type Destination } from "@/content/destinations";
import { SiteImage } from "@/components/ui/SiteImage";

type DestinationCardProps = {
  destination: Destination;
  headingLevel?: "h2" | "h3";
  sizes?: string;
};

export function DestinationCard({
  destination,
  headingLevel: Heading = "h3",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: DestinationCardProps) {
  return (
    <article className="group relative flex h-full flex-col has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-orange has-[a:focus-visible]:outline-solid">
      <div className="relative aspect-[3/2] overflow-hidden bg-sand-deep">
        <div className="absolute inset-0 transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]">
          <SiteImage image={destination.heroImage} sizes={sizes} meaningful={false} />
        </div>
      </div>
      <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-orange-deep uppercase">Day trip</p>
      <Heading className="mt-3 text-xl leading-snug font-semibold">
        <Link
          href={getDestinationPath(destination)}
          className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-orange-deep focus-visible:outline-none"
        >
          {destination.shortName}
        </Link>
      </Heading>
      <p className="mt-3 leading-relaxed text-muted">{destination.excerpt}</p>
    </article>
  );
}
