"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrandedBus } from "@/components/shared/BrandedBus";
import { fadeUp, fadeLeft, fadeRight, viewportOnce } from "@/lib/animations";

const HIGHLIGHTS = [
  "Reliable",
  "Safe",
  "Affordable",
  "Punctual",
  "Licensed Drivers",
  "Comfortable Fleet",
];

export function WhoWeAre() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeLeft}
          >
            <BrandedBus variant="exterior" className="aspect-[4/3]" label="Professional Fleet" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeRight}
          >
            <SectionHeading
              eyebrow="Who We Are"
              title="Your Trusted Partner for Daily Commute"
              subtitle="PK Carlift provides reliable daily car lift and staff transportation services across Dubai and Sharjah."
              align="left"
              className="mb-6"
            />
            <p className="text-medium-gray leading-relaxed mb-6">
              With years of experience serving corporate professionals and daily
              commuters, we understand the importance of punctuality, comfort, and
              safety. Our professional drivers and well-maintained Toyota Coaster
              fleet ensure you arrive at work refreshed and on time, every day.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {HIGHLIGHTS.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pk-green/10 text-pk-green text-sm font-medium"
                >
                  <CheckCircle className="h-3.5 w-3.5" />
                  {item}
                </span>
              ))}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-pk-green font-semibold hover:gap-3 transition-all"
            >
              Learn More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
