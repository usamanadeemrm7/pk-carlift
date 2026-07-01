"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { STATS } from "@/lib/constants";
import { staggerContainer, viewportOnce } from "@/lib/animations";

export function StatsSection() {
  return (
    <section className="section-padding bg-gradient-green relative overflow-hidden">
      <div className="absolute inset-0 hero-pattern opacity-50" />
      <div className="container-custom relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="[&_.font-heading]:text-white [&_p]:text-white/80">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
