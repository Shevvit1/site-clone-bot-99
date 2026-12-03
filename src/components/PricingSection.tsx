import { Card } from "@/components/ui/card";
import upholsteryImage from "@/assets/upholstery-cleaning.jpg";
import rugImage from "@/assets/rug-cleaning.jpg";
import mattressImage from "@/assets/mattress-cleaning.jpg";
import stairsImage from "@/assets/stairs-cleaning.jpg";
import carpetImage from "@/assets/carpet-cleaning.jpg";
import commercialImage from "@/assets/commercial-cleaning.jpg";
import windowCleaningImage from "@/assets/window-cleaning.png";

const services = [
  {
    title: "Upholstery cleaning",
    image: upholsteryImage,
    altText: "Professional sofa and upholstery deep cleaning Mullingar",
    pricing: [
      { label: "3-seater sofa:", price: "€80" },
      { label: "5-seater sofa:", price: "€120" },
      { label: "Armchair:", price: "€40" },
      { label: "Dining chairs:", price: "€12" },
      { label: "Sofa + armchair:", price: "from €110" },
    ],
    note: "Additional €10 per cushion",
  },
  {
    title: "Carpet cleaning",
    image: carpetImage,
    altText: "Deep carpet cleaning services in Mullingar Westmeath",
    startingPrice: "Starting at €50 per room",
    description: "Price varies by room size. Discounts for multiple rooms.",
  },
  {
    title: "Stairs cleaning",
    image: stairsImage,
    altText: "Professional carpet cleaning for stairs and hallways Mullingar",
    startingPriceLine1: "Stairs and landing carpet",
    startingPriceLine2: "starting at €80",
    description: "Price varies by number of steps and size of the landing. The hall is priced separately, like a room — from €50. Discounts available for multiple staircases.",
  },
  {
    title: "Mattress Cleaning (one side)",
    image: mattressImage,
    altText: "Deep mattress cleaning and sanitizing service Mullingar",
    pricing: [
      { label: "Single bed mattress:", price: "€70" },
      { label: "Double bed mattress:", price: "€90" },
      { label: "King size mattress:", price: "€120" },
    ],
    note: "Headboard cleaning from €30",
  },
  {
    title: "Area rug cleaning",
    image: rugImage,
    altText: "Professional rug deep cleaning service in Mullingar",
    pricing: [
      { label: "Small:", price: "€45" },
      { label: "Medium:", price: "€60" },
      { label: "Large:", price: "€80" },
    ],
    note: "Pricing based on rug size and material",
  },
  {
    title: "Commercial Cleaning",
    image: commercialImage,
    altText: "Commercial carpet and upholstery cleaning Mullingar",
    customPricing: true,
    description: "Tailored to your needs. Prices discussed individually based on scope and size.",
  },
  {
    title: "Window Cleaning",
    image: windowCleaningImage,
    altText: "Professional window cleaning with long-reach poles Mullingar",
    customPricing: true,
    description: "Professional cleaning for ground and upper floor windows. We use long-reach poles for safe access to 1st and 2nd floors, providing a reliable service for your home.",
  },
];

export const PricingSection = () => {
  return (
    <section id="pricing" className="py-6 md:py-10 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`overflow-hidden hover:shadow-lg transition-shadow ${
                service.title === "Window Cleaning" ? "lg:col-start-2" : ""
              }`}
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.altText}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold">{service.title}</h3>
                
                {service.pricing && (
                  <div className="space-y-2">
                    {service.pricing.map((item, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center"
                      >
                        <span className="text-sm">{item.label}</span>
                        <span className="font-semibold">{item.price}</span>
                      </div>
                    ))}
                  </div>
                )}

                {service.startingPrice && (
                  <div className="space-y-2">
                    <p className="text-lg font-bold">
                      {service.startingPrice}
                    </p>
                  </div>
                )}

                {service.startingPriceLine1 && (
                  <div className="space-y-1">
                    <p className="text-lg font-bold">
                      {service.startingPriceLine1}
                    </p>
                    <p className="text-lg font-bold">
                      {service.startingPriceLine2}
                    </p>
                  </div>
                )}

                {service.customPricing && (
                  <p className="text-lg font-bold">Custom Pricing</p>
                )}

                {(service.note || service.description) && (
                  <p className="text-sm text-muted-foreground">
                    {service.note || service.description}
                  </p>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
