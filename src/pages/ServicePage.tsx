import { Link } from "react-router-dom";
import { Check, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ServiceLinksSection } from "@/components/ServiceLinksSection";
import { Seo } from "@/components/Seo";
import { BUSINESS } from "@/data/business";
import type { ServiceContent } from "@/content/services";

const STEPS = [
  "Send a photo on WhatsApp or call us — we give you a clear price.",
  "Pick a day and time that suits you.",
  "We come to your home with professional equipment.",
  "Pay by cash or Revolut once you are happy with the result.",
];

const CallButtons = () => (
  <div className="flex flex-col sm:flex-row gap-3 justify-center">
    <Button asChild className="bg-[#25D366] hover:bg-[#20BA5A] text-white text-base py-6 px-6">
      <a href={BUSINESS.whatsappTracked} target="_blank" rel="noopener nofollow">
        <MessageCircle className="w-5 h-5 mr-2" />
        Free quote on WhatsApp
      </a>
    </Button>
    <Button asChild variant="outline" className="text-base py-6 px-6">
      <a href={BUSINESS.phoneTracked} rel="nofollow">
        <Phone className="w-5 h-5 mr-2" />
        Call {BUSINESS.phoneDisplay}
      </a>
    </Button>
  </div>
);

export const ServicePage = ({ service }: { service: ServiceContent }) => {
  return (
    <div className="min-h-screen">
      <Seo path={service.path} />
      <Navigation />

      <main>
        <section className="bg-gradient-to-b from-background to-secondary/20">
          <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl text-center space-y-5">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary">Home</Link>
              <span className="mx-2">/</span>
              <span>{service.h1.replace(" in Mullingar", "")}</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">{service.h1}</h1>
            <p className="text-lg md:text-xl text-muted-foreground">{service.lead}</p>
            <p className="text-sm text-muted-foreground">
              Family-run business in Mullingar · {BUSINESS.hoursText}
            </p>
            <CallButtons />
          </div>
        </section>

        <section className="py-6 md:py-10">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 max-w-6xl items-center">
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              {service.intro.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
            <img
              src={service.image}
              alt={service.imageAlt}
              className="w-full rounded-xl shadow-lg object-cover aspect-video"
              loading="eager"
            />
          </div>
        </section>

        {service.highlight && (
          <section className="pb-6 md:pb-10">
            <div className="container mx-auto px-4 max-w-3xl">
              <div className="rounded-2xl border-2 border-primary bg-primary/5 p-6 md:p-8 text-center space-y-3">
                <h2 className="text-2xl md:text-3xl font-bold">
                  {service.highlight.title}{" "}
                  <span className="text-primary whitespace-nowrap">— {service.highlight.price}</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">{service.highlight.text}</p>
              </div>
            </div>
          </section>
        )}

        <section className="py-6 md:py-10 bg-secondary/20">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-6 max-w-5xl">
            <Card className="p-6 space-y-4">
              <h2 className="text-2xl font-bold">{service.pricingTitle}</h2>
              <div className="space-y-2">
                {service.pricing.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4 border-b pb-2 last:border-0">
                    <span>{row.label}</span>
                    <span className="font-semibold whitespace-nowrap">{row.price}</span>
                  </div>
                ))}
              </div>
              {service.pricingNotes.map((n) => (
                <p key={n} className="text-sm text-muted-foreground">{n}</p>
              ))}
            </Card>
            <Card className="p-6 space-y-4">
              <h2 className="text-2xl font-bold">{service.includesTitle}</h2>
              <ul className="space-y-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {service.gallery && (
          <section className="py-6 md:py-10">
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 className="text-3xl font-bold text-center mb-6">Before & After</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {service.gallery.map((img) => (
                  <img
                    key={img.alt}
                    src={img.src}
                    alt={img.alt}
                    className="w-full rounded-lg shadow-lg object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-6 md:py-10 bg-secondary/20">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-6">How It Works</h2>
            <ol className="grid sm:grid-cols-2 gap-4">
              {STEPS.map((step, i) => (
                <li key={step} className="flex gap-3 bg-card border rounded-lg p-4">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="text-center text-muted-foreground mt-6">
              Areas we cover: {BUSINESS.areaText}
            </p>
          </div>
        </section>

        <ReviewsSection />

        <section className="py-6 md:py-10">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-6">Questions & Answers</h2>
            <div className="w-full space-y-4">
              {service.faqs.map((faq) => (
                <details key={faq.q} className="group border rounded-lg px-6 py-4 bg-card">
                  <summary className="font-medium cursor-pointer list-none flex justify-between gap-4">
                    {faq.q}
                    <span className="text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="text-muted-foreground mt-3">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 md:py-12 bg-secondary/20">
          <div className="container mx-auto px-4 max-w-3xl text-center space-y-4">
            <h2 className="text-3xl font-bold">Get a Free Quote Today</h2>
            <p className="text-lg text-muted-foreground">
              Send us a photo on WhatsApp — we reply with a clear price.
            </p>
            <CallButtons />
          </div>
        </section>

        <ServiceLinksSection title="Other Services" exclude={service.path} />
      </main>

      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
};
