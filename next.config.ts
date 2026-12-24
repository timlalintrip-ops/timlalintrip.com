import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Static (nonce-free) policy: nonces require per-request rendering, which is
// incompatible with the prerendered/partially prerendered pages used here.
// Next.js still needs inline scripts for its streamed RSC payload, hence
// 'unsafe-inline' in script-src. Third-party origins are limited to GA4,
// Cloudinary photos and the Google Maps embed.
const googleAnalyticsOrigins = {
  scripts: "https://*.googletagmanager.com",
  images: "https://*.google-analytics.com https://*.googletagmanager.com",
  connect:
    "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
};

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${googleAnalyticsOrigins.scripts}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://res.cloudinary.com ${googleAnalyticsOrigins.images}`,
  "font-src 'self'",
  `connect-src 'self' ${googleAnalyticsOrigins.connect}`,
  "frame-src https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** Removed guide slug → page that now holds its content. */
const mergedGuides: Record<string, string> = {
  "quad-biking-near-agadir": "/activities/quad-biking-timlalin",
  "timlalin-quad-biking-tickets": "/activities/quad-biking-timlalin",
  "sandboarding-at-timlalin-dunes": "/activities/sandboarding-timlalin",
  "half-day-vs-full-day-timlalin": "/travel-guide/timlalin-dunes-day-itinerary",
  "visiting-tamri-near-timlalin": "/travel-guide/tamri-and-the-northern-bald-ibis",
  "timlalin-from-imsouane": "/travel-guide/timlalin-dunes-from-taghazout-and-imsouane",
  "timlalin-desert-experience": "/travel-guide/timlalin-dunes-vs-sahara-desert",
  "where-are-the-timlalin-dunes": "/travel-guide/what-is-timlalin-morocco",
  "timlalin-trip-packages": "/packages",
  "quad-and-sandboarding-timlalin": "/packages/quad-and-sandboarding",
  "timlalin-dunes-activities": "/activities",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    // Local destination photos and the logo are optimised here. Timlalin photos
    // come from Cloudinary through the loader in CloudinaryImage instead.
    localPatterns: [{ pathname: "/images/**" }, { pathname: "/logo/**" }],
  },
  // Thin guides merged into stronger pages keep their links and rankings.
  async redirects() {
    return Object.entries(mergedGuides).map(([slug, destination]) => ({
      source: `/travel-guide/${slug}`,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
