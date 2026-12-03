import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageCircle, ChevronDown, Clover } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { SERVICE_LINKS } from "@/data/business";

const SECTIONS = [
  { id: "services", label: "Services" },
  { id: "pricing", label: "Pricing" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // On the home page scroll to the section; on other pages go to the home page section.
  const goToSection = (id: string) => {
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-secondary/50 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2" aria-label="Clean Sofa home">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center relative">
            <Clover className="w-10 h-10 text-primary-foreground absolute" />
            <span className="text-sm font-bold text-primary-foreground relative z-10">CS</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-primary">Clean Sofa</span>
            <span className="text-sm text-primary">cleansofa.ie</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => goToSection(s.id)}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {s.label}
            </button>
          ))}
          <Button
            className="bg-primary hover:bg-primary/90"
            onClick={() => window.open('https://wa.me/353894791217', '_blank')}
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            WhatsApp Us
          </Button>
        </div>

        <div className="md:hidden flex items-center space-x-2 relative">
          <Collapsible open={isOpen} onOpenChange={setIsOpen} className="relative">
            <CollapsibleTrigger className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              Quick Links
              <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="absolute right-0 top-full mt-2 bg-background border rounded-lg shadow-lg p-4 min-w-[240px] z-[100]">
              <nav className="flex flex-col space-y-3">
                {SECTIONS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      goToSection(s.id);
                      setIsOpen(false);
                    }}
                    className="text-sm font-medium hover:text-primary transition-colors text-left"
                  >
                    {s.label}
                  </button>
                ))}
                <span className="border-t pt-3 text-xs text-muted-foreground">Our services</span>
                {SERVICE_LINKS.map((l) => (
                  <Link
                    key={l.path}
                    to={l.path}
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-medium hover:text-primary transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    </nav>
  );
};
