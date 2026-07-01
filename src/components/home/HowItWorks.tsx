"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STEPS } from "@/lib/constants";
import { fadeUp, viewportOnce } from "@/lib/animations";

export function HowItWorks() {
  return (
    <section className="section-padding bg-light-gray">
      <div className="container-custom">
        <SectionHeading
          eyebrow="How It Works"
          title="Get Started in 5 Simple Steps"
          subtitle="Booking your daily commute with PK Carlift is quick and easy."
        />

        <div className="relative">
          {/* Timeline line - desktop */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-pk-green/20" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.step}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={fadeUp}
                transition={{ delay: index * 0.1 }}
                className="relative text-center"
              >
                <div className="relative z-10 w-12 h-12 mx-auto rounded-full bg-gradient-green text-white font-heading font-bold text-lg flex items-center justify-center shadow-lg mb-4">
                  {step.step}
                </div>
                <h3 className="font-heading font-semibold text-charcoal mb-2">
                  {step.title}
                </h3>
                <p className="text-medium-gray text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
