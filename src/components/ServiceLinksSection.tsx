import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SERVICE_LINKS } from "@/data/business";

export const ServiceLinksSection = ({
  title = "Our Cleaning Services in Mullingar",
  exclude,
}: {
  title?: string;
  exclude?: string;
}) => {
  const links = SERVICE_LINKS.filter((l) => l.path !== exclude);
  return (
    <section className="py-6 md:py-10 bg-secondary/20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 md:mb-10">{title}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {links.map((link) => (
            <Link key={link.path} to={link.path} className="group">
              <Card className="p-5 h-full flex items-center justify-between gap-3 hover:shadow-lg transition-shadow">
                <span className="font-semibold">{link.label}</span>
                <ArrowRight className="w-5 h-5 text-primary transition-transform group-hover:translate-x-1" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
