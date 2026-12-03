import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import { BUSINESS, SERVICE_LINKS } from "@/data/business";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t py-8">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto text-center md:text-left">
          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">{BUSINESS.name}</p>
            <p>Family-run business in Mullingar</p>
            <p>
              {BUSINESS.street}, {BUSINESS.town}, {BUSINESS.county}, {BUSINESS.eircode}
            </p>
            <p>
              <a href={BUSINESS.phoneTracked} rel="nofollow" className="hover:text-primary">{BUSINESS.phoneDisplay}</a>
            </p>
            <p>
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-primary">{BUSINESS.email}</a>
            </p>
            <p>{BUSINESS.hoursText}</p>
          </div>

          <div className="space-y-1 text-sm">
            <p className="font-semibold">Our services</p>
            {SERVICE_LINKS.map((l) => (
              <p key={l.path}>
                <Link to={l.path} className="text-muted-foreground hover:text-primary">
                  {l.label} Mullingar
                </Link>
              </p>
            ))}
          </div>

          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Areas we cover</p>
            <p>{BUSINESS.areaText}</p>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-4 mt-8">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              © 2026 Clean Sofa. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Professional Carpet & Upholstery Cleaning Services
            </p>
          </div>

          <Button
            onClick={scrollToTop}
            variant="secondary"
            className="flex items-center gap-2"
          >
            Go Up <ArrowUp className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
};
