/**
 * Central brand, domain and business configuration.
 *
 * Every business fact here must be verified before it is filled in. Optional
 * fields that are left `undefined` are simply not rendered anywhere on the site
 * (and are never emitted in structured data).
 */

export type ContactDetails = {
  email?: string;
  /** International format, e.g. "+212 600 000 000". */
  phone?: string;
  /** Digits only in international format, e.g. "212600000000". */
  whatsapp?: string;
  address?: {
    streetAddress?: string;
    locality: string;
    region?: string;
    postalCode?: string;
    country: string;
  };
};

export type SocialProfile = {
  network: "facebook" | "instagram";
  label: string;
  url: string;
};

export type LogoAsset = {
  /** Path inside /public. The logo has dark lettering: place it on light backgrounds only. */
  src: string;
  /** Intrinsic pixel size of the file. */
  width: number;
  height: number;
};

export type SocialImage = {
  /** Path inside /public. 1200×630 is recommended. */
  src: string;
  width: number;
  height: number;
  alt: string;
};

type SiteConfig = {
  name: string;
  legalName?: string;
  url: string;
  locale: string;
  language: string;
  tagline: string;
  description: string;
  /**
   * Set this once the official logo file is added to /public/logo/.
   * Until then a typographic wordmark is rendered instead.
   */
  logo?: LogoAsset;
  favicon: { src: string; width: number; height: number };
  socialImage: SocialImage;
  contact: ContactDetails;
  socialProfiles: SocialProfile[];
  /** GA4 measurement ID. Public in page source; omit to disable the tag. */
  googleAnalyticsId?: string;
  googleBusiness?: GoogleBusinessProfile;
};

export type GoogleBusinessProfile = {
  name: string;
  /** Google Maps place ID (starts with "ChIJ"). */
  placeId: string;
  /** Decimal customer ID used by maps.google.com/?cid= links. */
  cid: string;
  latitude: number;
  longitude: number;
  /** Shown as-is on the site. Update both values (and checkedAt) when they change on Google. */
  rating: number;
  reviewCount: number;
  checkedAt: string;
};

export const siteConfig: SiteConfig = {
  name: "TimlalinTrip",
  // Must match the primary domain in Vercel; the apex redirects to www.
  url: "https://www.timlalintrip.com",
  locale: "en_GB",
  language: "en",
  tagline: "Desert adventures in the Timlalin Dunes",
  description:
    "Sandboarding, quad biking, buggy rides, camel rides and sunset experiences in the Timlalin Dunes near Tamri, the coastal dune landscape north of Agadir, Morocco.",
  logo: { src: "/logo/logo.png", width: 500, height: 300 },
  favicon: { src: "/favicon.ico", width: 40, height: 40 },
  socialImage: {
    src: "/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "Quad bike on the Timlalin Dunes above the Atlantic, with the TimlalinTrip logo",
  },
  contact: {
    email: "timlalintrip@gmail.com",
    whatsapp: "212659727363",
  },
  socialProfiles: [
    { network: "facebook", label: "Facebook", url: "https://www.facebook.com/share/1ERAhdd3wq/" },
    { network: "instagram", label: "Instagram", url: "https://www.instagram.com/timlalin_trip" },
  ],
  googleAnalyticsId: "G-SV64J2XFNT",
  googleBusiness: {
    name: "Timlalin Trip",
    placeId: "ChIJ9dx3WABZsg0RKDUvVbt7dSU",
    cid: "2699199596196738344",
    latitude: 30.6954764,
    longitude: -9.8261396,
    rating: 4.7,
    reviewCount: 136,
    checkedAt: "2026-12-03",
  },
};

export type NavItem = {
  label: string;
  href: string;
};

export const primaryNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Activities", href: "/activities" },
  { label: "Packages", href: "/packages" },
  { label: "Destinations", href: "/destinations" },
  { label: "About Us", href: "/about-us" },
  { label: "Travel Guide", href: "/travel-guide" },
  { label: "Contact", href: "/contact" },
];

export const footerNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Activities", href: "/activities" },
  { label: "Packages", href: "/packages" },
  { label: "Destinations", href: "/destinations" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about-us" },
  { label: "Travel Guide", href: "/travel-guide" },
  { label: "Contact", href: "/contact" },
  { label: "Book Now", href: "/book-now" },
];

export const legalNavigation: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];

export const planningNavigation: NavItem[] = [
  { label: "From Agadir", href: "/travel-guide/how-to-get-to-timlalin-dunes-from-agadir" },
  { label: "Sample itineraries", href: "/travel-guide/timlalin-dunes-day-itinerary" },
  { label: "Paradise Valley", href: "/destinations/paradise-valley" },
  { label: "Crocoparc", href: "/destinations/crocoparc" },
  { label: "Souss-Massa Park", href: "/destinations/souss-massa-national-park" },
  { label: "Dune photos", href: "/gallery" },
];

export function absoluteUrl(path = "/"): string {
  const url = new URL(path, `${siteConfig.url}/`).toString();
  // Keep the homepage canonical slash-free so sitemap URLs match the rendered tag.
  return path === "/" ? url.replace(/\/$/, "") : url;
}

export function hasContactDetails(contact: ContactDetails = siteConfig.contact): boolean {
  return Boolean(contact.email || contact.phone || contact.whatsapp || contact.address);
}
