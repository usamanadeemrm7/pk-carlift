import { Hero } from "@/components/home/Hero";
import { WhoWeAre } from "@/components/home/WhoWeAre";
import { WhyChoose } from "@/components/home/WhyChoose";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { FleetSection } from "@/components/home/FleetSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { StatsSection } from "@/components/home/StatsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <WhyChoose />
      <ServicesSection />
      <ServiceAreas />
      <FleetSection />
      <HowItWorks />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
