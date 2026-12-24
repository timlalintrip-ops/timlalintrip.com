import { fromPriceAmount } from "@/lib/format";
import {
  dunesHotelPickup,
  dunesMeetingPoint,
  getActivityBySlug,
  payOnArrival,
  type Activity,
  type Faq,
  type PracticalInfo,
} from "./activities";
import { media, type MediaAsset } from "./media";

/**
 * Packages combine several dune activities at one confirmed price per person.
 * Prices were set by the business on 2026-12-24. They exclude hotel pickup.
 */
export type TripPackage = {
  slug: string;
  /** Page heading. */
  name: string;
  /** Short label for cards, menus and the booking form. */
  shortName: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  overview: string[];
  /** Who the package suits, shown in the comparison table. */
  bestFor: string;
  /** Activities in the order they usually happen. */
  activitySlugs: string[];
  /** The order of the visit. Exact times are confirmed for each date. */
  plan: { title: string; text: string }[];
  heroImage: MediaAsset;
  galleryImages: MediaAsset[];
  practical: PracticalInfo & { price: string };
  faqs: Faq[];
  relatedGuideSlugs: string[];
  published: boolean;
};

const pickupFaq: Faq = {
  question: "Is hotel pickup included in the price?",
  answer:
    "No. The package price covers the activities, starting from the meeting point at the Timlalin Dunes near Tamri. Pickup from Agadir, Taghazout or Imsouane is an extra: tell us your hotel and group size and we confirm the cost before you decide. If you drive, see [how to get to Timlalin from Agadir](/travel-guide/how-to-get-to-timlalin-dunes-from-agadir).",
};

const paymentFaq: Faq = {
  question: "How do I book and pay?",
  answer:
    "Send an enquiry or a WhatsApp message with your date and group size. We confirm availability and the start time, and you pay on arrival. There is no deposit.",
};

const baseBring = [
  "Closed shoes",
  "Sunglasses and sun protection",
  "Clothes you do not mind getting sandy",
  "Water",
];

const packages: TripPackage[] = [
  {
    slug: "quad-and-sandboarding",
    name: "Quad Biking and Sandboarding Package at Timlalin",
    shortName: "Quad & Sandboarding",
    summary: "One hour on a quad across the dunes, then sandboarding down the slopes you have just ridden past.",
    metaTitle: "Quad & Sandboarding Timlalin: From €30",
    metaDescription:
      "Quad and sandboarding in the Timlalin dunes near Agadir: 1-hour guided quad ride plus sandboarding, board included, from €30 per person. Pay on arrival.",
    intro:
      "The classic Timlalin combo: a one-hour guided quad ride over the coastal dunes, followed by sandboarding with the board included. From €30 per person instead of €35 booked separately.",
    overview: [
      "The two activities fit together well. The [quad ride](/activities/quad-biking-timlalin) covers distance, from sandy tracks to dune ridges with Atlantic views. [Sandboarding](/activities/sandboarding-timlalin) then slows things down to one steep slope and as many runs as your legs allow.",
      "Most groups ride first. You get a full briefing and a short practice on the quad, about an hour with the guide, then you swap the quad for a board. If you prefer to sandboard on cooler morning sand, ask for the reverse order when you book.",
      "No experience is needed for either part. Beginners can sandboard standing or sitting, and the guide adapts the quad route to the group.",
    ],
    bestFor: "Active travellers, friends and first-timers",
    activitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin"],
    plan: [
      { title: "Meet and briefing", text: "Meet your guide at the dunes, learn the quad controls and take a short practice ride." },
      { title: "One-hour quad ride", text: "Ride across sand plains and dune ridges, with stops at ocean viewpoints for photos." },
      { title: "Sandboarding", text: "Pick up your board, learn how to stand, stop and fall safely, then take repeated runs down the slope." },
    ],
    heroImage: media.quadOceanView,
    galleryImages: [
      media.quadGroupLineup,
      media.sandboardingOceanView,
      media.quadAction,
      media.sandboardingBoard,
      media.quadDuneTop,
      media.sandboardingGroup,
    ],
    practical: {
      duration: "1-hour quad ride, plus sandboarding time",
      price: "From €30 per person",
      meetingPoint: dunesMeetingPoint,
      transport: dunesHotelPickup,
      inclusions: ["One-hour guided quad ride", "Briefing before departure", "Sandboarding with the board provided", "Local guide"],
      whatToBring: [...baseBring, "A scarf or buff against sand and wind"],
      bookingNotes: payOnArrival,
    },
    faqs: [
      {
        question: "How long does the quad and sandboarding package take?",
        answer:
          "The quad ride itself lasts about one hour. Plan a few hours in total for the briefing, the ride, your sandboarding runs and short breaks, plus the drive from Agadir or Taghazout.",
      },
      {
        question: "Do I need experience for quad biking or sandboarding?",
        answer:
          "No. Both start with instruction from the guide. Tell us about any concerns, or the ages of children in your group, when you enquire.",
      },
      pickupFaq,
      paymentFaq,
    ],
    relatedGuideSlugs: ["sandboarding-for-beginners", "quad-or-buggy-timlalin", "staying-safe-on-the-dunes"],
    published: true,
  },
  {
    slug: "camel-sandboarding-sunset-tea",
    name: "Camel Ride, Sandboarding and Sunset Tea Package",
    shortName: "Camel, Sandboarding & Sunset Tea",
    summary: "Sandboarding, a 40-minute camel ride and mint tea on the dunes as the sun goes down over the Atlantic.",
    metaTitle: "Camel, Sandboarding & Sunset Tea from €30",
    metaDescription:
      "Camel ride, sandboarding and sunset mint tea on the Timlalin dunes near Agadir, from €30 per person. A calm afternoon for families and couples. Pay on arrival.",
    intro:
      "An afternoon with no engines: sandboarding while the light is still high, a 40-minute camel ride, then Moroccan mint tea on the sand at sunset. From €30 per person.",
    overview: [
      "This is the package for families, couples and anyone who would rather hear the ocean than an engine. The [camel ride](/activities/camel-ride) and [sandboarding](/activities/sandboarding-timlalin) cost €30 per person when booked on their own; here the [sunset tea](/activities/sunset-tea) comes with them.",
      "The visit is planned backwards from sunset, so the start time changes through the year. We confirm it for your date when you book.",
      "Children often sandboard sitting down, like on a sled, and the camels walk slowly with a guide leading them.",
    ],
    bestFor: "Families, couples and a slower pace",
    activitySlugs: ["sandboarding-timlalin", "camel-ride", "sunset-tea"],
    plan: [
      { title: "Sandboarding", text: "Start with a few runs down the dune, standing or sitting, with the board provided." },
      { title: "40-minute camel ride", text: "Cross the golden dunes at walking pace with a local guide leading the camels." },
      { title: "Sunset tea", text: "Sit down on the sand with a glass of Moroccan mint tea and watch the sun drop into the Atlantic." },
    ],
    heroImage: media.camelTowardsDunes,
    galleryImages: [
      media.sunsetTeaSet,
      media.camelRider,
      media.sandboardingYoungRider,
      media.sunsetOcean,
      media.camelGroup,
      media.sunsetCanopy,
    ],
    practical: {
      duration: "40-minute camel ride, plus sandboarding and tea until sunset",
      price: "From €30 per person",
      meetingPoint: dunesMeetingPoint,
      transport: dunesHotelPickup,
      inclusions: [
        "Camel ride of about 40 minutes",
        "Sandboarding with the board provided",
        "Moroccan mint tea at sunset",
        "Local guide",
      ],
      whatToBring: [...baseBring, "A warm layer for after sunset"],
      bookingNotes: payOnArrival,
    },
    faqs: [
      {
        question: "What time does the package start?",
        answer:
          "In the afternoon, timed so that you have tea at sunset. Sunset moves through the year, so we confirm the exact start time for your date.",
      },
      {
        question: "Is this package suitable for children?",
        answer:
          "Yes. It is the calmest of our packages: children can sandboard sitting down, and the camels are led by a guide. Tell us the children's ages when you enquire. Our [guide to Timlalin with kids](/travel-guide/timlalin-dunes-with-kids) has more tips.",
      },
      pickupFaq,
      paymentFaq,
    ],
    relatedGuideSlugs: ["timlalin-dunes-with-kids", "watching-the-sunset-at-timlalin-dunes", "your-first-camel-ride"],
    published: true,
  },
  {
    slug: "quad-camel-sandboarding-canyon",
    name: "Quad, Camel, Sandboarding and Canyon Package",
    shortName: "Quad, Camel, Sandboarding & Canyon",
    summary: "The four main Timlalin activities in one visit: quad, camel ride, sandboarding and the sandstone canyon.",
    metaTitle: "Quad, Camel, Sandboarding & Canyon from €45",
    metaDescription:
      "Four Timlalin activities in one visit near Agadir: 1-hour quad, camel ride, sandboarding and a guided canyon walk, from €45 per person instead of €65.",
    intro:
      "Quad biking, a camel ride, sandboarding and the Timlalin Canyon in a single visit. From €45 per person; booked one by one, the same four activities start from €65.",
    overview: [
      "If you only have one day at Timlalin and want to see both the dunes and the rock, this is the package to choose. You cover the coast by [quad](/activities/quad-biking-timlalin), cross the sand on a [camel](/activities/camel-ride), slide down it on a [board](/activities/sandboarding-timlalin) and walk between the sandstone walls of [Timlalin Canyon](/activities/canyon-tour).",
      "The guided parts add up to a little over two hours: one hour on the quad, about 40 minutes on the camel and 35–50 minutes in the canyon. Sandboarding and breaks come on top, so allow at least half a day.",
      "We alternate fast and slow activities so nobody runs out of energy. If your group has mixed ages, tell us and we will adjust the order.",
    ],
    bestFor: "Seeing dunes and canyon in one visit",
    activitySlugs: ["quad-biking-timlalin", "canyon-tour", "sandboarding-timlalin", "camel-ride"],
    plan: [
      { title: "One-hour quad ride", text: "Start with the briefing and a guided ride across the dunes to the ocean viewpoints." },
      { title: "Timlalin Canyon walk", text: "Walk for 35–50 minutes through narrow passages between layered sandstone walls." },
      { title: "Sandboarding", text: "Back on the sand, take a board and work on your runs down the dune face." },
      { title: "Camel ride", text: "Finish at an easy pace with about 40 minutes in the saddle." },
    ],
    heroImage: media.quadCoastRide,
    galleryImages: [
      media.canyonFromAbove,
      media.camelSaddle,
      media.sandboardingClimb,
      media.canyonGroup,
      media.quadTwoRiders,
      media.camelResting,
    ],
    practical: {
      duration: "Half a day (1 h quad, 40 min camel, 35–50 min canyon, plus sandboarding)",
      price: "From €45 per person",
      meetingPoint: dunesMeetingPoint,
      transport: dunesHotelPickup,
      inclusions: [
        "One-hour guided quad ride",
        "Camel ride of about 40 minutes",
        "Sandboarding with the board provided",
        "Guided Timlalin Canyon walk",
        "Local guide",
      ],
      whatToBring: [...baseBring, "A camera for the canyon"],
      bookingNotes: payOnArrival,
    },
    faqs: [
      {
        question: "Can we do all four activities in half a day?",
        answer:
          "Yes. The quad, camel and canyon take a little over two hours together, and sandboarding time is flexible. Allow at least half a day at the dunes, plus about one hour each way from Agadir.",
      },
      {
        question: "Can someone in our group skip the quad?",
        answer:
          "Tell us before the visit. We can suggest another package for that person, such as the [camel, sandboarding and sunset tea package](/packages/camel-sandboarding-sunset-tea).",
      },
      pickupFaq,
      paymentFaq,
    ],
    relatedGuideSlugs: ["exploring-the-timlalin-canyon", "timlalin-dunes-day-itinerary", "choosing-a-desert-activity"],
    published: true,
  },
  {
    slug: "full-timlalin-adventure",
    name: "Full Timlalin Adventure: Quad, Camel, Canyon and Sunset Tea",
    shortName: "Full Adventure & Sunset Tea",
    summary: "Quad, canyon, sandboarding and camel ride in one afternoon, ending with mint tea at sunset.",
    metaTitle: "Timlalin Full Adventure & Sunset Tea from €50",
    metaDescription:
      "The full Timlalin afternoon near Agadir: quad, canyon, sandboarding, camel ride and mint tea at sunset, from €50 per person. Local guide, pay on arrival.",
    intro:
      "Everything the dunes offer by day, timed to finish with Moroccan mint tea as the sun sets over the Atlantic. Five experiences from €50 per person.",
    overview: [
      "This is our four-activity day with the best hour of the light added at the end. You ride, walk the canyon and sandboard first, then slow down with the camel ride and sit on the dunes for [sunset tea](/activities/sunset-tea).",
      "On their own, the quad, camel ride, sandboarding and canyon walk start from €65 per person before tea. The package is €50.",
      "Because the day ends at sunset, the start time depends on the season. The sun sets earlier in winter, so the day begins earlier too. We confirm the time for your date.",
    ],
    bestFor: "First visits and a full afternoon",
    activitySlugs: ["quad-biking-timlalin", "canyon-tour", "sandboarding-timlalin", "camel-ride", "sunset-tea"],
    plan: [
      { title: "Quad ride", text: "One hour with your guide across the dunes and along the ocean viewpoints." },
      { title: "Canyon walk", text: "A guided 35–50 minute walk between the walls of Timlalin Canyon." },
      { title: "Sandboarding", text: "Runs down the dune face with the board provided." },
      { title: "Camel ride", text: "About 40 minutes across the sand as the shadows get longer." },
      { title: "Sunset tea", text: "Mint tea on the dunes while the sun goes down over the Atlantic." },
    ],
    heroImage: media.sunsetQuads,
    galleryImages: [
      media.quadTrail,
      media.canyonPassage,
      media.sandboardingWalkUp,
      media.camelRide,
      media.sunsetCandles,
      media.sunsetPicnic,
    ],
    practical: {
      duration: "An afternoon, ending at sunset",
      price: "From €50 per person",
      meetingPoint: dunesMeetingPoint,
      transport: dunesHotelPickup,
      inclusions: [
        "One-hour guided quad ride",
        "Guided Timlalin Canyon walk",
        "Sandboarding with the board provided",
        "Camel ride of about 40 minutes",
        "Moroccan mint tea at sunset",
        "Local guide",
      ],
      whatToBring: [...baseBring, "A warm layer for after sunset", "A camera"],
      bookingNotes: payOnArrival,
    },
    faqs: [
      {
        question: "What time does the full adventure start?",
        answer:
          "It is planned to end at sunset, so the start moves with the season: earlier in winter, later in summer. We confirm the exact time for your date when you enquire.",
      },
      {
        question: "Can we stay for dinner afterwards?",
        answer:
          "Yes. The [full day with dinner package](/packages/full-day-with-dinner) adds a traditional Moroccan dinner in the dunes after sunset, from €70 per person.",
      },
      pickupFaq,
      paymentFaq,
    ],
    relatedGuideSlugs: ["timlalin-dunes-day-itinerary", "best-time-to-visit-timlalin-dunes", "photography-tips-timlalin-dunes"],
    published: true,
  },
  {
    slug: "full-day-with-dinner",
    name: "Full Day at Timlalin with Dinner in the Dunes",
    shortName: "Full Day with Dinner",
    summary: "All the dune activities, sunset tea, then a traditional Moroccan dinner under the night sky.",
    metaTitle: "Timlalin Full Day with Dinner from €70",
    metaDescription:
      "A full day at Timlalin near Agadir: quad, canyon, sandboarding, camel ride, sunset tea and Moroccan dinner in the dunes, from €70 per person. Pay on arrival.",
    intro:
      "Stay from the first quad ride to dinner after dark. Quad, canyon, sandboarding, camel ride, sunset tea and a traditional Moroccan dinner in the dunes, from €70 per person.",
    overview: [
      "The complete visit, for people who want one day out from Agadir, Taghazout or Imsouane and do not want to leave when the sun goes down. The daytime part is the same as the [Full Adventure](/packages/full-timlalin-adventure); then the [Moroccan dinner](/activities/moroccan-dinner) is served in the dunes instead of a restaurant in town.",
      "Tell us about vegetarian meals, allergies or other dietary needs when you book, so the food can be prepared for you. The menu is confirmed in our reply.",
      "Evenings by the ocean cool down quickly. Bring a warm layer even if the day was hot.",
    ],
    bestFor: "Couples, celebrations and one big day out",
    activitySlugs: [
      "quad-biking-timlalin",
      "canyon-tour",
      "sandboarding-timlalin",
      "camel-ride",
      "sunset-tea",
      "moroccan-dinner",
    ],
    plan: [
      { title: "Quad ride", text: "One hour across the dunes with your guide, after a full briefing." },
      { title: "Canyon walk", text: "35–50 minutes on foot through Timlalin Canyon." },
      { title: "Sandboarding", text: "Runs down the dune face with the board provided." },
      { title: "Camel ride", text: "About 40 minutes in the saddle in the late afternoon." },
      { title: "Sunset tea", text: "Moroccan mint tea on the sand as the light turns copper." },
      { title: "Moroccan dinner", text: "A traditional meal in the dunes after dark, before the drive home." },
    ],
    heroImage: media.sunsetDuneCampfire,
    galleryImages: [
      media.moroccanDinner,
      media.quadDunes,
      media.canyonPath,
      media.dinnerNightCamp,
      media.camelRide,
      media.dinnerLanterns,
    ],
    practical: {
      duration: "A full day, ending after dinner",
      price: "From €70 per person",
      meetingPoint: dunesMeetingPoint,
      transport: dunesHotelPickup,
      inclusions: [
        "One-hour guided quad ride",
        "Guided Timlalin Canyon walk",
        "Sandboarding with the board provided",
        "Camel ride of about 40 minutes",
        "Moroccan mint tea at sunset",
        "Traditional Moroccan dinner in the dunes",
        "Local guide",
      ],
      whatToBring: [...baseBring, "A warm layer for the evening", "A camera"],
      bookingNotes: payOnArrival,
    },
    faqs: [
      {
        question: "Is there a vegetarian option for the dinner?",
        answer:
          "Mention vegetarian meals, allergies or other dietary requirements in your enquiry and we confirm what can be prepared before your visit.",
      },
      {
        question: "How do we get back to Agadir after dinner?",
        answer:
          "Dinner ends after dark, about one hour's drive from Agadir. If you would rather not drive at night, ask for hotel pickup and return when you enquire. It is an extra on top of the package price.",
      },
      pickupFaq,
      paymentFaq,
    ],
    relatedGuideSlugs: ["moroccan-dinner-in-the-dunes", "romantic-things-to-do-near-agadir", "timlalin-dunes-day-itinerary"],
    published: true,
  },
];

export function getPublishedPackages(): TripPackage[] {
  return packages.filter((item) => item.published);
}

export function getPackageBySlug(slug: string): TripPackage | undefined {
  return getPublishedPackages().find((item) => item.slug === slug);
}

export function getPackagePath(item: Pick<TripPackage, "slug">): string {
  return `/packages/${item.slug}`;
}

export function getPackageActivities(item: TripPackage): Activity[] {
  return item.activitySlugs
    .map((slug) => getActivityBySlug(slug))
    .filter((activity): activity is Activity => activity !== undefined);
}

export function getPackagesWithActivity(activitySlug: string): TripPackage[] {
  return getPublishedPackages().filter((item) => item.activitySlugs.includes(activitySlug));
}

/**
 * What the activities with a published price start from when booked one by one.
 * `complete` is false when the package also includes an activity without a
 * published price (sunset tea, dinner), so the real separate total is higher.
 */
export function getSeparatePrice(item: TripPackage): { total: number; complete: boolean } {
  const amounts = getPackageActivities(item).map((activity) => fromPriceAmount(activity.practical?.price));
  return {
    total: amounts.reduce<number>((sum, amount) => sum + (amount ?? 0), 0),
    complete: amounts.every((amount) => amount !== undefined),
  };
}

export const packagesHubFaqs: Faq[] = [
  {
    question: "How much does a Timlalin package cost?",
    answer:
      "Packages start from €30 per person for [quad and sandboarding](/packages/quad-and-sandboarding) or [camel, sandboarding and sunset tea](/packages/camel-sandboarding-sunset-tea). Four activities start from €45, the full adventure with sunset tea from €50 and the full day with dinner from €70. Hotel pickup is extra.",
  },
  {
    question: "Is a package cheaper than booking activities separately?",
    answer:
      "Yes, for the activities with a published price. Quad and sandboarding start from €35 separately and €30 as a package. Quad, camel, sandboarding and canyon start from €65 separately and €45 as a package. All single prices are in the [Timlalin price guide](/travel-guide/timlalin-trip-prices).",
  },
  {
    question: "Do the packages include transport from Agadir or Taghazout?",
    answer:
      "Transport is not part of the price. You can drive to the meeting point near Tamri, about 60 km north of Agadir, or ask us to add hotel pickup from Agadir, Taghazout or Imsouane.",
  },
  {
    question: "Can we change what is in a package?",
    answer:
      "Ask us. If you would like to swap an activity or add a [buggy tour](/activities/buggy-adventure), say so on WhatsApp or in your enquiry and we confirm what is possible and the price for your group.",
  },
  {
    question: "Which package is best for families with children?",
    answer:
      "The [camel, sandboarding and sunset tea package](/packages/camel-sandboarding-sunset-tea) is the calmest. Quad rules for children depend on their age and the conditions on the day, so tell us their ages first.",
  },
];
