export type FitnessLevel = "Easy" | "Moderate" | "Difficult";
export type ReturnConfidence = "High" | "Moderate" | "Tight";

export type CruiseSnapshotFields = {
  timeInPort?: string;
  bestFor?: string;
  activityLevel?: string;
  familyFriendly?: string;
  returnToShip?: string;
  popularTypes?: string;
};

export type Excursion = {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  summary: string;
  duration: string;
  fitness: FitnessLevel;
  distanceFromTerminal: string;
  transferRequired: boolean;
  transferNote: string;
  bestFor: string[];
  returnConfidence: ReturnConfidence;
  returnNote: string;
  weatherConsiderations: string;
  cruiseSnapshot: string;
  snapshotFields: CruiseSnapshotFields;
  description: string[];
  highlights: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  heroImage?: string;
  heroImageAlt?: string;
};

export const excursions: Excursion[] = [
  {
    slug: "acadia-national-park-shore-excursion",
    path: "/acadia-national-park-shore-excursion",
    title: "Acadia National Park Shore Excursion from Bar Harbor",
    shortTitle: "Acadia National Park",
    summary:
      "Park Loop Road highlights, coastal overlooks, and granite shoreline — the essential Bar Harbor cruise day for first-time visitors to Maine's signature national park.",
    duration: "4–5 hours (typical organised tour)",
    fitness: "Easy",
    distanceFromTerminal:
      "Acadia's Hulls Cove Visitor Center is roughly 3 miles northwest of the town pier / cruise tender landing; Park Loop Road entrances are 10–20 minutes by road from downtown Bar Harbor.",
    transferRequired: true,
    transferNote:
      "Included on shore excursions. Independent visitors need taxi, rideshare, or the Island Explorer shuttle in season — not walkable to major park highlights from the cruise arrival point in town.",
    bestFor: [
      "First-time visitors wanting Acadia's greatest hits",
      "Photographers and coastal scenery lovers",
      "Passengers with at least five hours ashore",
    ],
    returnConfidence: "High",
    returnNote:
      "Standard half-day Acadia loop tours are built around cruise schedules. Summer traffic on Route 3 and Park Loop Road can add 15–30 minutes — reputable operators pad accordingly.",
    weatherConsiderations:
      "Coastal Maine weather shifts quickly — dress in layers and expect fog on Cadillac Mountain even when Bar Harbor harbour is sunny. Rain gear helps on exposed overlooks.",
    cruiseSnapshot:
      "Acadia National Park is why many Canada & New England itineraries call at Bar Harbor. A focused park loop tour delivers Sand Beach, Thunder Hole, Jordan Pond, and summit viewpoints within a realistic port-day window.",
    snapshotFields: {
      timeInPort: "6–9 hours typical Bar Harbor call",
      bestFor: "Scenery, photography, first visits",
      activityLevel: "Easy — short walks at overlooks",
      familyFriendly: "Good — supervise children near cliffs",
      returnToShip: "High confidence on standard tours",
      popularTypes: "Coach tours, small-group vans, private drivers",
    },
    description: [
      "Acadia National Park protects the rugged coast of Mount Desert Island — granite headlands, spruce forests, and carriage roads woven through a landscape shaped by glaciers and the North Atlantic. For cruise passengers, it answers the central Bar Harbor question: can you actually see the park on a port day?",
      "Organised tours typically follow sections of the 27-mile Park Loop Road, stopping at Sand Beach, Thunder Hole, Jordan Pond, and scenic pullouts with short walks. Guides explain how Acadia became the first national park east of the Mississippi and how carriage-road philanthropy shaped today's trail network.",
      "Travel time from the Bar Harbor cruise terminal is modest compared with inland Maine destinations, but summer congestion at park entrances matters. Peak-season lines at the Hulls Cove gate can eat into sightseeing time, which is why pre-booked tours with timed entry experience often outperform independent arrivals.",
    ],
    highlights: [
      "Park Loop Road coastal overlooks",
      "Sand Beach and Thunder Hole",
      "Jordan Pond and Bubbles views",
      "Fits most standard Maine & New England port days",
    ],
    faqs: [
      {
        question: "Is Acadia National Park worth it from a cruise ship?",
        answer:
          "Yes — Bar Harbor sits at the park's doorstep. A half-day loop captures scenery that defines the Maine coast without the long drives required at many other cruise ports.",
      },
      {
        question: "Do I need a park entrance pass on a tour?",
        answer:
          "Reputable organised tours include park entry. Independent visitors need an Acadia entrance pass or America the Beautiful pass at vehicle entrances.",
      },
      {
        question: "Can I visit Acadia on a four-hour port call?",
        answer:
          "It is tight. Tendering, transfer, and return buffer leave limited time inside the park. Most passengers need at least five to six hours ashore for a relaxed loop.",
      },
    ],
    relatedSlugs: [
      "cadillac-mountain-shore-excursion",
      "bar-harbor-village-tour",
      "whale-watching-bar-harbor",
    ],
  },
  {
    slug: "cadillac-mountain-shore-excursion",
    path: "/cadillac-mountain-shore-excursion",
    title: "Cadillac Mountain Shore Excursion from Bar Harbor",
    shortTitle: "Cadillac Mountain",
    summary:
      "Summit views from the highest point on the North Atlantic seaboard — panoramic vistas over Frenchman Bay, the Cranberry Isles, and Acadia's forested interior.",
    duration: "3.5–4.5 hours",
    fitness: "Easy",
    distanceFromTerminal:
      "Cadillac Mountain summit road is roughly 5 miles from downtown Bar Harbor; about 15–20 minutes by road from the town pier / cruise tender landing.",
    transferRequired: true,
    transferNote:
      "Vehicle access required to the summit. Organised tours include timed reservation handling where required. Walking from the cruise arrival point in town is not practical.",
    bestFor: [
      "Panoramic photography and first-time Acadia visitors",
      "Passengers with five or more hours ashore",
      "Guests who want a single iconic viewpoint",
    ],
    returnConfidence: "High",
    returnNote:
      "Cadillac-only or Cadillac-plus-loop tours are among the most schedule-friendly Acadia excursions. Build 45–60 minutes before all-aboard as with any Bar Harbor tour.",
    weatherConsiderations:
      "Summit weather differs sharply from harbour level — expect wind, fog, and temperatures 10–20°F cooler. Clear mornings offer the best visibility; afternoon fog is common in summer.",
    cruiseSnapshot:
      "Cadillac Mountain is Acadia's headline viewpoint. Cruise schedules rarely align with sunrise crowds, but midday and afternoon visits still deliver dramatic bay panoramas when fog lifts.",
    snapshotFields: {
      timeInPort: "5–8 hours works well",
      bestFor: "Views, photography, geography",
      activityLevel: "Easy — paved summit paths",
      familyFriendly: "Good — hold children near exposed edges",
      returnToShip: "High on organised tours",
      popularTypes: "Summit tours, park loop combos",
    },
    description: [
      "At 1,530 feet, Cadillac Mountain offers the kind of elevated perspective cruise passengers crave — Frenchman Bay spread below, cruise ships at anchor, and the jagged Maine coast stretching toward Schoodic Peninsula on clear days.",
      "Vehicle reservations have applied to Cadillac summit access in recent seasons. Organised shore excursions handle reservation logistics; independent renters must book timed entry slots in advance during peak months.",
      "Most Cadillac tours allow 30–45 minutes at the summit plus driving between viewpoints. Combining Cadillac with a partial Park Loop on a six-hour port day is realistic; adding whale watching on the same day usually is not.",
    ],
    highlights: [
      "Highest point on the North Atlantic seaboard",
      "Frenchman Bay and cruise harbour panoramas",
      "Short summit walks with accessible viewpoints",
      "Strong photography when weather cooperates",
    ],
    faqs: [
      {
        question: "Can cruise passengers see sunrise from Cadillac Mountain?",
        answer:
          "Rarely on standard port schedules — ships typically arrive after sunrise. Afternoon summit visits are the realistic option; see our Cadillac Mountain guide for timing detail.",
      },
      {
        question: "Is Cadillac Mountain crowded on cruise days?",
        answer:
          "Summer afternoons bring heavy visitor numbers. Organised tours with timed entry often fare better than independent arrivals during peak season.",
      },
      {
        question: "What if fog covers the summit?",
        answer:
          "Fog is common. Operators cannot guarantee views, but many tours adjust routing to lower-elevation coastal stops when the summit is socked in.",
      },
    ],
    relatedSlugs: [
      "acadia-national-park-shore-excursion",
      "bar-harbor-village-tour",
      "whale-watching-bar-harbor",
    ],
  },
  {
    slug: "whale-watching-bar-harbor",
    path: "/whale-watching-bar-harbor",
    title: "Whale Watching Shore Excursion from Bar Harbor",
    shortTitle: "Whale Watching",
    summary:
      "Gulf of Maine whale-watching cruises from Frenchman Bay — humpbacks, fin whales, and minke whales in season with naturalist commentary.",
    duration: "3–4 hours on the water",
    fitness: "Easy",
    distanceFromTerminal:
      "Whale-watch piers are in downtown Bar Harbor, often within a 5–15 minute walk from the cruise tender landing or town pier.",
    transferRequired: false,
    transferNote:
      "Walking from most cruise tender landings and the town pier is straightforward. Coach tours that combine whale watching with Acadia include pier pickup.",
    bestFor: [
      "Wildlife enthusiasts and families",
      "Passengers who have already seen Acadia on a prior visit",
      "Guests with at least five hours ashore",
    ],
    returnConfidence: "Moderate",
    returnNote:
      "Boats run on marine schedules — weather delays and wildlife travel distance can extend return times. Choose operators who explicitly guarantee cruise-ship return.",
    weatherConsiderations:
      "Open-bay conditions are cooler and windier than harbour level. Bring layers, sunscreen, and motion-sickness preparation if sensitive. Trips cancel in rough weather.",
    cruiseSnapshot:
      "Whale watching offers a different Bar Harbor experience from Acadia driving tours — open water, marine mammals, and lighthouse views from the bay. Never guaranteed, but peak summer months offer the best odds.",
    snapshotFields: {
      timeInPort: "5–7 hours recommended",
      bestFor: "Wildlife, families, bay scenery",
      activityLevel: "Easy — boat seating, deck walking",
      familyFriendly: "Good — check age policies with operator",
      returnToShip: "Moderate — confirm cruise guarantee",
      popularTypes: "Dedicated whale boats, combo packages",
    },
    description: [
      "Frenchman Bay opens onto the Gulf of Maine — nutrient-rich waters where humpback, fin, and minke whales feed through summer and early autumn. Bar Harbor's whale-watch fleet departs from harbourside piers a short walk from where cruise tenders land.",
      "Typical trips last three to four hours on the water plus boarding time. Naturalists identify species, explain feeding behaviour, and interpret the bay's island geography. Sightings are likely in peak season but never promised — budget emotionally for dolphins and seabirds even on quieter days.",
      "Combining whale watching with a full Acadia loop on a six-hour port call is usually unrealistic. Choose one headline experience unless your ship offers an unusually long Bar Harbor day.",
    ],
    highlights: [
      "Gulf of Maine whale habitat",
      "Frenchman Bay and island scenery from the water",
      "Naturalist-led commentary",
      "Walkable pier access from cruise tender landings",
    ],
    faqs: [
      {
        question: "When is whale watching season in Bar Harbor?",
        answer:
          "Peak activity runs roughly May through October, with summer offering the most reliable sightings. Shoulder-season trips run with fewer departures.",
      },
      {
        question: "Can I whale watch on a four-hour port call?",
        answer:
          "Very tight — the boat trip alone can approach four hours. Five or more hours ashore is strongly recommended.",
      },
      {
        question: "Is whale watching better than Acadia for a first visit?",
        answer:
          "Most first-time Bar Harbor passengers choose Acadia for scenery. Whale watching suits return visitors or wildlife-focused travellers with adequate port time.",
      },
    ],
    relatedSlugs: [
      "acadia-national-park-shore-excursion",
      "bar-harbor-village-tour",
      "cadillac-mountain-shore-excursion",
    ],
  },
  {
    slug: "bar-harbor-village-tour",
    path: "/bar-harbor-village-tour",
    title: "Bar Harbor Village & Waterfront Shore Excursion",
    shortTitle: "Bar Harbor Village",
    summary:
      "Downtown Bar Harbor, West Street waterfront, Shore Path, and village shopping — the walkable introduction when park time is limited.",
    duration: "2–3 hours",
    fitness: "Easy",
    distanceFromTerminal:
      "Downtown Bar Harbor begins at the harbour's edge — often a 5–15 minute walk from cruise tender landings or the town pier.",
    transferRequired: false,
    transferNote:
      "Most village highlights are walkable. Guided village tours may use short coach loops for mobility access.",
    bestFor: [
      "Short port calls and mobility-conscious guests",
      "Passengers who prefer town atmosphere to park drives",
      "Shoppers and casual strollers",
    ],
    returnConfidence: "High",
    returnNote:
      "Village-focused plans offer the highest return-to-ship confidence — you control distance from the pier throughout the day.",
    weatherConsiderations:
      "Harbour-front walking is pleasant in fair weather. Rain pushes activity into shops and cafés along Main Street.",
    cruiseSnapshot:
      "Bar Harbor village delivers New England harbour charm without leaving town — lobster boats, gift shops, the Shore Path, and Agamont Park views when Acadia driving tours need more hours than you have.",
    snapshotFields: {
      timeInPort: "4+ hours works",
      bestFor: "Walking, shopping, harbour views",
      activityLevel: "Easy — flat harbour paths",
      familyFriendly: "Excellent",
      returnToShip: "High — stay near the pier",
      popularTypes: "Self-guided walks, guided village tours",
    },
    description: [
      "Bar Harbor grew as a Gilded Age resort town facing Frenchman Bay — today its compact downtown wraps around a working harbour where lobster boats share space with cruise tenders. The Shore Path traces the waterfront from the town pier toward residential cottages with open bay views.",
      "A village-focused port day suits four-hour calls, tender-heavy schedules, or guests who have already toured Acadia on a previous Maine visit. Main Street offers galleries, outfitters, and seafood lunch spots without requiring a vehicle.",
      "Agamont Park overlooks the harbour and anchored ships — a natural photography stop. West Street's mansions recall the era when wealthy families summered on Mount Desert Island before the 1947 fire reshaped much of the town.",
    ],
    highlights: [
      "Shore Path waterfront walk",
      "Agamont Park harbour views",
      "Main Street shopping and dining",
      "Highest return confidence for short port days",
    ],
    faqs: [
      {
        question: "Can I explore Bar Harbor village without an excursion?",
        answer:
          "Yes — downtown is walkable from most tender landings. A guided tour adds historical context but is not required for basic exploration.",
      },
      {
        question: "Is the village enough for a full port day?",
        answer:
          "For four hours, yes. With six or more hours, most visitors add Acadia — the park is the reason many ships call here.",
      },
      {
        question: "Where do cruise tenders land?",
        answer:
          "Tender boats typically land at the town pier or nearby harbourfront — see our Bar Harbor cruise port guide for landing-point detail. Arrangements vary by ship and day.",
      },
    ],
    relatedSlugs: [
      "acadia-national-park-shore-excursion",
      "whale-watching-bar-harbor",
      "cadillac-mountain-shore-excursion",
    ],
  },
];

export function getExcursion(slug: string): Excursion | undefined {
  return excursions.find((e) => e.slug === slug);
}

export function getRelatedExcursions(slug: string): Excursion[] {
  const excursion = getExcursion(slug);
  if (!excursion) return [];
  return excursion.relatedSlugs
    .map((s) => getExcursion(s))
    .filter((e): e is Excursion => e !== undefined);
}

export const staticGuidePaths = [
  "/bar-harbor-cruise-port-guide",
  "/best-bar-harbor-shore-excursions",
  "/things-to-do-in-bar-harbor-from-a-cruise-ship",
  "/one-day-in-bar-harbor-from-a-cruise-ship",
  "/acadia-national-park-from-a-cruise-ship",
  "/acadia-national-park-guide",
  "/cadillac-mountain-guide",
  "/cadillac-mountain-sunrise-vs-cruise-visit",
  "/park-loop-road-guide",
  "/faq",
  "/cruise-planner",
  "/enquire",
  "/excursions",
];
