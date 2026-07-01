import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  User,
  Users,
  TrainFront,
  Home,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Car Lift & Staff Transport Services",
  description:
    "Daily office transportation, corporate staff transport, individual monthly car lift, group transportation, and metro drop-offs across Dubai and Sharjah.",
};

const iconMap: Record<string, LucideIcon> = {
  Briefcase,
  Building2,
  User,
  Users,
  TrainFront,
  Home,
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-green hero-pattern">
        <div className="container-custom text-center text-white">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Comprehensive transportation solutions for individuals, groups, and corporate teams.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            title="Transportation Solutions for Every Need"
            subtitle="Affordable monthly packages with professional drivers and comfortable vehicles."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const Icon = iconMap[service.icon] || Briefcase;
              return (
                <Card key={service.title} className="h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-green flex items-center justify-center mb-5">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h2 className="font-heading font-semibold text-xl text-charcoal mb-3">
                    {service.title}
                  </h2>
                  <p className="text-medium-gray text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-pk-green text-sm font-semibold hover:gap-2 transition-all"
                  >
                    Get a Quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Button href="/contact" size="lg">
              Request a Custom Package
            </Button>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
