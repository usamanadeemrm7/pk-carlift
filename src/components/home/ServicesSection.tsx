"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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
import { SERVICES } from "@/lib/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  Briefcase,
  Building2,
  User,
  Users,
  TrainFront,
  Home,
};

export function ServicesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Our Services"
          title="Transportation Solutions for Every Need"
          subtitle="From daily office commutes to corporate staff transport, we have you covered."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] || Briefcase;
            return (
              <motion.div key={service.title} variants={fadeUp}>
                <Card className="h-full group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-green flex items-center justify-center mb-5 shadow-md group-hover:shadow-lg transition-shadow">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl text-charcoal mb-3">
                    {service.title}
                  </h3>
                  <p className="text-medium-gray text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-pk-green text-sm font-semibold group-hover:gap-2 transition-all"
                  >
                    Enquire Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-pk-green font-semibold hover:gap-3 transition-all"
          >
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
