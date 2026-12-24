import type { Guide } from "../guides";
import { media } from "../media";

/**
 * Keyword-focused guides for Timlalin search demand
 * (prices, tickets, Marrakech, Imsouane, petit train, etc.). Packages have their
 * own pages: see src/content/packages.ts.
 */
export const seoClusterGuides: Guide[] = [
  {
    slug: "timlalin-trip-prices",
    title: "Timlalin Trip Price: Activities and Packages from Agadir",
    metaTitle: "Timlalin Trip Price from Agadir",
    metaDescription:
      "Timlalin trip price from Agadir: sandboarding and canyon from €10, camel from €20, quad from €25, packages from €30. What is included and what costs extra.",
    category: "planning",
    excerpt:
      "The full Timlalin price list: single activities, packages and what is confirmed when you enquire.",
    intro:
      "Looking up Timlalin trip price? Here are TimlalinTrip starting prices for dune activities near Tamri, north of Agadir. Extras such as hotel pickup are confirmed when you enquire. You pay on arrival — no deposit is required to reserve.",
    sections: [
      {
        heading: "Published starting prices",
        paragraphs: [
          "These are TimlalinTrip starting prices for the dunes near Tamri, about an hour north of Agadir. They are per person for one activity. If you want two or more, look at the package prices below first.",
        ],
        list: [
          "[Sandboarding](/activities/sandboarding-timlalin): from €10 per person (board included)",
          "[Quad biking](/activities/quad-biking-timlalin): from €25 per person (about one hour guided ride)",
          "[Camel ride](/activities/camel-ride): from €20 per person",
          "[Canyon tour](/activities/canyon-tour): from €10 per person",
        ],
      },
      {
        heading: "Package prices",
        paragraphs: [
          "Booked together, activities cost less than one by one. Quad and sandboarding start from €35 separately, for example, and €30 as a package. [Compare all Timlalin packages](/packages) to see what each one includes.",
        ],
        list: [
          "[Quad and sandboarding](/packages/quad-and-sandboarding): from €30 per person",
          "[Camel ride, sandboarding and sunset tea](/packages/camel-sandboarding-sunset-tea): from €30 per person",
          "[Quad, camel, sandboarding and canyon](/packages/quad-camel-sandboarding-canyon): from €45 per person",
          "[Full adventure with sunset tea](/packages/full-timlalin-adventure): from €50 per person",
          "[Full day with dinner in the dunes](/packages/full-day-with-dinner): from €70 per person",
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
          "Swapping or adding an activity in a package",
          "Group size and preferred departure time",
          "Seasonal demand on popular sunset slots",
        ],
        image: media.quadAction,
      },
      {
        heading: "How to get an exact quote",
        paragraphs: [
          "Send an [enquiry](/book-now) with your dates, hotel, group size and the activities you want. We reply with availability and a clear total.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the Timlalin trip price from Agadir?",
        answer:
          "It depends on the activity. Sandboarding starts from €10, quad biking from €25, camel rides from €20 and the canyon tour from €10. Packages start from €30 per person. Hotel pickup is extra and confirmed when you enquire.",
      },
      {
        question: "Do I pay the Timlalin trip price online in advance?",
        answer:
          "No. Reserve by enquiry and pay on arrival. We confirm the Timlalin trip price before your day so there are no surprises.",
      },
    ],
    heroImage: media.sandboarding,
    publishedAt: "2026-11-14",
    updatedAt: "2026-12-24",
    relatedActivitySlugs: ["sandboarding-timlalin", "quad-biking-timlalin", "camel-ride", "canyon-tour"],
    relatedGuideSlugs: ["timlalin-dunes-day-itinerary", "timlalin-dunes-tickets-booking", "how-to-book-a-timlalin-trip"],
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
          "First-timers often pick [quad biking](/activities/quad-biking-timlalin) or [sandboarding](/activities/sandboarding-timlalin). Families lean toward [camel rides](/activities/camel-ride) and [sunset tea](/activities/sunset-tea). Browse the full list of [Timlalin activities](/activities), or save by choosing one of the [Timlalin packages](/packages).",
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
    updatedAt: "2026-12-24",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "sunset-tea"],
    relatedGuideSlugs: ["how-to-get-to-timlalin-dunes-from-agadir", "timlalin-dunes-day-itinerary", "timlalin-trip-prices"],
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
    relatedGuideSlugs: ["how-to-get-to-timlalin-dunes-from-agadir", "timlalin-dunes-tour-from-agadir", "what-is-timlalin-morocco"],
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
          "Timlalin sits beside the N1 between Taghazout and Imsouane, roughly 60 km north of Agadir, with sand hills that look out over the ocean. Directions: [how to get there from Agadir](/travel-guide/how-to-get-to-timlalin-dunes-from-agadir).",
        ],
        list: [
          "From Agadir: about 60 km / 50–60 minutes",
          "From Taghazout: about 35 km / 30–40 minutes",
          "From Imsouane: about 20 km / 20–30 minutes",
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
    relatedGuideSlugs: ["how-to-get-to-timlalin-dunes-from-agadir", "timlalin-dunes-vs-sahara-desert", "tamri-and-the-northern-bald-ibis"],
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
          "Searches for Timlalin dunes quad tickets or quad sandboarding tickets still follow the same process — enquire for a shared slot rather than buying a barcode online. See [quad biking at Timlalin](/activities/quad-biking-timlalin) and the [quad and sandboarding package](/packages/quad-and-sandboarding).",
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
    updatedAt: "2026-12-24",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "camel-ride"],
    relatedGuideSlugs: ["how-to-book-a-timlalin-trip", "timlalin-trip-prices", "quad-or-buggy-timlalin"],
    published: true,
  },
  {
    slug: "le-petit-train-agadir",
    title: "Le Petit Train Agadir: Route, Stops, Timetable and Price",
    metaTitle: "Petit Train Agadir: Route, Timetable & Price",
    metaDescription:
      "Le Petit Train Agadir, the tourist train on Boulevard du 20 Août: where it stops, how long the loop takes, reported hours and prices, and what to check first.",
    category: "planning",
    excerpt:
      "Where to catch the Agadir tourist train, how long the loop takes and what visitors report about hours and prices.",
    intro:
      "Le Petit Train Agadir (Le Petit Train d’Agadir) is a road-based sightseeing train that loops past the beach promenade, resorts and central tourist streets. It is a light, family-friendly way to see the city before or after a coastal outing to the Timlalin Dunes near Tamri.",
    sections: [
      {
        heading: "What Le Petit Train is",
        paragraphs: [
          "It is a small road train, not a railway. It runs a circuit through the tourist part of Agadir: the seafront, the hotel streets and part of the town centre. It does not go to the Timlalin Dunes.",
        ],
      },
      {
        heading: "Where it leaves from and the route",
        paragraphs: [
          "Map listings place the stop on Boulevard du 20 Août, opposite the beach and close to the Vallée des Oiseaux (Valley of the Birds). From there the train makes a loop and comes back to the same area. Published descriptions give the loop as about 40 minutes, within a range of 30 to 50 depending on traffic.",
          "We have not found an official route map or PDF of the stops. If you want to get off somewhere in particular, ask the driver before you board.",
        ],
      },
      {
        heading: "Timetable and ticket price",
        paragraphs: [
          "We do not run the train, and there is no official timetable online that we can point you to. Listings and visitor reports disagree, so use these as a rough guide and check at the stop:",
        ],
        list: [
          "Days: listed as running every day",
          "Hours: one listing says 9:15 am to 11 pm, another 10 am to midnight",
          "Frequency: reports range from every 20 minutes to about once an hour",
          "Price: a 2019 visitor paid 18 MAD; a more recent guide says about 50 MAD per adult, with a reduced fare for children",
          "Payment: cash to the attendant when you board",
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
        question: "Where does the Agadir tourist train start?",
        answer:
          "The stop is on Boulevard du 20 Août, opposite the beach near the Vallée des Oiseaux. The train makes a loop and returns to the same area.",
      },
      {
        question: "How long is the Petit Train ride in Agadir?",
        answer: "About 40 minutes for the full loop. Published descriptions range from 30 to 50 minutes depending on traffic.",
      },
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
    updatedAt: "2026-12-24",
    relatedActivitySlugs: ["sandboarding-timlalin", "camel-ride", "sunset-tea"],
    relatedGuideSlugs: ["things-to-do-near-agadir", "timlalin-dunes-tour-from-agadir", "timlalin-dunes-with-kids"],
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
    relatedGuideSlugs: ["exploring-the-timlalin-canyon", "what-to-pack-timlalin-dunes", "staying-safe-on-the-dunes"],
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
          "Browse the [activities](/activities), or start from one of the [packages](/packages) if you want two or more in the same visit.",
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
    updatedAt: "2026-12-24",
    relatedActivitySlugs: ["quad-biking-timlalin", "sandboarding-timlalin", "sunset-tea"],
    relatedGuideSlugs: ["timlalin-dunes-tickets-booking", "timlalin-trip-prices", "timlalin-dunes-tour-from-agadir"],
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
    relatedGuideSlugs: ["photography-tips-timlalin-dunes", "exploring-the-timlalin-canyon", "watching-the-sunset-at-timlalin-dunes"],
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
    relatedGuideSlugs: ["things-to-do-near-agadir", "timlalin-dunes-tour-from-agadir", "timlalin-dunes-day-itinerary"],
    published: true,
  },
];
