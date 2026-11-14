import type { Guide } from "../guides";
import { media } from "../media";

/**
 * Keyword-focused guides for Timlalin search demand
 * (prices, packages, tickets, Marrakech, Imsouane, petit train, etc.).
 */
export const seoClusterGuides: Guide[] = [
  {
    slug: "timlalin-trip-prices",
    title: "Timlalin Trip Price: Costs from Agadir (2026)",
    metaTitle: "Timlalin Trip Price from Agadir",
    metaDescription:
      "Timlalin trip price from Agadir: sandboarding from €10, quad from €25, camel from €20, canyon from €10. See what is included and how to get a quote.",
    category: "planning",
    excerpt:
      "Clear Timlalin trip price list — starting costs and what is confirmed when you enquire.",
    intro:
      "Looking up Timlalin trip price? Here are TimlalinTrip starting prices for dune activities near Tamri, north of Agadir. Extras such as hotel pickup are confirmed when you enquire. You pay on arrival — no deposit is required to reserve.",
    sections: [
      {
        heading: "Published starting prices",
        paragraphs: [
          "These are TimlalinTrip starting prices for the dunes near Tamri, about an hour north of Agadir. Combos, group size and pickup change the final total, so treat the figures below as a baseline.",
        ],
        list: [
          "[Sandboarding](/activities/sandboarding-timlalin): from €10 per person (board included)",
          "[Quad biking](/activities/quad-biking-timlalin): from €25 per person (about one hour guided ride)",
          "[Camel ride](/activities/camel-ride): from €20 per person",
          "[Canyon tour](/activities/canyon-tour): from €10 per person",
        ],
      },
      {
        heading: "Activities priced when you enquire",
        paragraphs: [
          "[Buggy adventure](/activities/buggy-adventure), [sunset tea](/activities/sunset-tea), [Moroccan dinner](/activities/moroccan-dinner) and [horse riding near Agadir](/activities/horse-riding-agadir) are confirmed in your reply so the quote matches your date, group and pickup. Day trips to [Paradise Valley](/destinations/paradise-valley), [Crocoparc](/destinations/crocoparc) and [Souss-Massa](/destinations/souss-massa-national-park) work the same way.",
        ],
      },
      {
        heading: "What usually affects the total",
        list: [
          "Hotel pickup from Agadir, Taghazout or Imsouane (extra when arranged)",
          "Combining two activities in one outing",
          "Group size and preferred departure time",
          "Seasonal demand on popular sunset slots",
        ],
        image: media.quadAction,
      },
      {
        heading: "How to get an exact quote",
        paragraphs: [
          "Send an [enquiry](/book-now) with your dates, hotel, group size and the activities you want. We reply with availability and a clear total. For package ideas, see [Timlalin trip packages](/travel-guide/timlalin-trip-packages).",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the Timlalin trip price from Agadir?",
        answer:
          "It depends on the activity. Sandboarding starts from €10, quad biking from €25, camel rides from €20 and the canyon tour from €10. Pickup and combos are confirmed when you enquire.",
      },
      {
        question: "Do I pay the Timlalin trip price online in advance?",
        answer:
          "No. Reserve by enquiry and pay on arrival. We confirm the Timlalin trip price before your day so there are no surprises.",
      },
    ],
    heroImage: media.sandboarding,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["sandboarding-timlalin", "quad-biking-timlalin", "camel-ride", "canyon-tour"],
    relatedGuideSlugs: ["timlalin-trip-packages", "timlalin-dunes-tickets-booking", "how-to-book-a-timlalin-trip"],
    published: true,
  },
  {
    slug: "timlalin-trip-packages",
    title: "Timlalin Trip Packages: Combos from Agadir",
    metaTitle: "Timlalin Trip Packages from Agadir",
    metaDescription:
      "Timlalin trip packages from Agadir: quad and sandboarding, camel with sunset tea, canyon with dunes. Build a half day or full day that fits your group.",
    category: "planning",
    excerpt:
      "Timlalin trip packages — ready-made combos from a short adrenaline slot to a full coastal day.",
    intro:
      "Timlalin trip packages mean two or more experiences booked together so transfers, timing and price stay coherent. Below are the combinations guests ask for most often. Exact package prices are confirmed when you [enquire](/book-now).",
    sections: [
      {
        heading: "Popular dune combos",
        list: [
          "Quad + sandboarding — ride first, then board the slopes",
          "Camel ride + sunset tea — slower pace and golden light",
          "Canyon tour + dunes — stone walls and open sand in one day",
          "Sandboarding + camel — active morning, relaxed afternoon",
        ],
        image: media.quadTwoRiders,
      },
      {
        heading: "Half-day versus full-day packages",
        paragraphs: [
          "A half day often covers one motorised activity plus tea or a short walk. A full day can add the [canyon](/activities/canyon-tour), a [camel ride](/activities/camel-ride) and [sunset tea](/activities/sunset-tea). See [half day vs full day at Timlalin](/travel-guide/half-day-vs-full-day-timlalin) for timing.",
        ],
      },
      {
        heading: "Dunes plus Agadir day trips",
        paragraphs: [
          "Many visitors spend one day at Timlalin and another at [Paradise Valley](/destinations/paradise-valley) or [Crocoparc](/destinations/crocoparc). Combining everything into a single rushed day is possible but tiring — ask us for a realistic schedule.",
        ],
      },
      {
        heading: "How packages are priced",
        paragraphs: [
          "Published starting prices (for example quad from €25 and sandboarding from €10) form the base. Pickup, tea and dinner are added when requested. Read [Timlalin trip prices](/travel-guide/timlalin-trip-prices) for the current list.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I book quad and sandboarding together?",
        answer:
          "Yes. Quad plus sandboarding is one of the most requested Timlalin packages. Tell us your preferred order and pickup hotel when you enquire.",
      },
      {
        question: "Are packages cheaper than booking separately?",
        answer:
          "Combining activities often simplifies transfers and timing. The final package price is confirmed in your enquiry reply.",
      },
    ],
    heroImage: media.sunsetDuneCampfire,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "camel-ride", "sunset-tea"],
    relatedGuideSlugs: ["timlalin-trip-prices", "quad-and-sandboarding-timlalin", "half-day-vs-full-day-timlalin"],
    published: true,
  },
  {
    slug: "timlalin-dunes-tour-from-agadir",
    title: "Timlalin Trip from Agadir: Dunes Tour Day Guide",
    metaTitle: "Timlalin Trip from Agadir Tour",
    metaDescription:
      "Timlalin trip from Agadir and Timlalin Dunes tour guide: hotel pickup, activity choices, timing and booking. Coastal dunes near Tamri, about one hour north.",
    category: "planning",
    excerpt:
      "Timlalin trip from Agadir — from hotel pickup to sunset tea on the Timlalin Dunes tour.",
    intro:
      "A Timlalin trip from Agadir is a coastal day trip to the Timlalin Dunes near Tamri — not the deep Sahara. Expect roughly an hour on the N1, then guided activities with ocean views. This Timlalin Dunes tour page covers the experience; for pure driving directions see [how to get to Timlalin from Agadir](/travel-guide/how-to-get-to-timlalin-dunes-from-agadir).",
    sections: [
      {
        heading: "Typical tour flow",
        list: [
          "Pickup from your Agadir hotel (when arranged)",
          "Scenic drive north via Taghazout towards Tamri",
          "Safety briefing and your chosen activity",
          "Optional tea, photos or a second activity",
          "Return transfer to Agadir",
        ],
        image: media.quadCoastRide,
      },
      {
        heading: "Which activities to choose",
        paragraphs: [
          "First-timers often pick [quad biking](/activities/quad-biking-timlalin) or [sandboarding](/activities/sandboarding-timlalin). Families lean toward [camel rides](/activities/camel-ride) and [sunset tea](/activities/sunset-tea). Browse the full list on [Timlalin dunes activities](/travel-guide/timlalin-dunes-activities).",
        ],
      },
      {
        heading: "Morning or afternoon departure",
        paragraphs: [
          "Morning slots favour brighter light and cooler temperatures for active rides. Afternoon departures pair well with sunset on the crest. Our [best time to visit](/travel-guide/best-time-to-visit-timlalin-dunes) guide helps you choose.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long is a Timlalin trip from Agadir?",
        answer:
          "With transfers, plan a half day for one activity or closer to a full day if you combine rides, canyon and sunset tea on a Timlalin Dunes tour.",
      },
      {
        question: "Is hotel pickup included on a Timlalin Dunes tour?",
        answer:
          "Pickup from Agadir can be added when you enquire. Confirm your hotel name so we can set the meeting time.",
      },
    ],
    heroImage: media.quadOceanView,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "sunset-tea"],
    relatedGuideSlugs: [
      "how-to-get-to-timlalin-dunes-from-agadir",
      "timlalin-dunes-day-itinerary",
      "timlalin-trip-packages",
    ],
    published: true,
  },
  {
    slug: "timlalin-dunes-from-marrakech",
    title: "Timlalin Dunes from Marrakech: Day Trip Reality Check",
    metaTitle: "Timlalin Dunes from Marrakech",
    metaDescription:
      "Timlalin Dunes from Marrakech: drive times, overnight Agadir options and why most travellers base themselves on the Atlantic coast instead of a rushed day trip.",
    category: "planning",
    excerpt:
      "Timlalin Dunes from Marrakech is a long haul — when a day trip works and when overnight is wiser.",
    intro:
      "Planning Timlalin Dunes from Marrakech? The geography differs from short Agadir trips. Timlalin sits on the Atlantic north of Agadir, near Tamri. From Marrakech you face several hours of driving each way — possible, but rarely the most comfortable one-day plan.",
    sections: [
      {
        heading: "How far is Timlalin from Marrakech?",
        paragraphs: [
          "Expect a long day on the road: Marrakech to Agadir alone is commonly four to five hours depending on traffic and stops, then about another hour north to the dunes. A same-day return leaves little time for activities.",
        ],
      },
      {
        heading: "Better options than a rushed day trip",
        list: [
          "Stay overnight in Agadir or Taghazout, then visit Timlalin the next morning",
          "Combine Timlalin with a multi-day Agadir stay rather than a Marrakech add-on",
          "If you only have one free day from Marrakech, prioritise closer experiences or accept an early start and late return",
        ],
        image: media.sandboardingOceanView,
      },
      {
        heading: "If you still want to come from Marrakech",
        paragraphs: [
          "Arrange private transfer or a driver who knows the route, leave very early, and keep the Timlalin programme simple — for example one [quad](/activities/quad-biking-timlalin) or [sandboarding](/activities/sandboarding-timlalin) session plus photos. Mention Marrakech as your start point in your [enquiry](/book-now) so we can advise honestly on timing.",
        ],
      },
      {
        heading: "Easier bases for Timlalin",
        paragraphs: [
          "Agadir, Taghazout and Imsouane are the practical bases. See [Timlalin from Taghazout and Imsouane](/travel-guide/timlalin-dunes-from-taghazout-and-imsouane) and [from Agadir](/travel-guide/how-to-get-to-timlalin-dunes-from-agadir).",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Timlalin Dunes a good day trip from Marrakech?",
        answer:
          "It is possible but long. Most travellers enjoy Timlalin more when staying on the Agadir coast overnight.",
      },
      {
        question: "How many hours is Marrakech to Timlalin?",
        answer:
          "Plan several hours each way via Agadir. Exact times depend on traffic, stops and your vehicle.",
      },
    ],
    heroImage: media.activitiesHero,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "camel-ride"],
    relatedGuideSlugs: [
      "how-to-get-to-timlalin-dunes-from-agadir",
      "timlalin-dunes-tour-from-agadir",
      "where-are-the-timlalin-dunes",
    ],
    published: true,
  },
  {
    slug: "what-is-timlalin-morocco",
    title: "Timlalin Morocco: Coastal Dunes near Agadir Explained",
    metaTitle: "Timlalin Morocco Dunes Guide",
    metaDescription:
      "Timlalin Morocco explained: coastal dunes near Tamri, about 60 km north of Agadir — sandboarding, quad, camel and canyon with Atlantic views. Not the Sahara.",
    category: "planning",
    excerpt:
      "Timlalin Morocco in plain words: where it is, what you do there, and how it differs from Sahara camps.",
    intro:
      "Timlalin Morocco (also written Timlaline) is a coastal dune landscape in the Souss-Massa region, near Tamri on the Atlantic road north of Agadir. Searches for Timlalin Morocco usually ask whether it is a town, a Sahara camp or a day-trip beach dune — it is the last of those, with guided outdoor activities.",
    sections: [
      {
        heading: "Location in one sentence",
        paragraphs: [
          "Timlalin sits beside the N1 between Taghazout and Imsouane, roughly 60 km north of Agadir, with sand hills that look out over the ocean. Details: [where are the Timlalin Dunes](/travel-guide/where-are-the-timlalin-dunes).",
        ],
        image: media.quadDuneTop,
      },
      {
        heading: "What visitors come for",
        list: [
          "Sandboarding on long dune faces",
          "Guided quad and buggy rides",
          "Camel rides and sunset tea",
          "A short canyon walk in sculpted sandstone",
        ],
      },
      {
        heading: "Timlalin versus the Sahara",
        paragraphs: [
          "Timlalin is a coastal dune day trip. The Sahara (for example Merzouga or Chegaga) means long inland travel and overnight camps. Compare both in [Timlalin dunes vs Sahara](/travel-guide/timlalin-dunes-vs-sahara-desert).",
        ],
      },
      {
        heading: "Spelling and nearby names",
        paragraphs: [
          "You may see Timlalin, Timlaline, Timlalin Dunes or Timlalin Tamri. They point to the same coastal area. Tamri is the nearby village; Imsouane and Taghazout are the surf towns on either side.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Timlalin in the Sahara?",
        answer:
          "No. Timlalin is a coastal dune field on Morocco’s Atlantic coast near Tamri, north of Agadir.",
      },
      {
        question: "How do you pronounce Timlalin?",
        answer:
          "Visitors usually say something close to “tim-la-leen”. Local spellings vary between Timlalin and Timlaline.",
      },
    ],
    heroImage: media.sandboardingClimb,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["sandboarding-timlalin", "quad-biking-timlalin", "canyon-tour"],
    relatedGuideSlugs: [
      "where-are-the-timlalin-dunes",
      "timlalin-dunes-vs-sahara-desert",
      "timlalin-desert-experience",
    ],
    published: true,
  },
  {
    slug: "timlalin-dunes-tickets-booking",
    title: "Timlalin Dunes Tickets: Booking and Payment Explained",
    metaTitle: "Timlalin Dunes Tickets Booking",
    metaDescription:
      "Timlalin dunes tickets explained: reserve by enquiry, confirm price and time, then pay on arrival. No online ticket gate — how TimlalinTrip booking works.",
    category: "planning",
    excerpt:
      "Timlalin dunes tickets are activity slots, not park wristbands — here is how booking works.",
    intro:
      "Searching Timlalin dunes tickets? There is no turnstile on the sand. You book a guided activity slot with TimlalinTrip — not a theme-park pass. Reservation is by enquiry; payment is on arrival.",
    sections: [
      {
        heading: "What you are actually booking",
        paragraphs: [
          "Your “ticket” is a confirmed time for [sandboarding](/activities/sandboarding-timlalin), [quad biking](/activities/quad-biking-timlalin), [camel](/activities/camel-ride), [canyon](/activities/canyon-tour) or another activity, plus any agreed pickup. Starting prices are listed on each activity page and summarised in [Timlalin trip prices](/travel-guide/timlalin-trip-prices).",
        ],
      },
      {
        heading: "Step-by-step booking",
        list: [
          "Choose activities on the [activities](/activities) page",
          "Send dates, hotel and group size via [book now](/book-now)",
          "Receive confirmation of time, meeting point and price",
          "Meet your guide and pay on arrival",
        ],
        image: media.camelSaddle,
      },
      {
        heading: "Quad tickets and combo tickets",
        paragraphs: [
          "Searches for Timlalin dunes quad tickets or quad sandboarding tickets still follow the same process — enquire for a shared slot rather than buying a barcode online. See [Timlalin quad biking tickets](/travel-guide/timlalin-quad-biking-tickets) and [quad and sandboarding](/travel-guide/quad-and-sandboarding-timlalin).",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need tickets to enter the Timlalin Dunes?",
        answer:
          "There is no general entry ticket for the landscape. You book a guided TimlalinTrip activity and pay on arrival after we confirm your slot.",
      },
      {
        question: "Can I buy Timlalin tickets online?",
        answer:
          "You reserve by enquiry online. Payment is collected on arrival once the price and time are confirmed.",
      },
    ],
    heroImage: media.quadHelmets,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "camel-ride"],
    relatedGuideSlugs: ["how-to-book-a-timlalin-trip", "timlalin-trip-prices", "timlalin-quad-biking-tickets"],
    published: true,
  },
  {
    slug: "le-petit-train-agadir",
    title: "Le Petit Train Agadir: Beach Loop + Timlalin Day Ideas",
    metaTitle: "Le Petit Train Agadir Guide",
    metaDescription:
      "Le Petit Train Agadir is a tourist road train along the beachfront. How the petit train fits a city morning, then a Timlalin Dunes afternoon north of Agadir.",
    category: "planning",
    excerpt:
      "Le Petit Train Agadir — easy beachfront loop, then north to the Timlalin Dunes.",
    intro:
      "Le Petit Train Agadir (Le Petit Train d’Agadir) is a road-based sightseeing train that loops past the beach promenade, resorts and central tourist streets. It is a light, family-friendly way to see the city before or after a coastal outing to the Timlalin Dunes near Tamri.",
    sections: [
      {
        heading: "What Le Petit Train is",
        paragraphs: [
          "It is not a railway to the dunes. The train runs a short circuit in Agadir — commonly linked to Boulevard du 20 Août near the beach area — so visitors can hop between seafront stops without navigating the whole city on foot. Schedules and fares are sold on site and can change, so confirm when you board.",
        ],
      },
      {
        heading: "Who it suits",
        list: [
          "Families with young children",
          "First-day orientation after landing in Agadir",
          "Anyone wanting a low-effort look at the beachfront",
        ],
        image: media.coastSeaArch,
      },
      {
        heading: "Pairing with Timlalin the same day",
        paragraphs: [
          "A morning petit-train loop plus an afternoon [Timlalin dunes tour](/travel-guide/timlalin-dunes-tour-from-agadir) works if you keep the dune programme simple — for example [sandboarding](/activities/sandboarding-timlalin) or a [camel ride](/activities/camel-ride). Leave enough buffer for the drive north (about an hour from Agadir).",
        ],
      },
      {
        heading: "Other Agadir add-ons",
        paragraphs: [
          "Many guests also visit [Crocoparc](/destinations/crocoparc) or [Paradise Valley](/destinations/paradise-valley) on separate days. For a wider list, see [things to do near Agadir](/travel-guide/things-to-do-near-agadir).",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Le Petit Train go to Timlalin Dunes?",
        answer:
          "No. Le Petit Train is an Agadir city sightseeing loop. Timlalin is about an hour north near Tamri and needs a separate transfer or tour.",
      },
      {
        question: "Is Le Petit Train good for kids?",
        answer:
          "Yes — open cars and a short beachfront loop make it a popular family orientation ride before a dunes day.",
      },
    ],
    heroImage: media.sunsetTea,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["sandboarding-timlalin", "camel-ride", "sunset-tea"],
    relatedGuideSlugs: [
      "things-to-do-near-agadir",
      "timlalin-dunes-tour-from-agadir",
      "timlalin-dunes-with-kids",
    ],
    published: true,
  },
  {
    slug: "timlalin-dunes-activities",
    title: "Timlalin Dunes Activities: Full List near Agadir",
    metaTitle: "Timlalin Dunes Activities List",
    metaDescription:
      "Timlalin dunes activities near Agadir: sandboarding, quad, buggy, camel, canyon, sunset tea and dinner. Compare options and pick the right mix for your day.",
    category: "activities",
    excerpt:
      "Timlalin dunes activities in one menu — match energy levels to the right experience.",
    intro:
      "Timlalin dunes activities range from high-adrenaline rides to quiet tea on the crest. Everything happens on the coastal dunes near Tamri, with Atlantic views. Use this page as the activities menu; each item links to its booking page with inclusions and, where published, starting prices.",
    sections: [
      {
        heading: "Active options",
        list: [
          "[Sandboarding](/activities/sandboarding-timlalin) — from €10, board provided",
          "[Quad biking](/activities/quad-biking-timlalin) — from €25, about one hour guided",
          "[Buggy adventure](/activities/buggy-adventure) — side-by-side ride, price on enquiry",
        ],
        image: media.sandboardingYoungRider,
      },
      {
        heading: "Slower and scenic",
        list: [
          "[Camel ride](/activities/camel-ride) — from €20",
          "[Sunset tea](/activities/sunset-tea) — mint tea on the dunes",
          "[Moroccan dinner](/activities/moroccan-dinner) — evening meal in camp style",
          "[Canyon tour](/activities/canyon-tour) — from €10, sandstone walk",
        ],
      },
      {
        heading: "How to choose",
        paragraphs: [
          "If you are unsure, start with [choosing a desert activity](/travel-guide/choosing-a-desert-activity) or [quad or buggy](/travel-guide/quad-or-buggy-timlalin). Families may prefer our [kids guide](/travel-guide/timlalin-dunes-with-kids).",
        ],
      },
    ],
    faqs: [
      {
        question: "What are the best Timlalin dunes activities for beginners?",
        answer:
          "Sandboarding, camel rides and sunset tea are beginner-friendly. Quad and buggy include a safety briefing for first-timers.",
      },
      {
        question: "Can I do several Timlalin activities in one day?",
        answer:
          "Yes. Combos such as quad plus sandboarding are common. See Timlalin trip packages for ideas.",
      },
    ],
    heroImage: media.buggy,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: [
      "sandboarding-timlalin",
      "quad-biking-timlalin",
      "buggy-adventure",
      "camel-ride",
      "canyon-tour",
    ],
    relatedGuideSlugs: [
      "choosing-a-desert-activity",
      "timlalin-trip-packages",
      "quad-or-buggy-timlalin",
    ],
    published: true,
  },
  {
    slug: "hiking-the-timlalin-dunes",
    title: "Timlalin Dunes Hike: Walks, Views and What to Expect",
    metaTitle: "Timlalin Dunes Hike Guide",
    metaDescription:
      "Timlalin dunes hike near Agadir: soft-sand climbs, ocean viewpoints and how a guided canyon walk differs from open-dune walks. What to wear and bring.",
    category: "activities",
    excerpt:
      "Timlalin dunes hike tips — soft sand, steep faces and Atlantic crest views.",
    intro:
      "A Timlalin dunes hike usually means walking the coastal sand hills near Tamri rather than a marked mountain path. Soft sand makes short distances feel harder; the reward is crest views over the Atlantic. TimlalinTrip also offers a separate [canyon tour](/activities/canyon-tour) on firmer rocky ground nearby.",
    sections: [
      {
        heading: "Open-dune walking",
        paragraphs: [
          "Climbing a dune face for [sandboarding](/activities/sandboarding-timlalin) or photos is a short, steep effort. There is little shade, so mornings and late afternoons are kinder. Closed shoes or sturdy sandals help; barefoot sand gets hot at midday.",
        ],
        image: media.sandboardingWalkUp,
      },
      {
        heading: "Canyon walk versus dune hike",
        paragraphs: [
          "The [Timlalin canyon](/travel-guide/exploring-the-timlalin-canyon) is a guided 35–50 minute walk between sandstone walls — uneven but not technical. It is a different experience from cresting open dunes and pairs well with a ride afterwards.",
        ],
      },
      {
        heading: "What to bring",
        list: [
          "Water and sun protection",
          "Shoes with grip for sand and rock",
          "A light layer for wind on the crest",
          "Phone or camera for the ocean viewpoints",
        ],
      },
    ],
    faqs: [
      {
        question: "Is hiking the Timlalin Dunes difficult?",
        answer:
          "Soft sand makes climbs tiring even over short distances. Guides pace groups, and you can rest on the crest.",
      },
      {
        question: "Are there marked hiking trails at Timlalin?",
        answer:
          "The dunes are an open coastal landscape rather than a signed trail network. Guided activities keep you on suitable routes.",
      },
    ],
    heroImage: media.sandboardingBoard,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["sandboarding-timlalin", "canyon-tour", "camel-ride"],
    relatedGuideSlugs: [
      "exploring-the-timlalin-canyon",
      "what-to-pack-timlalin-dunes",
      "staying-safe-on-the-dunes",
    ],
    published: true,
  },
  {
    slug: "timlalin-from-imsouane",
    title: "Timlalin Imsouane: Closest Surf Base to the Dunes",
    metaTitle: "Timlalin Imsouane Day Trip",
    metaDescription:
      "Timlalin Imsouane day trip: about 20 km south on the N1. Fit the dunes after surfing, arrange pickup and choose short activities for a rest day.",
    category: "planning",
    excerpt:
      "Timlalin Imsouane — the shortest hop from surf town to coastal dunes.",
    intro:
      "Timlalin Imsouane is an easy pairing: Imsouane is the nearest popular surf village to the dunes. The drive south on the N1 towards Tamri is short enough to fit sandboarding or a camel ride around a morning in the water.",
    sections: [
      {
        heading: "Distance and drive",
        paragraphs: [
          "Plan roughly 20 km south from Imsouane to the Timlalin area — often around 20–30 minutes depending on traffic. Taghazout guests have a longer hop north; details for both towns are in [Timlalin from Taghazout and Imsouane](/travel-guide/timlalin-dunes-from-taghazout-and-imsouane).",
        ],
      },
      {
        heading: "Best activities after surfing",
        list: [
          "Camel ride — easy on tired shoulders",
          "Quad or buggy — fun without paddling muscles",
          "Sunset tea — perfect after a late surf",
        ],
        image: media.camelTowardsDunes,
      },
      {
        heading: "Pickup from surf camps",
        paragraphs: [
          "Mention your camp or guesthouse when you [enquire](/book-now). Pickup from Imsouane can be arranged so you do not need to organise a separate taxi.",
        ],
      },
    ],
    faqs: [
      {
        question: "How far is Timlalin from Imsouane?",
        answer:
          "About 20 km south on the N1 — typically a 20 to 30 minute drive.",
      },
      {
        question: "Can I visit Timlalin and surf the same day from Imsouane?",
        answer:
          "Yes. Many surfers do a morning session then a short afternoon activity on the dunes.",
      },
    ],
    heroImage: media.camelRider,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["camel-ride", "quad-biking-timlalin", "sunset-tea"],
    relatedGuideSlugs: [
      "timlalin-dunes-from-taghazout-and-imsouane",
      "timlalin-dunes-tour-from-agadir",
      "watching-the-sunset-at-timlalin-dunes",
    ],
    published: true,
  },
  {
    slug: "quad-and-sandboarding-timlalin",
    title: "Timlalin Dunes Quad Sandboarding: Classic Combo",
    metaTitle: "Timlalin Dunes Quad Sandboarding",
    metaDescription:
      "Timlalin dunes quad sandboarding combo near Agadir: how it works, starting prices from €25 and €10, best order of activities and how to book together.",
    category: "activities",
    excerpt:
      "Timlalin dunes quad sandboarding — ride the tracks, then slide the slopes in one outing.",
    intro:
      "Timlalin dunes quad sandboarding is a classic combo: quads cover distance across the coastal dunes; sandboarding uses the steep faces you have just explored. Book them as one outing so timing stays clean.",
    sections: [
      {
        heading: "Suggested order",
        paragraphs: [
          "Most groups ride first. After the [quad](/activities/quad-biking-timlalin) briefing and about an hour on the tracks, you switch to [sandboarding](/activities/sandboarding-timlalin) while legs are warm. Reverse the order if you prefer to board in cooler morning sand.",
        ],
        image: media.sandboarding,
      },
      {
        heading: "Starting prices",
        list: [
          "Quad biking from €25 per person",
          "Sandboarding from €10 per person (board included)",
          "Shared package total confirmed when you enquire",
          "Hotel pickup added if required",
        ],
      },
      {
        heading: "Who the combo suits",
        paragraphs: [
          "Active travellers, couples and teens usually love it. Younger children may prefer camel or watching from the crest — see our [family guide](/travel-guide/timlalin-dunes-with-kids).",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does quad and sandboarding take at Timlalin?",
        answer:
          "Plan a few hours including briefing, the quad ride, sandboarding runs and short breaks. Add transfer time from Agadir or Taghazout.",
      },
      {
        question: "Do I need experience for the combo?",
        answer:
          "No. Both activities include guidance for beginners. Mention any concerns in your enquiry.",
      },
    ],
    heroImage: media.quadBiking,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "buggy-adventure"],
    relatedGuideSlugs: [
      "timlalin-trip-packages",
      "quad-biking-near-agadir",
      "sandboarding-for-beginners",
    ],
    published: true,
  },
  {
    slug: "how-to-book-a-timlalin-trip",
    title: "How to Book a Timlalin Trip with TimlalinTrip",
    metaTitle: "How to Book a Timlalin Trip",
    metaDescription:
      "How to book a Timlalin trip: choose activities, send an enquiry with dates and hotel, receive confirmation, then pay on arrival. Simple steps from Agadir.",
    category: "planning",
    excerpt:
      "Four clear steps from first click to paying on the sand — no deposit required to reserve.",
    intro:
      "Booking a Timlalin trip is designed to stay simple: you tell us what you want, we confirm the details, and you pay when you meet your guide. This matches how travellers search for Timlalin dunes tickets and packages without forcing prepaid online checkout.",
    sections: [
      {
        heading: "1. Pick your activities",
        paragraphs: [
          "Browse [activities](/activities) or start from [Timlalin dunes activities](/travel-guide/timlalin-dunes-activities). Note any combo ideas from [packages](/travel-guide/timlalin-trip-packages).",
        ],
      },
      {
        heading: "2. Send an enquiry",
        paragraphs: [
          "Use [book now](/book-now) with dates, approximate time, hotel or surf camp, ages in the group and WhatsApp-friendly contact details if you use them.",
        ],
        image: media.dinnerLanterns,
      },
      {
        heading: "3. Confirm and arrive",
        paragraphs: [
          "We reply with availability, meeting point, inclusions and total price. On the day, meet your guide and pay on arrival. More on payment in [tickets and booking](/travel-guide/timlalin-dunes-tickets-booking).",
        ],
      },
    ],
    faqs: [
      {
        question: "How far ahead should I book Timlalin?",
        answer:
          "A few days ahead is usually enough; sunset and weekend slots fill faster in peak season. Same-day requests are sometimes possible — ask.",
      },
      {
        question: "Can I change my booking?",
        answer:
          "Message us as soon as plans change. We adjust time or activities when the schedule allows.",
      },
    ],
    heroImage: media.moroccanDinner,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "sunset-tea"],
    relatedGuideSlugs: [
      "timlalin-dunes-tickets-booking",
      "timlalin-trip-prices",
      "timlalin-dunes-tour-from-agadir",
    ],
    published: true,
  },
  {
    slug: "half-day-vs-full-day-timlalin",
    title: "Half Day or Full Day at Timlalin? How to Choose",
    metaTitle: "Half Day or Full Day at Timlalin",
    metaDescription:
      "Half day vs full day at the Timlalin Dunes: what fits in each, sample timings from Agadir and which packages suit families, couples and surfers.",
    category: "planning",
    excerpt:
      "Not sure how long to spend on the dunes? Match half-day and full-day shapes to your energy.",
    intro:
      "Choosing between a half day and a full day at Timlalin depends on transfers, heat and how many activities you want. From Agadir, driving already uses about two hours round trip — so activity time is what remains.",
    sections: [
      {
        heading: "What fits in a half day",
        list: [
          "One main activity (quad, buggy or sandboarding)",
          "Optional short tea stop",
          "Return to Agadir or Taghazout by mid-afternoon",
        ],
      },
      {
        heading: "What fits in a full day",
        list: [
          "Two activities (for example quad + sandboarding)",
          "Canyon walk or camel ride",
          "Sunset tea before the drive back",
        ],
        image: media.sunsetCelebration,
      },
      {
        heading: "Sample timing",
        paragraphs: [
          "More detailed hour-by-hour ideas live in our [day itinerary](/travel-guide/timlalin-dunes-day-itinerary). Package menus are in [Timlalin trip packages](/travel-guide/timlalin-trip-packages).",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a half day at Timlalin enough?",
        answer:
          "Yes for one focused activity plus photos. Choose a full day if you want combos and sunset.",
      },
      {
        question: "What if I am staying in Imsouane?",
        answer:
          "Shorter transfers mean even a half day feels generous. See Timlalin from Imsouane.",
      },
    ],
    heroImage: media.dinnerCampfire,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "sunset-tea", "canyon-tour"],
    relatedGuideSlugs: [
      "timlalin-dunes-day-itinerary",
      "timlalin-trip-packages",
      "best-time-to-visit-timlalin-dunes",
    ],
    published: true,
  },
  {
    slug: "timlalin-desert-experience",
    title: "Timlalin Desert: Coastal Dunes Experience near Agadir",
    metaTitle: "Timlalin Desert near Agadir",
    metaDescription:
      "Timlalin desert near Agadir: Atlantic coastal dunes, guided rides and tea — how it feels, what to book and how the Timlalin desert differs from Sahara nights.",
    category: "experiences",
    excerpt:
      "Timlalin desert day trips — coastal dunes with a desert mood, ocean always nearby.",
    intro:
      "Timlalin desert searches usually mean the coastal dunes near Tamri, not the inland Sahara. Wind-shaped sand, wide horizons and camel silhouettes create a desert mood within an hour of Agadir — with the ocean always nearby.",
    sections: [
      {
        heading: "The feeling on the ground",
        paragraphs: [
          "Expect soft sand, strong light and sea breeze. From the crest you see both dune ridges and the Atlantic. That mix is the Timlalin signature — explained further in [what is Timlalin Morocco](/travel-guide/what-is-timlalin-morocco).",
        ],
        image: media.camelGroup,
      },
      {
        heading: "Experiences that match the “desert” mood",
        list: [
          "Camel ride across the slopes",
          "Sunset tea as the light turns gold",
          "Moroccan dinner under lanterns",
          "Quiet photos at blue hour",
        ],
      },
      {
        heading: "If you wanted the Sahara",
        paragraphs: [
          "Overnight Erg camps need long inland travel. Read [Timlalin vs Sahara](/travel-guide/timlalin-dunes-vs-sahara-desert) before you decide.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Timlalin a real desert?",
        answer:
          "It is a coastal dune field with a desert atmosphere, not the Sahara. You can still enjoy sand, camels and sunset tea as a day trip from Agadir.",
      },
      {
        question: "What is the best Timlalin desert activity at sunset?",
        answer:
          "Camel rides and sunset tea are the classics. Book early in peak season.",
      },
    ],
    heroImage: media.camelRide,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["camel-ride", "sunset-tea", "moroccan-dinner"],
    relatedGuideSlugs: [
      "timlalin-dunes-vs-sahara-desert",
      "what-is-timlalin-morocco",
      "watching-the-sunset-at-timlalin-dunes",
    ],
    published: true,
  },
  {
    slug: "timlalin-dunes-photo-spots",
    title: "Timlalin Dunes Photos: Best Spots near Agadir",
    metaTitle: "Timlalin Dunes Photos Guide",
    metaDescription:
      "Timlalin dunes photos: crest ocean views, canyon textures and sunset silhouettes. Where to shoot near Tamri and how to protect your gear from sand.",
    category: "experiences",
    excerpt:
      "Timlalin dunes photos — crest ocean views, canyon walls and sunset silhouettes.",
    intro:
      "Timlalin dunes photos are easy to love: gold sand against blue ocean, plus a nearby sandstone canyon. You do not need pro gear — a phone and clean lens go far. For technique detail, pair this with our [photography tips](/travel-guide/photography-tips-timlalin-dunes).",
    sections: [
      {
        heading: "Must-shoot locations",
        list: [
          "Dune crest looking west over the Atlantic",
          "Ripple patterns in low side light",
          "Camel or quad silhouettes at sunset",
          "Layered walls inside the Timlalin canyon",
        ],
        image: media.canyonFromAbove,
      },
      {
        heading: "Best light",
        paragraphs: [
          "Golden hour before sunset is the favourite. Midday works for canyon colour but can flatten open dunes. Morning offers cleaner air after calm nights.",
        ],
      },
      {
        heading: "See real guest photos",
        paragraphs: [
          "Browse the [gallery](/gallery) for TimlalinTrip images from the same dunes you will visit.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I fly a drone at Timlalin?",
        answer:
          "Rules and wildlife sensitivity matter on this coast. Ask before flying and never disturb birds — especially near Tamri’s protected species habitat.",
      },
      {
        question: "Where can I see Timlalin dunes photos before I go?",
        answer:
          "Our gallery collects real activity photos. Photography tips cover how to shoot once you arrive.",
      },
    ],
    heroImage: media.canyonTour,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["canyon-tour", "sunset-tea", "camel-ride"],
    relatedGuideSlugs: [
      "photography-tips-timlalin-dunes",
      "exploring-the-timlalin-canyon",
      "watching-the-sunset-at-timlalin-dunes",
    ],
    published: true,
  },
  {
    slug: "visiting-tamri-near-timlalin",
    title: "Timlalin Tamri: Village, Coast and Dunes Guide",
    metaTitle: "Timlalin Tamri Dunes Guide",
    metaDescription:
      "Timlalin Tamri guide: banana country, Atlantic views and wildlife context. How Tamri connects to Timlalin Dunes activities from Agadir and Taghazout.",
    category: "planning",
    excerpt:
      "Timlalin Tamri — the village landmark beside the dunes, explained before your day.",
    intro:
      "Timlalin Tamri ties the dunes to the nearest named settlement on the N1. Tamri is a coastal village known for banana agriculture and wild Atlantic scenery. The Timlalin dune field lies just beside this stretch of road, so many tours describe the meeting area in relation to Tamri.",
    sections: [
      {
        heading: "Why Tamri matters for your trip",
        paragraphs: [
          "Guides use Tamri as a reference point when giving directions from Agadir or Imsouane. You do not need to tour the village itself to enjoy [Timlalin activities](/travel-guide/timlalin-dunes-activities), but knowing the name helps with maps and taxi instructions.",
        ],
      },
      {
        heading: "Nature along the Tamri coast",
        paragraphs: [
          "The wider coast is important habitat for the endangered northern bald ibis. Read [Tamri and the northern bald ibis](/travel-guide/tamri-and-the-northern-bald-ibis) before you explore with binoculars or a long lens.",
        ],
        image: media.coastSeaArch,
      },
      {
        heading: "Practical stops",
        paragraphs: [
          "Fuel, cash and bigger shops are easier to handle in Agadir or Taghazout before you continue north. Bring water for the dunes regardless.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Timlalin the same as Tamri?",
        answer:
          "Tamri is the nearby village; Timlalin refers to the coastal dune landscape used for activities just beside this stretch of coast.",
      },
      {
        question: "Do Timlalin tours stop in Tamri village?",
        answer:
          "Most focus on the dunes and canyon. Mention if you want a short village or viewpoint stop when you enquire.",
      },
    ],
    heroImage: media.quadGroupLineup,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["sandboarding-timlalin", "quad-biking-timlalin", "canyon-tour"],
    relatedGuideSlugs: [
      "tamri-and-the-northern-bald-ibis",
      "where-are-the-timlalin-dunes",
      "how-to-get-to-timlalin-dunes-from-agadir",
    ],
    published: true,
  },
  {
    slug: "paradise-valley-and-timlalin-day",
    title: "Paradise Valley and Timlalin in One Trip: Sensible Planning",
    metaTitle: "Paradise Valley & Timlalin Day",
    metaDescription:
      "Paradise Valley and Timlalin Dunes in one Agadir trip: same-day vs two-day plans, drive times and how to reserve both without rushing the pools or the sand.",
    category: "planning",
    excerpt:
      "Two of Agadir’s favourite outings — how to combine them without exhausting the group.",
    intro:
      "Paradise Valley (Atlas foothills inland from Aourir) and the Timlalin Dunes (coastal sand near Tamri) sit in different directions from Agadir. Both are excellent; doing them well usually means two half days rather than one overloaded marathon. This guide focuses on practical TimlalinTrip scheduling between the valley pools and the coastal dunes.",
    sections: [
      {
        heading: "Why two days is kinder",
        paragraphs: [
          "Paradise Valley involves inland roads, a walk to the pools and swim time. Timlalin needs the N1 north and dune activities. Stacking both with transfers can mean 10+ busy hours. Split them if you can.",
        ],
      },
      {
        heading: "If you only have one free day",
        list: [
          "Choose based on mood: swim and hike (valley) vs sand and rides (Timlalin)",
          "Start early and keep each programme short",
          "Skip add-ons like long shopping stops",
        ],
        image: media.paradiseValley,
      },
      {
        heading: "How to reserve both",
        paragraphs: [
          "Book [Paradise Valley](/destinations/paradise-valley) and your [Timlalin activities](/activities) as separate enquiries or mention both dates in one message. Pay on arrival for each day as confirmed.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I do Paradise Valley and Timlalin the same day?",
        answer:
          "It is possible with an early start and limited activities, but most guests enjoy each place more on separate days.",
      },
      {
        question: "Which should I do first?",
        answer:
          "Either works. Many visitors do Timlalin for sunset one day and Paradise Valley pools on another morning.",
      },
    ],
    heroImage: media.paradiseValleyPools,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["sandboarding-timlalin", "quad-biking-timlalin", "camel-ride"],
    relatedGuideSlugs: [
      "things-to-do-near-agadir",
      "timlalin-dunes-tour-from-agadir",
      "half-day-vs-full-day-timlalin",
    ],
    published: true,
  },
  {
    slug: "where-are-the-timlalin-dunes",
    title: "Timlalin Dunes: Where They Are near Agadir",
    metaTitle: "Where Are the Timlalin Dunes?",
    metaDescription:
      "Where are the Timlalin Dunes? Morocco’s Atlantic coast near Tamri, about 60 km north of Agadir between Taghazout and Imsouane. Drive times and meeting tips.",
    category: "planning",
    excerpt:
      "Timlalin Dunes location — distances from Agadir, Taghazout and Imsouane in plain language.",
    intro:
      "The Timlalin Dunes sit on the Atlantic side of Morocco’s N1 road near Tamri, roughly 60 km north of Agadir. The sand rises between the coastal highway and the ocean — a landmark for travellers heading toward Essaouira or down from Imsouane.",
    sections: [
      {
        heading: "Distances at a glance",
        list: [
          "From Agadir: about 60 km / 50–60 minutes",
          "From Taghazout: about 35 km / 30–40 minutes",
          "From Imsouane: about 20 km / 20–30 minutes",
        ],
        image: media.quadOceanView,
      },
      {
        heading: "How to recognise the place",
        paragraphs: [
          "Look for open dune hills on the seaward side of the N1 as you approach the Tamri stretch. Your TimlalinTrip confirmation gives the exact meeting point for your activity.",
        ],
      },
      {
        heading: "Next reads",
        paragraphs: [
          "Directions from the city: [how to get there from Agadir](/travel-guide/how-to-get-to-timlalin-dunes-from-agadir). Context: [what is Timlalin Morocco](/travel-guide/what-is-timlalin-morocco).",
        ],
      },
    ],
    faqs: [
      {
        question: "Are the Timlalin Dunes in Agadir?",
        answer:
          "They are a day trip from Agadir — about an hour north near Tamri — not inside the city beach zone.",
      },
      {
        question: "Are Timlalin and Timlaline the same place?",
        answer:
          "Yes. Spelling varies; both refer to the same coastal dune area.",
      },
    ],
    heroImage: media.quadCoastRide,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "camel-ride"],
    relatedGuideSlugs: [
      "what-is-timlalin-morocco",
      "how-to-get-to-timlalin-dunes-from-agadir",
      "visiting-tamri-near-timlalin",
    ],
    published: true,
  },
  {
    slug: "timlalin-quad-biking-tickets",
    title: "Timlalin Dunes Quad Tickets: Price and Booking",
    metaTitle: "Timlalin Dunes Quad Tickets",
    metaDescription:
      "Timlalin dunes quad tickets from €25 per person for a guided ride near Agadir. How to reserve your Timlalin dunes quad slot and pay on arrival.",
    category: "activities",
    excerpt:
      "Timlalin dunes quad tickets — price baseline, inclusions and booking steps.",
    intro:
      "Timlalin dunes quad tickets are reserved activity slots, not printable QR codes at a gate. TimlalinTrip’s guided [quad biking](/activities/quad-biking-timlalin) starts from €25 per person for about an hour on the coastal dunes, with helmet and briefing included.",
    sections: [
      {
        heading: "What the from-€25 price covers",
        list: [
          "Guided quad ride of about one hour",
          "Helmet and safety briefing",
          "Local guide leading the group",
        ],
        paragraphs: [
          "Hotel pickup is an optional extra. Exact totals appear in your enquiry reply — see also [Timlalin trip prices](/travel-guide/timlalin-trip-prices).",
        ],
      },
      {
        heading: "How to reserve your quad slot",
        paragraphs: [
          "Follow [how to book a Timlalin trip](/travel-guide/how-to-book-a-timlalin-trip): send date, time preference and hotel via [book now](/book-now). Pair with sandboarding using [quad and sandboarding](/travel-guide/quad-and-sandboarding-timlalin).",
        ],
        image: media.quadAction,
      },
      {
        heading: "First-time riders",
        paragraphs: [
          "No licence is needed for this guided off-road format. Read [quad biking near Agadir](/travel-guide/quad-biking-near-agadir) for clothing and safety expectations.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much are Timlalin quad tickets?",
        answer:
          "Guided quad biking with TimlalinTrip starts from €25 per person. Confirm extras such as pickup when you enquire.",
      },
      {
        question: "Do children need separate quad tickets?",
        answer:
          "Age and passenger rules depend on the quad and conditions. Tell us ages in your enquiry so we can advise.",
      },
    ],
    heroImage: media.quadTwoRiders,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "buggy-adventure"],
    relatedGuideSlugs: [
      "quad-biking-near-agadir",
      "timlalin-dunes-tickets-booking",
      "quad-and-sandboarding-timlalin",
    ],
    published: true,
  },
  {
    slug: "sandboarding-at-timlalin-dunes",
    title: "Timlalin Dunes Sandboarding: Session Guide from Agadir",
    metaTitle: "Timlalin Dunes Sandboarding",
    metaDescription:
      "Timlalin dunes sandboarding near Agadir from €10: board included, beginner tips, best time of day and how to combine with quad or camel on the same trip.",
    category: "activities",
    excerpt:
      "Timlalin dunes sandboarding — price, session flow and how to get the best runs.",
    intro:
      "Timlalin dunes sandboarding is one of the easiest ways to feel the coastal dunes: a board is provided, the sand is forgiving, and the ocean view from the crest is the backdrop. Sessions start from €10 per person with TimlalinTrip.",
    sections: [
      {
        heading: "What you get",
        list: [
          "Board included in the from-€10 price",
          "Guidance for sitting or standing starts",
          "Runs on dune faces overlooking the Atlantic",
        ],
        paragraphs: [
          "Full inclusions sit on the [sandboarding activity page](/activities/sandboarding-timlalin). Beginners should also read [sandboarding for beginners](/travel-guide/sandboarding-for-beginners).",
        ],
        image: media.sandboardingYoungRider,
      },
      {
        heading: "Best time for soft sand",
        paragraphs: [
          "Morning and late afternoon are cooler. Midday sand can be hot on bare feet — bring closed shoes for the climb. Seasonal advice: [best time to visit Timlalin](/travel-guide/best-time-to-visit-timlalin-dunes).",
        ],
      },
      {
        heading: "Add a second activity",
        paragraphs: [
          "Combine with [quad](/travel-guide/quad-and-sandboarding-timlalin) or finish with [camel and sunset tea](/activities/sunset-tea) for a fuller Timlalin day.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much is sandboarding at Timlalin Dunes?",
        answer:
          "From €10 per person with TimlalinTrip, board included. Pay on arrival after you confirm your slot.",
      },
      {
        question: "Is Timlalin sandboarding suitable for beginners?",
        answer:
          "Yes. Most visitors are first-timers. Sitting runs are available before you try standing.",
      },
    ],
    heroImage: media.sandboardingOceanView,
    publishedAt: "2026-11-14",
    relatedActivitySlugs: ["sandboarding-timlalin", "quad-biking-timlalin", "camel-ride"],
    relatedGuideSlugs: [
      "sandboarding-for-beginners",
      "quad-and-sandboarding-timlalin",
      "hiking-the-timlalin-dunes",
    ],
    published: true,
  },
];
