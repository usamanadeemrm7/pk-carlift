"use client";

import { motion } from "framer-motion";
import {
  CalendarClock,
  Wallet,
  UserCheck,
  Snowflake,
  Clock,
  MapPin,
  Building2,
  ShieldCheck,
  Navigation,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FEATURES } from "@/lib/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  CalendarClock,
  Wallet,
  UserCheck,
  Snowflake,
  Clock,
  MapPin,
  Building2,
  ShieldCheck,
  Navigation,
};

export function WhyChoose() {
  return (
    <section className="section-padding bg-light-gray">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Choose PK Carlift"
          subtitle="Experience the difference with our premium transportation services designed for your daily comfort."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon] || ShieldCheck;
            return (
              <motion.div key={feature.title} variants={fadeUp}>
                <Card className="h-full group">
                  <div className="w-12 h-12 rounded-xl bg-pk-green/10 flex items-center justify-center mb-4 group-hover:bg-pk-red/10 transition-colors duration-300">
                    <Icon className="h-6 w-6 text-pk-green group-hover:text-pk-red transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-charcoal mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-medium-gray text-sm leading-relaxed">
                    Professional service you can count on every single day.
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
