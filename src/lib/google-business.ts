import { siteConfig, type GoogleBusinessProfile } from "./site-config";

export type GoogleBusinessLinks = {
  profile: GoogleBusinessProfile;
  /** The business on Google Maps. */
  mapsUrl: string;
  directionsUrl: string;
  reviewsUrl: string;
  writeReviewUrl: string;
  /** Keyless Google Maps embed for an iframe. */
  embedUrl: string;
};

export function getGoogleBusiness(): GoogleBusinessLinks | undefined {
  const profile = siteConfig.googleBusiness;
  if (!profile) return undefined;
  const name = encodeURIComponent(profile.name);
  const placeId = encodeURIComponent(profile.placeId);
  return {
    profile,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${name}&query_place_id=${placeId}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${name}&destination_place_id=${placeId}`,
    reviewsUrl: `https://search.google.com/local/reviews?placeid=${placeId}`,
    writeReviewUrl: `https://search.google.com/local/writereview?placeid=${placeId}`,
    embedUrl: `https://www.google.com/maps?cid=${profile.cid}&hl=en&output=embed`,
  };
}
