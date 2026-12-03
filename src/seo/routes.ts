// Per-page <head> data. Used in the browser (Seo component) and at build time (scripts/prerender.mjs).
// The home page title/description are intentionally unchanged (stage 1: do not touch what already ranks).

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
};

export const ROUTES: RouteMeta[] = [
  {
    path: "/",
    title: "Sofa & Carpet Cleaning Mullingar | Cleansofa.ie (Window Cleaning available)",
    description:
      "Specialist deep cleaning for sofas, carpets, and mattresses in Mullingar. Professional upholstery stain removal. Now offering safe long-reach window cleaning for your home or office. Get a free quote today!",
  },
  {
    path: "/sofa-couch-cleaning-mullingar",
    title: "Sofa & Couch Cleaning Mullingar | Upholstery Cleaning | Clean Sofa",
    description:
      "Mobile sofa, couch and upholstery cleaning in Mullingar and Westmeath. We come to your home. 3-seater sofa €80, armchair €40, sofa + armchair from €110. Free quote on WhatsApp.",
  },
  {
    path: "/armchair-cleaning-mullingar",
    title: "Armchair Cleaning Mullingar | Recliner & Chair Cleaning | Clean Sofa",
    description:
      "Armchair, recliner and dining chair cleaning at your home in Mullingar and Westmeath. Armchair €40, dining chair €12, sofa + armchair from €110. Free quote on WhatsApp.",
  },
  {
    path: "/carpet-stairs-cleaning-mullingar",
    title: "Carpet Cleaning Mullingar | Stairs & Landing | Clean Sofa",
    description:
      "Deep carpet cleaning for rooms, hall, stairs and landing in Mullingar and Westmeath. Hot water extraction at your home. Rooms and hall from €50, stairs & landing from €80. Free quote.",
  },
  {
    path: "/end-of-tenancy-carpet-cleaning-mullingar",
    title: "End of Tenancy Carpet Cleaning Mullingar | Clean Sofa",
    description:
      "End of tenancy carpet and upholstery cleaning in Mullingar for tenants, landlords and letting agents. Deep clean before move-out or new tenants. Free quote on WhatsApp.",
  },
  {
    path: "/mattress-cleaning-mullingar",
    title: "Mattress Cleaning Mullingar | Clean Sofa",
    description:
      "Mattress deep cleaning and stain removal at your home in Mullingar and Westmeath. Single €70, double €90, king size €120. Headboards from €30. Free quote on WhatsApp.",
  },
  {
    path: "/window-cleaning-mullingar",
    title: "Window Cleaning Mullingar | Long-Reach Pole, No Ladders | Clean Sofa",
    description:
      "Window cleaning for homes and businesses in Mullingar and Westmeath. Long-reach pole from the ground — 1st and 2nd floor windows, no ladders. Free quote on WhatsApp.",
  },
];

export const SITE_URL = "https://cleansofa.ie";

export const metaFor = (path: string): RouteMeta =>
  ROUTES.find((r) => r.path === path) ?? ROUTES[0];

export const canonicalFor = (path: string) =>
  path === "/" ? SITE_URL : `${SITE_URL}${path}`;
