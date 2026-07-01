import type { Metadata } from "next";
import { Snowflake, Armchair, Wrench, Sparkles, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrandedBus } from "@/components/shared/BrandedBus";
import { FLEET_ITEMS } from "@/lib/constants";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Our Toyota Coaster Fleet",
  description:
    "Explore PK Carlift's premium Toyota Coaster fleet — air-conditioned, comfortable seating, GPS tracked, and professionally maintained.",
};

const SPECS = [
  { label: "Vehicle Type", value: "Toyota Coaster" },
  { label: "Capacity", value: "Staff Transport Configuration" },
  { label: "Air Conditioning", value: "Full Climate Control" },
  { label: "Tracking", value: "GPS Enabled Routes" },
  { label: "Maintenance", value: "Regular Professional Service" },
  { label: "Safety", value: "Licensed Professional Drivers" },
];

const fleetIcons = [Sparkles, Armchair, Snowflake, Wrench];

export default function FleetPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-green hero-pattern">
        <div className="container-custom text-center text-white">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Our Fleet</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Premium Toyota Coaster buses maintained to the highest standards for your comfort and safety.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <BrandedBus variant="exterior" className="aspect-[16/10]" label="Exterior — Branded Fleet" />
            <BrandedBus variant="interior" className="aspect-[16/10]" label="Interior — Comfortable Seating" />
          </div>

          <SectionHeading title="Fleet Features" subtitle="Every vehicle in our fleet meets our strict quality standards." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {FLEET_ITEMS.map((item, i) => {
              const Icon = fleetIcons[i] || Sparkles;
              return (
                <div key={item.title} className="rounded-2xl bg-light-gray p-6 card-hover">
                  <Icon className="h-8 w-8 text-pk-green mb-4" />
                  <h3 className="font-heading font-semibold text-charcoal mb-2">{item.title}</h3>
                  <p className="text-medium-gray text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>

          <SectionHeading title="Vehicle Specifications" align="left" className="mb-8" />
          <div className="rounded-2xl bg-light-gray overflow-hidden">
            {SPECS.map((spec, i) => (
              <div
                key={spec.label}
                className={`flex justify-between items-center px-6 py-4 ${i % 2 === 0 ? "bg-white" : "bg-light-gray"}`}
              >
                <span className="font-medium text-charcoal flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-pk-green" />
                  {spec.label}
                </span>
                <span className="text-medium-gray">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
