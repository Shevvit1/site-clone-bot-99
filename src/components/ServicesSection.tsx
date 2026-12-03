import { Sofa, Home, Package, Bed, Building, Sparkles, Droplets } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Home,
    title: "Carpet Cleaning",
    description: "Deep cleaning for all types of carpets using eco-friendly solutions",
  },
  {
    icon: Sofa,
    title: "Upholstery Cleaning",
    description: "Professional cleaning for sofas, couches, chairs, and furniture",
  },
  {
    icon: Package,
    title: "Rug Cleaning",
    description: "Specialized care for delicate and valuable rugs",
  },
  {
    icon: Bed,
    title: "Mattress Cleaning",
    description: "Thorough sanitization and stain removal for mattresses",
  },
  {
    icon: Building,
    title: "Commercial Cleaning",
    description: "Large-scale cleaning services for offices and businesses",
  },
  {
    icon: Sparkles,
    title: "Custom Solutions",
    description: "Tailored cleaning packages for your specific needs",
  },
  {
    icon: Droplets,
    title: "Window Cleaning",
    description: "Long-reach pole cleaning. No ladders required.",
    additionalLine: "1st & 2nd floor access",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-6 md:py-10 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-12 space-y-4">
          <h2 className="text-4xl font-bold">Deep Carpet & Rug Cleaning Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Expert Sofa, Couch & Upholstery Care in Westmeath | Safe Window Cleaning for 1st & 2nd Floors
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2 md:text-center md:flex-1">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="text-muted-foreground">
                    {service.description}
                    {service.additionalLine && (
                      <>
                        <br className="md:hidden" />
                        <span className="hidden md:inline"> </span>
                        {service.additionalLine}
                      </>
                    )}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
