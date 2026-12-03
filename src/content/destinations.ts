import { type Faq, type PracticalInfo } from "./activities";
import { media, type MediaAsset } from "./media";

/**
 * Bookable day trips / places near Agadir (separate from Timlalin dune activities).
 * Each destination has its own page under /destinations/[slug] with enquiry booking.
 */
export type DestinationSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  image?: MediaAsset;
};

export type Destination = {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  intro: string;
  overview: string[];
  expectations: { title: string; text: string }[];
  sections: DestinationSection[];
  practical?: PracticalInfo;
  faqs?: Faq[];
  heroImage: MediaAsset;
  galleryImages: MediaAsset[];
  relatedActivitySlugs: string[];
  relatedDestinationSlugs?: string[];
  relatedGuideSlugs?: string[];
  published: boolean;
};

const hotelPickup =
  "Hotel pickup and drop-off from Agadir, Taghazout, Tamraght or Aourir — tell us where you are staying";
const payOnArrival =
  "Reserve now, pay on arrival — no deposit required. Send an enquiry or message us on WhatsApp, and we confirm availability.";

const destinations: Destination[] = [
  {
    slug: "paradise-valley",
    name: "Paradise Valley Trip from Agadir",
    shortName: "Paradise Valley",
    title: "Paradise Valley Trip from Agadir",
    metaTitle: "Paradise Valley Trip from Agadir",
    metaDescription:
      "Book a Paradise Valley half-day trip from Agadir: natural pools, Atlas foothills hike and hotel pickup. Enquire to reserve — pay on arrival.",
    excerpt:
      "Half-day guided trip: scenic drive inland, walk into the palm gorge and free time by the natural rock pools.",
    intro:
      "Discover Paradise Valley from Agadir on a half-day guided day trip. Swim in natural pools when conditions allow, hike through the Atlas foothills and enjoy mountain views — with hotel pickup arranged when you enquire.",
    overview: [
      "Your journey begins with pickup from Agadir or Taghazout (Tamraght and Aourir on request). Leave the Atlantic coast behind as the road winds inland through hillside villages and argan country. Stops can include an argan cooperative and a mountain viewpoint before you reach the valley.",
      "A guided walk takes you into the palm-lined gorge along rocky paths. Then enjoy free time to photograph, rest in the shade or cool off in the natural pools when water levels allow — depth and flow change with the seasons.",
      "Allow about five hours including transfers and time in the valley. Price and exact pickup times (for example morning or afternoon) are confirmed when you [send your enquiry](/book-now). Combine another day with the [Timlalin Dunes](/activities) or [Crocoparc](/destinations/crocoparc).",
    ],
    expectations: [
      {
        title: "Natural rock pools",
        text: "Free time to swim or relax beside the pools when conditions allow — always follow your guide near the water.",
      },
      {
        title: "Atlas foothills scenery",
        text: "Palm groves, limestone walls and mountain views on a short walk into the gorge.",
      },
      {
        title: "Hotel pickup included",
        text: "Round-trip transfer from Agadir or Taghazout so you do not need to organise taxis yourself.",
      },
    ],
    sections: [
      {
        heading: "Sample itinerary",
        paragraphs: [
          "Times are indicative and confirmed with your pickup location. Typical flow for a morning departure:",
        ],
        list: [
          "Hotel pickup in Agadir, Taghazout or nearby",
          "Scenic drive inland — villages, argan stop and viewpoint",
          "Guided walk into Paradise Valley",
          "Free time at the pools: swim, relax, photos",
          "Return transfer to your accommodation",
        ],
        image: media.paradiseValleyPools,
      },
      {
        heading: "What to bring",
        list: [
          "Shoes with good grip for uneven rocky paths",
          "Swimsuit and towel if you want to swim",
          "Sunscreen, hat and drinking water",
          "Light snacks — food and drinks are not included",
        ],
      },
    ],
    practical: {
      duration: "About 5 hours (half day)",
      meetingPoint: "Hotel pickup — Agadir, Taghazout, Tamraght or Aourir",
      transport: hotelPickup,
      inclusions: [
        "Hotel pickup and drop-off",
        "Air-conditioned vehicle",
        "Local guide",
        "Paradise Valley visit with free time to explore",
        "Scenic drive through the Atlas foothills",
      ],
      whatToBring: [
        "Comfortable hiking shoes",
        "Swimsuit and towel",
        "Sunscreen, hat and water",
      ],
      bookingNotes: payOnArrival,
    },
    faqs: [
      {
        question: "How long is the Paradise Valley trip from Agadir?",
        answer:
          "A typical half-day tour lasts about five hours including transfers, short stops and time in the valley. Exact timing depends on your pickup point and traffic.",
      },
      {
        question: "Can you swim in Paradise Valley?",
        answer:
          "Yes, when water levels and conditions allow. Pool depth and flow change with rainfall and the season. Follow your guide’s advice near the water.",
      },
      {
        question: "Is the trip suitable for children?",
        answer:
          "Yes for most families. There is a short walk on uneven ground to the pools, so comfortable shoes help. Mention ages in your enquiry.",
      },
      {
        question: "Do I pay in advance?",
        answer:
          "No deposit is required to reserve. Send an enquiry or a WhatsApp message, we confirm availability, and you pay on arrival.",
      },
    ],
    heroImage: media.paradiseValley,
    galleryImages: [
      media.paradiseValley,
      media.paradiseValleyPools,
      media.paradiseValleyCanyon,
      media.paradiseValleyTerrace,
      media.paradiseValleyWalk,
    ],
    relatedActivitySlugs: ["horse-riding-agadir", "sandboarding-timlalin", "quad-biking-timlalin"],
    relatedDestinationSlugs: ["crocoparc", "souss-massa-national-park"],
    relatedGuideSlugs: ["things-to-do-near-agadir"],
    published: true,
  },
  {
    slug: "crocoparc",
    name: "Crocoparc Trip from Agadir",
    shortName: "Crocoparc",
    title: "Crocoparc Trip from Agadir",
    metaTitle: "Crocoparc Trip from Agadir",
    metaDescription:
      "Book a Crocoparc Agadir day trip with hotel pickup: Nile crocodiles, botanical gardens and family-friendly paths. Enquire to reserve — pay on arrival.",
    excerpt:
      "Family half-day: hotel transfer, entrance arrangement and free time among crocodiles and gardens.",
    intro:
      "Visit Crocoparc Agadir with hotel pickup from Agadir or Taghazout: Nile crocodiles in secure enclosures, botanical gardens and flat paths that suit families — reserve by enquiry and pay on arrival.",
    overview: [
      "Start with pickup from your hotel, then travel to Crocoparc. Entrance arrangements and the return meeting point are confirmed when you enquire so you can enjoy the park without organising separate taxis.",
      "Enter through the distinctive crocodile-mouth gateway and follow the viewing areas. Feeding demonstrations follow the park’s seasonal schedule — ask on arrival. Botanical gardens, tortoises, iguanas and other animals add variety beyond the crocodiles.",
      "Most visitors spend about two to three hours inside; with transfers plan roughly half a day. Pair with [Paradise Valley](/destinations/paradise-valley) or a [Timlalin dunes](/activities) day if you want contrast.",
    ],
    expectations: [
      {
        title: "Crocodile viewing",
        text: "Watch Nile crocodiles from secure paths and lookouts — safe for families, no contact with the animals.",
      },
      {
        title: "Gardens and more",
        text: "Themed botanical areas plus tortoises, iguanas and other animals in dedicated sections.",
      },
      {
        title: "Easy logistics",
        text: "Hotel pickup and drop-off so the outing is simple from Agadir or Taghazout.",
      },
    ],
    sections: [
      {
        heading: "Sample itinerary",
        list: [
          "Hotel pickup in Agadir or Taghazout",
          "Arrival at Crocoparc with entry arranged",
          "Crocodile viewing areas and park paths",
          "Botanical gardens and free time",
          "Return transfer to your accommodation",
        ],
        image: media.crocoparcGardens,
      },
      {
        heading: "Practical tips",
        list: [
          "Comfortable walking shoes",
          "Hat, sunscreen and water",
          "Flat paths suit strollers",
          "Follow barriers — do not touch the crocodiles",
        ],
      },
    ],
    practical: {
      duration: "About 3.5 hours with transfers",
      meetingPoint: "Hotel pickup — Agadir or Taghazout",
      transport: hotelPickup,
      inclusions: [
        "Hotel pickup and drop-off",
        "Air-conditioned vehicle",
        "Crocoparc entrance arrangement",
        "Free time to explore the park",
      ],
      whatToBring: ["Comfortable shoes", "Hat and sunscreen", "Water", "Camera or phone"],
      bookingNotes: payOnArrival,
    },
    faqs: [
      {
        question: "Is Crocoparc suitable for children?",
        answer:
          "Yes. Paths are generally flat and wide, there are playgrounds, and crocodile enclosures are secured for viewing only.",
      },
      {
        question: "How long does the trip take?",
        answer:
          "Most people spend two to three hours inside the park. With hotel transfers, plan about three and a half hours in total.",
      },
      {
        question: "Do I pay in advance?",
        answer:
          "No deposit is required to reserve. Send an enquiry or a WhatsApp message, we confirm availability, and you pay on arrival.",
      },
    ],
    heroImage: media.crocoparc,
    galleryImages: [
      media.crocoparc,
      media.crocoparcGardens,
      media.crocoparcGlassViewing,
      media.crocoparcMarmosets,
    ],
    relatedActivitySlugs: ["horse-riding-agadir", "sandboarding-timlalin"],
    relatedDestinationSlugs: ["paradise-valley", "souss-massa-national-park"],
    relatedGuideSlugs: ["things-to-do-near-agadir", "timlalin-dunes-with-kids"],
    published: true,
  },
  {
    slug: "souss-massa-national-park",
    name: "Souss-Massa National Park Trip",
    shortName: "Souss-Massa Park",
    title: "Souss-Massa National Park Trip from Agadir",
    metaTitle: "Souss-Massa Park Trip from Agadir",
    metaDescription:
      "Book a Souss-Massa National Park wildlife trip from Agadir: estuary birdwatching and protected reserves. Enquire to reserve — pay on arrival.",
    excerpt:
      "Half-day nature trip south of Agadir: estuary birds, rare antelopes and guided reserve access.",
    intro:
      "Explore Souss-Massa National Park from Agadir or Taghazout: coastal estuary birdwatching and protected wildlife reserves — with hotel pickup when you enquire.",
    overview: [
      "After hotel pickup, travel about forty minutes south through countryside to the park. A typical visit combines birdwatching around the Massa River estuary with time in a protected reserve such as Rokein.",
      "Look for flamingos, herons and other birds depending on season, and for conservation populations of oryx, addax and gazelles. Sightings are never guaranteed. The region is also linked to the endangered northern bald ibis — always keep a respectful distance.",
      "Entry to protected wildlife areas generally requires licensed accompaniment. Duration, inclusions and price are confirmed when you [enquire](/book-now). Read more about the northern coast in our [Tamri guide](/travel-guide/tamri-and-the-northern-bald-ibis).",
    ],
    expectations: [
      {
        title: "Estuary birdwatching",
        text: "Scan wetlands for flamingos, herons and seasonal visitors — binoculars help.",
      },
      {
        title: "Protected wildlife",
        text: "Look for oryx, addax and gazelles in managed habitats with your guide.",
      },
      {
        title: "Guided half day",
        text: "Hotel pickup, park access and return transfer arranged around your accommodation.",
      },
    ],
    sections: [
      {
        heading: "Sample itinerary",
        list: [
          "Hotel pickup in Agadir or Taghazout",
          "Drive south to the Souss-Massa area",
          "Birdwatching at the estuary",
          "Guided visit to a wildlife reserve",
          "Return transfer to your hotel",
        ],
        image: media.soussMassaWildlife,
      },
      {
        heading: "What to bring",
        list: [
          "Comfortable walking shoes",
          "Hat, sunscreen and water",
          "Light jacket for the coastal breeze",
          "Binoculars and a zoom lens if you have them",
        ],
      },
    ],
    practical: {
      duration: "About 4.5 hours (half day)",
      meetingPoint: "Hotel pickup — Agadir or Taghazout",
      transport: hotelPickup,
      inclusions: [
        "Hotel pickup and drop-off",
        "Air-conditioned vehicle",
        "Local guide / park accompaniment",
        "Park visit as arranged for your booking",
      ],
      whatToBring: [
        "Walking shoes",
        "Sun protection and water",
        "Binoculars if available",
      ],
      bookingNotes: payOnArrival,
    },
    faqs: [
      {
        question: "How far is the park from Agadir?",
        answer:
          "Roughly a 40-minute drive south of Agadir, which makes it a comfortable half-day outing with hotel pickup.",
      },
      {
        question: "Will I see the northern bald ibis?",
        answer:
          "The region is a last wild stronghold, but sightings are never guaranteed. Keep a respectful distance if you see one.",
      },
      {
        question: "Do I pay in advance?",
        answer:
          "No deposit is required to reserve. Send an enquiry or a WhatsApp message, we confirm availability, and you pay on arrival.",
      },
    ],
    heroImage: media.soussMassa,
    galleryImages: [media.soussMassa, media.soussMassaCoast, media.soussMassaWildlife],
    relatedActivitySlugs: ["horse-riding-agadir", "camel-ride", "canyon-tour"],
    relatedDestinationSlugs: ["paradise-valley", "crocoparc"],
    relatedGuideSlugs: ["tamri-and-the-northern-bald-ibis", "things-to-do-near-agadir"],
    published: true,
  },
];

export function getPublishedDestinations(): Destination[] {
  return destinations.filter((destination) => destination.published);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return getPublishedDestinations().find((destination) => destination.slug === slug);
}

export function getDestinationPath(destination: Pick<Destination, "slug">): string {
  return `/destinations/${destination.slug}`;
}

export function getDestinationsBySlugs(slugs: string[] = []): Destination[] {
  return slugs
    .map((slug) => getDestinationBySlug(slug))
    .filter((destination): destination is Destination => destination !== undefined);
}
