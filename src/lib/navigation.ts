export type NavItem = { label: string; href: string };

export const PORT_GUIDE_PATH = "/bar-harbor-cruise-port-guide";

export const mainNav: NavItem[] = [
  { label: "Excursions", href: "/excursions" },
  { label: "Port Guide", href: PORT_GUIDE_PATH },
  { label: "Cruise Planner", href: "/cruise-planner" },
  { label: "FAQ", href: "/faq" },
  { label: "Enquire", href: "/enquire" },
];

export const guideLinks: NavItem[] = [
  { label: "Bar Harbor Cruise Port Guide", href: PORT_GUIDE_PATH },
  { label: "Best Bar Harbor Shore Excursions", href: "/best-bar-harbor-shore-excursions" },
  {
    label: "Things To Do From A Cruise Ship",
    href: "/things-to-do-in-bar-harbor-from-a-cruise-ship",
  },
  { label: "One Day In Bar Harbor", href: "/one-day-in-bar-harbor-from-a-cruise-ship" },
  {
    label: "Acadia From A Cruise Ship",
    href: "/acadia-national-park-from-a-cruise-ship",
  },
  { label: "Acadia National Park Guide", href: "/acadia-national-park-guide" },
  { label: "Cadillac Sunrise vs Cruise", href: "/cadillac-mountain-sunrise-vs-cruise-visit" },
  { label: "Park Loop Road Guide", href: "/park-loop-road-guide" },
  { label: "Cruise Planner", href: "/cruise-planner" },
  { label: "FAQ", href: "/faq" },
];

export const destinationGuideLinks: NavItem[] = [
  { label: "Acadia From A Cruise Ship", href: "/acadia-national-park-from-a-cruise-ship" },
  { label: "Acadia National Park Guide", href: "/acadia-national-park-guide" },
  { label: "Cadillac Mountain Guide", href: "/cadillac-mountain-guide" },
  { label: "Cadillac Sunrise vs Cruise", href: "/cadillac-mountain-sunrise-vs-cruise-visit" },
  { label: "Park Loop Road Guide", href: "/park-loop-road-guide" },
];

export const excursionLinks: NavItem[] = [
  { label: "Acadia National Park Tour", href: "/acadia-national-park-shore-excursion" },
  { label: "Cadillac Mountain Tour", href: "/cadillac-mountain-shore-excursion" },
  { label: "Whale Watching", href: "/whale-watching-bar-harbor" },
  { label: "Bar Harbor Village Tour", href: "/bar-harbor-village-tour" },
];
