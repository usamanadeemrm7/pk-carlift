import type { Metadata } from "next";
import { CheckCircle, Shield, Users, Award } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrandedBus } from "@/components/shared/BrandedBus";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about PK Carlift — your trusted partner for daily staff transportation across Dubai and Sharjah. Professional drivers, comfortable fleet, affordable packages.",
};

const VALUES = [
  { icon: Shield, title: "Safety First", description: "Every journey prioritizes passenger safety with licensed drivers and maintained vehicles." },
  { icon: CheckCircle, title: "Reliability", description: "Punctual pickups and drop-offs you can depend on every working day." },
  { icon: Users, title: "Customer Focus", description: "Dedicated support and flexible packages tailored to your commute needs." },
  { icon: Award, title: "Professionalism", description: "Corporate-grade service with a well-maintained Toyota Coaster fleet." },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-green hero-pattern">
        <div className="container-custom text-center text-white">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">About PK Carlift</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Frontline Passengers — delivering comfortable, safe, and affordable daily transportation across the UAE.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
          <BrandedBus variant="exterior" className="aspect-[4/3]" label="Our Fleet" />
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="Committed to Your Daily Commute"
              align="left"
              className="mb-6"
            />
            <div className="space-y-4 text-medium-gray leading-relaxed">
              <p>
                PK Carlift was founded with a simple mission: to make daily commuting across Dubai and Sharjah comfortable, reliable, and affordable for working professionals and corporate teams.
              </p>
              <p>
                We operate a fleet of professionally maintained Toyota Coaster buses with experienced, licensed drivers who understand the importance of punctuality. Our fixed monthly packages give you peace of mind with predictable costs and consistent service.
              </p>
              <p>
                From Sharjah to Business Bay, JLT to Media City — we connect communities to workplaces across the UAE&apos;s busiest corridors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light-gray">
        <div className="container-custom">
          <SectionHeading eyebrow="Our Values" title="What Drives Us" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value) => (
              <div key={value.title} className="rounded-2xl bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] card-hover">
                <value.icon className="h-10 w-10 text-pk-green mb-4" />
                <h3 className="font-heading font-semibold text-lg text-charcoal mb-2">{value.title}</h3>
                <p className="text-medium-gray text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
