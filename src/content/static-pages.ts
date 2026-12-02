import type { PageMetadataInput } from "@/lib/seo";

/**
 * Title, description and canonical path for indexable static routes.
 * Activity and guide metadata live on those content records.
 */
export const staticPageSeo = {
  home: {
    title: "Timlalin Agadir Dunes: Quad, Sandboard & Canyon | TimlalinTrip",
    absoluteTitle: true,
    description:
      "Golden Timlalin dunes beside the Atlantic near Tamri, 1 hour north of Agadir. Quad from €25, sandboarding from €10, canyon walks and sunset tea. Pay on arrival.",
    path: "/",
  },
  activities: {
    title: "Timlalin Agadir Activities & Prices",
    description:
      "Timlalin Agadir activities near Tamri: quad from €25, sandboarding from €10, camel, buggy, Timlalin Canyon and sunset tea. Enquire for packages.",
    path: "/activities",
  },
  travelGuide: {
    title: "Timlalin Dunes Travel Guide",
    description:
      "Plan a Timlalin Dunes trip from Agadir: prices, packages, directions, best time to visit, the canyon, quad and sandboarding tips, and day trips from surf towns.",
    path: "/travel-guide",
  },
  destinations: {
    title: "Day Trips near Agadir",
    description:
      "Book Paradise Valley, Crocoparc or Souss-Massa National Park from Agadir: hotel pickup, guided half days. Enquire to reserve — pay on arrival.",
    path: "/destinations",
  },
  bookNow: {
    title: "Book Your Timlalin Dunes Adventure",
    description:
      "Send TimlalinTrip a booking enquiry for sandboarding, quad biking, buggy or camel rides, sunset tea or dinner in the Timlalin Dunes. We reply to confirm details.",
    path: "/book-now",
  },
  about: {
    title: "About Us",
    description:
      "Meet TimlalinTrip, a tourism brand dedicated to outdoor experiences in the Timlalin Dunes on Morocco's Atlantic coast north of Agadir, near Tamri.",
    path: "/about-us",
  },
  contact: {
    title: "Contact Us",
    description:
      "Get in touch with TimlalinTrip about a Timlalin trip from Agadir. Email, WhatsApp or send an enquiry with your preferred date and group size.",
    path: "/contact",
  },
  gallery: {
    title: "Timlalin Dunes Photos near Agadir",
    description:
      "Timlalin dunes photos near Tamri and Agadir: sandboarding, quad, camel, Timlalin Canyon, buggy rides and Atlantic sunsets from real TimlalinTrip days.",
    path: "/gallery",
  },
} satisfies Record<string, PageMetadataInput>;
