import upholsteryImage from "@/assets/upholstery-cleaning.jpg";
import carpetImage from "@/assets/carpet-cleaning.jpg";
import stairsImage from "@/assets/stairs-cleaning.jpg";
import mattressImage from "@/assets/mattress-cleaning.jpg";
import beforeAfter1 from "@/assets/before-after-1.jpg";
import beforeAfter2 from "@/assets/before-after-2.jpg";
import beforeAfter3 from "@/assets/before-after-3.jpg";
import beforeAfter4 from "@/assets/before-after-4.png";
import beforeAfter5 from "@/assets/before-after-5.png";
import windowImage from "@/assets/window-cleaning.png";

export type ServiceContent = {
  path: string;
  h1: string;
  lead: string;
  intro: string[];
  image: string;
  imageAlt: string;
  pricingTitle: string;
  pricing: { label: string; price: string }[];
  pricingNotes: string[];
  highlight?: { title: string; price: string; text: string };
  includesTitle: string;
  includes: string[];
  gallery?: { src: string; alt: string }[];
  faqs: { q: string; a: string }[];
};

export const SERVICES: ServiceContent[] = [
  {
    path: "/sofa-couch-cleaning-mullingar",
    h1: "Sofa & Couch Cleaning in Mullingar",
    lead: "Mobile upholstery cleaning at your home — no need to move anything.",
    intro: [
      "Spills, pets, kids and everyday use leave sofas and couches looking tired and smelling stale. We deep clean fabric sofas, couches, corner sofas, armchairs and dining chairs right in your living room in Mullingar and across Westmeath.",
      "We use professional hot water extraction with a Santoemma machine and Chemspec upholstery products. The dirt is lifted out of the fabric and extracted, not just brushed over the surface.",
      "Clean Sofa is a family-run business in Mullingar. Send us a photo on WhatsApp and we will give you a clear price before we come.",
    ],
    image: upholsteryImage,
    imageAlt: "Sofa and couch deep cleaning at a home in Mullingar",
    pricingTitle: "Sofa & upholstery cleaning prices",
    pricing: [
      { label: "3-seater sofa", price: "€80" },
      { label: "5-seater sofa", price: "€120" },
      { label: "Armchair", price: "€40" },
      { label: "Dining chair", price: "€12" },
      { label: "Sofa + armchair", price: "from €110" },
    ],
    pricingNotes: [
      "Additional €10 per cushion.",
      "Corner and larger sofas — send a photo for an exact price.",
    ],
    includesTitle: "What we clean",
    includes: [
      "Fabric sofas, couches and corner sofas",
      "Armchairs, recliners and dining chairs",
      "Sofa cushions and seat pads",
      "Food, drink, makeup and nappy-cream stains",
      "Pet hair, pet stains and odours",
      "Everyday dirt and greasy armrests",
    ],
    gallery: [
      { src: beforeAfter1, alt: "Sofa before and after deep cleaning in Mullingar" },
      { src: beforeAfter2, alt: "Armchair before and after upholstery cleaning" },
    ],
    faqs: [
      {
        q: "How much does sofa cleaning cost in Mullingar?",
        a: "A 3-seater sofa is €80, a 5-seater sofa is €120 and an armchair is €40. A sofa plus an armchair starts from €110. Cushions are €10 each. Send a photo on WhatsApp and we will confirm the exact price.",
      },
      {
        q: "Do you come to my home?",
        a: "Yes. This is a mobile service — we clean the sofa where it stands, so you don't need to move or drop off anything.",
      },
      {
        q: "Can you remove old stains?",
        a: "We remove most everyday stains, including food, drink and nappy cream. Some old or set-in stains can only be lightened. We will tell you honestly what to expect before we start.",
      },
      {
        q: "How long does the sofa take to dry?",
        a: "Drying time depends on the fabric, the room temperature and ventilation. We will give you an estimate on the day and tips to help it dry faster.",
      },
      {
        q: "How do I pay?",
        a: "Cash or Revolut, after the job is done and you are happy with the result.",
      },
    ],
  },
  {
    path: "/armchair-cleaning-mullingar",
    h1: "Armchair Cleaning in Mullingar",
    lead: "Armchairs, recliners and dining chairs deep cleaned at your home.",
    intro: [
      "The armchair is often the most used seat in the house — the arms and headrest get greasy, the seat gets stained and the fabric loses its colour. We deep clean armchairs, recliners, swivel chairs and dining chairs at your home in Mullingar and across Westmeath.",
      "We use professional hot water extraction with a Santoemma machine and Chemspec upholstery products. Arms, headrest and seat are pre-treated first, then the dirt is rinsed and extracted from the fabric.",
      "Clean Sofa is a family-run business in Mullingar. Send us a photo of your chair on WhatsApp and we will give you a clear price.",
    ],
    image: beforeAfter2,
    imageAlt: "Armchair before and after deep cleaning in Mullingar",
    pricingTitle: "Armchair & chair cleaning prices",
    pricing: [
      { label: "Armchair", price: "€40" },
      { label: "Dining chair", price: "€12" },
      { label: "Sofa + armchair", price: "from €110" },
    ],
    pricingNotes: [
      "Additional €10 per loose cushion.",
      "Recliners, swivel chairs and larger chairs — send a photo for an exact price.",
      "Clean a set of dining chairs, or add an armchair to your sofa clean on the same visit.",
    ],
    includesTitle: "What we clean",
    includes: [
      "Fabric armchairs and accent chairs",
      "Recliners and swivel chairs",
      "Dining chairs and kitchen chairs with fabric seats",
      "Greasy arms and headrests",
      "Food, drink and pet stains",
      "Seat cushions",
    ],
    faqs: [
      {
        q: "How much does armchair cleaning cost?",
        a: "An armchair is €40 and a dining chair is €12. A sofa plus an armchair starts from €110. Loose cushions are €10 each.",
      },
      {
        q: "Can you clean just one armchair?",
        a: "Yes. Send us a photo on WhatsApp and we will arrange a visit — or add the chair to a sofa or carpet clean to make the visit better value.",
      },
      {
        q: "Do you clean leather chairs?",
        a: "Send us a photo of the chair and the material, and we will tell you honestly whether we can help.",
      },
      {
        q: "How long does an armchair take to dry?",
        a: "It depends on the fabric, the room temperature and ventilation. We will give you an estimate on the day.",
      },
      {
        q: "How do I pay?",
        a: "Cash or Revolut, after the job is done and you are happy with the result.",
      },
    ],
  },
  {
    path: "/carpet-stairs-cleaning-mullingar",
    h1: "Carpet Cleaning in Mullingar",
    lead: "Rooms, hall, stairs & landing — deep cleaned at your home.",
    intro: [
      "Hallways, stairs and landings take the most traffic in any house, and the dirt goes deep into the pile. We deep clean carpets in bedrooms, living rooms, halls, stairs and landings in Mullingar and across Westmeath.",
      "We use hot water extraction with a professional Santoemma machine and Chemspec carpet products. Traffic lanes, spills and stains are treated first, then the carpet is rinsed and the dirty water is extracted.",
      "We are a family-run business based in Mullingar. Tell us the rooms and the size of the stairs and we will give you a clear price.",
    ],
    image: stairsImage,
    imageAlt: "Stairs and landing carpet cleaning in Mullingar",
    highlight: {
      title: "Stairs & Landing",
      price: "from €80",
      text: "Every step of the stairs and the landing at the top, deep cleaned. The price depends on the number of steps and the size of the landing. The hall downstairs is priced separately, like a room — from €50.",
    },
    pricingTitle: "Carpet cleaning prices",
    pricing: [
      { label: "Carpet cleaning, per room", price: "from €50" },
      { label: "Hall", price: "from €50" },
      { label: "Stairs & landing", price: "from €80" },
      { label: "Area rug — small / medium / large", price: "€45 / €60 / €80" },
    ],
    pricingNotes: [
      "Price depends on room size, number of steps and size of the landing.",
      "Discounts for multiple rooms and multiple staircases.",
    ],
    includesTitle: "What we clean",
    includes: [
      "Bedroom and living room carpets",
      "Hall carpets",
      "Stairs and landing carpets",
      "Traffic lanes and dark walkways",
      "Spills, food and drink stains",
      "Pet stains and odours",
      "Area rugs",
    ],
    gallery: [
      { src: beforeAfter3, alt: "Carpet before and after professional cleaning" },
      { src: carpetImage, alt: "Deep carpet cleaning in a Mullingar home" },
    ],
    faqs: [
      {
        q: "How much does carpet cleaning cost in Mullingar?",
        a: "Carpet cleaning starts from €50 per room, and the hall is priced the same way — from €50. Stairs and landing start from €80. We give discounts for multiple rooms.",
      },
      {
        q: "Do I need to move the furniture?",
        a: "Please clear small items and anything fragile. Tell us about heavy furniture when you book and we will plan around it.",
      },
      {
        q: "How long does a carpet take to dry?",
        a: "It depends on the carpet, the weather and ventilation. Open windows and heating help. We will give you an estimate on the day.",
      },
      {
        q: "Do you clean rugs too?",
        a: "Yes. Area rugs are €45, €60 or €80 depending on size and material.",
      },
      {
        q: "Which areas do you cover?",
        a: "Mullingar and Co. Westmeath. We also travel to Tullamore and Longford for larger jobs.",
      },
    ],
  },
  {
    path: "/end-of-tenancy-carpet-cleaning-mullingar",
    h1: "End of Tenancy Carpet Cleaning in Mullingar",
    lead: "Carpet and upholstery cleaning for tenants, landlords and letting agents.",
    intro: [
      "Moving out and want your deposit back? Getting a property ready for new tenants? We deep clean carpets, stairs, sofas and mattresses in rented houses and apartments in Mullingar and across Westmeath.",
      "We use professional hot water extraction with a Santoemma machine and Chemspec products to lift dirt, stains and odours left after a tenancy.",
      "Landlords and letting agents with more than one property — get in touch and we will agree regular prices.",
    ],
    image: carpetImage,
    imageAlt: "End of tenancy carpet cleaning in a rented home in Mullingar",
    pricingTitle: "End of tenancy cleaning prices",
    pricing: [
      { label: "Carpet cleaning, per room", price: "from €50" },
      { label: "Hall", price: "from €50" },
      { label: "Stairs & landing", price: "from €80" },
      { label: "3-seater sofa", price: "€80" },
      { label: "Double mattress", price: "€90" },
    ],
    pricingNotes: [
      "Send the number of rooms and a few photos on WhatsApp for a full quote.",
      "Discounts for multiple rooms and for repeat work from landlords.",
    ],
    includesTitle: "What we clean before move-out or move-in",
    includes: [
      "Carpets in every room",
      "Hall",
      "Stairs and landing",
      "Sofas and armchairs in furnished lets",
      "Mattresses",
      "Pet stains and odours",
      "Area rugs",
    ],
    faqs: [
      {
        q: "Can you clean before my tenancy ends?",
        a: "Yes. Tell us your move-out date when you book and we will find a day that suits.",
      },
      {
        q: "Do you work with landlords and letting agents?",
        a: "Yes. We clean between tenancies and can agree regular prices for repeat work.",
      },
      {
        q: "Do I need to be there?",
        a: "Someone needs to let us in and we need water and electricity on in the property. We can arrange access with the landlord or agent.",
      },
      {
        q: "How do I pay?",
        a: "Cash or Revolut, after the job is done and you are happy with the result.",
      },
    ],
  },
  {
    path: "/mattress-cleaning-mullingar",
    h1: "Mattress Cleaning in Mullingar",
    lead: "Deep mattress cleaning and stain removal at your home.",
    intro: [
      "A mattress collects sweat, dust and dead skin every night, and spills or accidents leave stains and smells. We deep clean mattresses and headboards at your home in Mullingar and across Westmeath.",
      "We use professional hot water extraction with a Santoemma machine and Chemspec products to lift dirt and stains out of the mattress.",
      "Clean Sofa is a family-run business in Mullingar. Send us a photo on WhatsApp for a clear price.",
    ],
    image: mattressImage,
    imageAlt: "Mattress deep cleaning at a home in Mullingar",
    pricingTitle: "Mattress cleaning prices (one side)",
    pricing: [
      { label: "Single mattress", price: "€70" },
      { label: "Double mattress", price: "€90" },
      { label: "King size mattress", price: "€120" },
      { label: "Headboard", price: "from €30" },
    ],
    pricingNotes: ["Prices are for one side of the mattress."],
    includesTitle: "What we clean",
    includes: [
      "Single, double and king size mattresses",
      "Children's mattresses",
      "Sweat stains and yellow marks",
      "Spills and accident stains",
      "Fabric headboards",
    ],
    faqs: [
      {
        q: "How much does mattress cleaning cost?",
        a: "A single mattress is €70, a double is €90 and a king size is €120, one side. Headboards start from €30.",
      },
      {
        q: "Can I sleep on the mattress the same day?",
        a: "Drying time depends on the mattress and the room. We will give you an estimate on the day — booking in the morning gives it the most time to dry.",
      },
      {
        q: "Can you clean a mattress and a sofa on the same visit?",
        a: "Yes. Tell us everything you want cleaned and we will give you one price for the visit.",
      },
    ],
  },
];

SERVICES.push({
  path: "/window-cleaning-mullingar",
  h1: "Window Cleaning in Mullingar",
  lead: "Long-reach pole window cleaning for homes and businesses — no ladders.",
  intro: [
    "Clean windows make the whole house look brighter. We clean windows for homes and businesses in Mullingar and across Westmeath using a long-reach pole system, working safely from the ground.",
    "With the pole we reach 1st and 2nd floor windows without ladders, so there is no ladder against your walls and nobody climbing up to your bedroom windows.",
    "Clean Sofa is a family-run business in Mullingar. Send us a photo of the front and back of the house on WhatsApp and we will give you a clear price.",
  ],
  image: windowImage,
  imageAlt: "Long-reach pole window cleaning on a house in Mullingar",
  pricingTitle: "Window cleaning prices",
  pricing: [
    { label: "Homes — ground, 1st and 2nd floor", price: "Free quote" },
    { label: "Businesses and offices", price: "Free quote" },
  ],
  pricingNotes: [
    "The price depends on the number and size of the windows and how high they are.",
    "Send a photo of the house on WhatsApp and we will reply with a clear price.",
  ],
  includesTitle: "What we clean",
  includes: [
    "Ground floor windows",
    "1st and 2nd floor windows — from the ground, no ladders",
    "Homes and businesses",
  ],
  gallery: [
    { src: beforeAfter4, alt: "Window cleaning with a long-reach pole in Mullingar" },
    { src: beforeAfter5, alt: "Window cleaning results on a house in Mullingar" },
  ],
  faqs: [
    {
      q: "How much does window cleaning cost?",
      a: "It depends on the number and size of the windows and the height of the house. Send us a photo on WhatsApp and we will give you a free quote.",
    },
    {
      q: "Do you use ladders?",
      a: "No. We use a long-reach pole and work from the ground, which lets us reach 1st and 2nd floor windows safely.",
    },
    {
      q: "Do you clean windows for businesses?",
      a: "Yes. We clean windows for homes, offices and other businesses in Mullingar and Westmeath.",
    },
    {
      q: "Can you clean the windows and the carpets or sofa on the same visit?",
      a: "Yes. Tell us everything you need and we will give you one price for the visit.",
    },
    {
      q: "How do I pay?",
      a: "Cash or Revolut, after the job is done and you are happy with the result.",
    },
  ],
});

export const serviceByPath =(path: string) => SERVICES.find((s) => s.path === path);
