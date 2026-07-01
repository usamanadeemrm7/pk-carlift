import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { CTASection } from "@/components/home/CTASection";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Service Routes & Areas",
  description:
    "PK Carlift serves Sharjah, JLT, Business Bay, Media City, Internet City, Sheikh Zayed Road, Barsha, and more across Dubai and Sharjah.",
};

export default function RoutesPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-green hero-pattern">
        <div className="container-custom text-center text-white">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Service Routes</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Connecting Sharjah to Dubai&apos;s major business districts with reliable daily routes.
          </p>
        </div>
      </section>

      <ServiceAreas />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            title="All Service Areas"
            subtitle="We cover the following locations and many more along the Sharjah–Dubai corridor."
          />
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {ROUTES.map((route) => (
              <div
                key={route}
                className="flex items-center gap-3 p-4 rounded-xl bg-light-gray hover:bg-pk-green/5 transition-colors"
              >
                <MapPin className="h-4 w-4 text-pk-green shrink-0" />
                <span className="text-sm font-medium text-charcoal">{route}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
