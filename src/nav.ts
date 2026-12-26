/**
 * The Lifts menu, following the sitemap. Every entry carries its final URL.
 * Pages not built yet link to `fallback` until their route is added to `liveRoutes`.
 */

export const liveRoutes = new Set(["/residential-lifts", "/home-lifts", "/villa-lifts"]);

type Entry = { label: string; href: string; fallback?: string };
export type LiftGroup = Entry & { text: string; items?: Entry[] };

export const liftMenu: LiftGroup[] = [
  {
    label: "Residential Lifts",
    href: "/residential-lifts",
    text: "For homes, villas and apartments.",
    items: [
      { label: "Home Lifts", href: "/home-lifts" },
      { label: "Villa Lifts", href: "/villa-lifts" },
      { label: "Apartment Lifts", href: "/apartment-lifts", fallback: "/residential-lifts#types" },
    ],
  },
  {
    label: "High Rise Lifts",
    href: "/high-rise-lifts",
    fallback: "/lifts#lift-high-rise",
    text: "Fast, high-traffic lifts for tall buildings.",
  },
  {
    label: "Capsule Lifts",
    href: "/capsule-lifts",
    fallback: "/lifts#lift-capsule",
    text: "Glass-walled cars for atriums and facades.",
  },
  {
    label: "Industrial Lifts",
    href: "/industrial-lifts",
    fallback: "/lifts#lift-goods",
    text: "Heavy-duty lifts for goods and vehicles.",
    items: [
      { label: "Goods Lifts", href: "/goods-lifts", fallback: "/lifts#lift-goods" },
      { label: "Factory Lifts", href: "/factory-lifts", fallback: "/lifts#lift-goods" },
      { label: "Warehouse Lifts", href: "/warehouse-lifts", fallback: "/lifts#lift-goods" },
      { label: "Car Lifts", href: "/car-lifts", fallback: "/lifts#lift-goods" },
    ],
  },
];

/** The URL to link to today. */
export const resolve = (e: Entry) => (liveRoutes.has(e.href) || !e.fallback ? e.href : e.fallback);
