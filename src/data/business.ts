// Single source of truth for business details (NAP), hours, reviews and service pages.
// Keep name, address and phone identical to the Google Business Profile.

export const BUSINESS = {
  name: "Clean Sofa",
  legalName: "Cleansofa",
  phoneDisplay: "+353 89 479 1217",
  phoneHref: "tel:+353894791217",
  whatsapp: "https://wa.me/353894791217",
  // Tracked links: count clicks as page views in Vercel Web Analytics, then forward (public/go/*).
  whatsappTracked: "/go/whatsapp",
  phoneTracked: "/go/call",
  email: "cleansofa.ie@gmail.com",
  website: "https://cleansofa.ie",
  street: "Tig Mhuire, Mary Street",
  town: "Mullingar",
  county: "Co. Westmeath",
  eircode: "N91 K2X3",
  hoursText: "Every day: 7:00 – 22:30",
  areaText: "Mullingar & Co. Westmeath. Tullamore and Longford for larger jobs.",
  googleReviewsUrl: "https://g.page/r/CcJqUPAZDDGqEBM/review",
  googleMapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJaUt7B7ipSicRwmpQ8BkMMao",
  offer: "Sofa + armchair from €110",
};

// Real Google reviews, copied as written (authors shortened to first name + initial).
export const REVIEWS = [
  {
    author: "Anastasia N.",
    text: "Honestly thought we’d have to replace our sofa, but these guys worked magic on it! Arrived right on time and were very polite. The sofa looks like new again. Top quality upholstery cleaning in Mullingar worth every cent. Thank you !!!",
  },
  {
    author: "Olena",
    text: "Highly recommend this service. My sofa, rug, and the carpets on the stairs and landing look brand new again. All the stubborn stains are gone and everything smells so fresh. Professional, punctual, and very careful throughout the house",
  },
  {
    author: "Oliver K.",
    text: "Excellent professional service!all heavy (Sudo crem) stains successfully removed on my 5seater sofa!!! reliable and professional! highly recommended!!!!",
  },
  {
    author: "Patricia C.",
    text: "Excellent professional cleaning service in Mullingar. He did an amazing job on our sofa, two armchairs, and rug, removing all the dirt and stains. Very reliable, polite, and professional thank you",
  },
  {
    author: "Кирилл Ч.",
    text: "Called Cleansofa for a sofa deep clean in Mullingar. The results are amazing! Removed some difficult stains and now the sofa looks as good as new. Fast, professional, and reliable service. From now on we will always order sofa and carpet cleaning from you. Highly recommend.",
  },
];

export const SERVICE_LINKS = [
  { path: "/sofa-couch-cleaning-mullingar", label: "Sofa & Couch Cleaning" },
  { path: "/armchair-cleaning-mullingar", label: "Armchair Cleaning" },
  { path: "/carpet-stairs-cleaning-mullingar", label: "Carpet & Stairs Cleaning" },
  { path: "/end-of-tenancy-carpet-cleaning-mullingar", label: "End of Tenancy Carpet Cleaning" },
  { path: "/mattress-cleaning-mullingar", label: "Mattress Cleaning" },
  { path: "/window-cleaning-mullingar", label: "Window Cleaning" },
];
