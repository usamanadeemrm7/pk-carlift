"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Snowflake, Armchair, Wrench, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrandedBus } from "@/components/shared/BrandedBus";
import { FLEET_ITEMS } from "@/lib/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const fleetIcons = [null, Armchair, Snowflake, Wrench];

export function FleetSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Our Fleet"
          title="Premium Toyota Coaster Buses"
          subtitle="Clean, comfortable, and professionally maintained vehicles for your daily commute."
        />

        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
          >
            <BrandedBus variant="exterior" className="aspect-[16/10]" label="Exterior View" />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
          >
            <BrandedBus variant="interior" className="aspect-[16/10]" label="Interior Comfort" />
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {FLEET_ITEMS.map((item, i) => {
            const Icon = fleetIcons[i] || Sparkles;
            return (
              <motion.div key={item.title} variants={fadeUp}>
                <div className="group rounded-2xl bg-light-gray p-6 hover:bg-pk-green/5 transition-colors duration-300 card-hover">
                  {Icon && (
                    <Icon className="h-8 w-8 text-pk-green group-hover:text-pk-red transition-colors mb-4" />
                  )}
                  <h3 className="font-heading font-semibold text-charcoal mb-2">
                    {item.title}
                  </h3>
                  <p className="text-medium-gray text-sm">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="text-center mt-10">
          <Link
            href="/fleet"
            className="inline-flex items-center gap-2 text-pk-green font-semibold hover:gap-3 transition-all"
          >
            View Full Fleet
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
