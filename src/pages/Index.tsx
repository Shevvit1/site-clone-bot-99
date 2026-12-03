import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ServiceLinksSection } from "@/components/ServiceLinksSection";
import { AboutSection } from "@/components/AboutSection";
import { SocialSection } from "@/components/SocialSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { Seo } from "@/components/Seo";

const Index = () => {
  const { hash } = useLocation();

  // Coming from another page via "/#pricing" etc.: scroll to that section.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <div className="min-h-screen">
      <Seo path="/" />
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <ServiceLinksSection />
      <PricingSection />
      <TestimonialsSection />
      <ReviewsSection />
      <AboutSection />
      <ContactSection />
      <SocialSection />
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
};

export default Index;
