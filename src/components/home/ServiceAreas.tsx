"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ROUTES } from "@/lib/constants";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function ServiceAreas() {
  const [activeRoute, setActiveRoute] = useState<string | null>("Sharjah");

  return (
    <section className="section-padding bg-light-gray">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Service Areas"
          title="Covering Dubai & Sharjah"
          subtitle="We serve major business districts and residential areas across the UAE."
        />

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map visualization */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            className="relative rounded-2xl bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] min-h-[400px] overflow-hidden"
          >
            <svg viewBox="0 0 500 400" className="w-full h-auto" aria-label="UAE service area map">
              <rect width="500" height="400" fill="#F8FAFC" rx="12" />
              {/* Sharjah */}
              <circle cx="380" cy="120" r="40" fill="#006B2E" opacity="0.15" />
              <circle cx="380" cy="120" r="8" fill="#006B2E" />
              <text x="380" y="160" textAnchor="middle" fill="#1F2937" fontSize="12" fontWeight="600">Sharjah</text>
              {/* Dubai areas */}
              {[
                { x: 200, y: 280, label: "JLT" },
                { x: 150, y: 240, label: "Media City" },
                { x: 120, y: 200, label: "Internet City" },
                { x: 250, y: 220, label: "Business Bay" },
                { x: 280, y: 180, label: "SZR" },
                { x: 180, y: 300, label: "Barsha" },
              ].map((pin) => (
                <g key={pin.label}>
                  <circle cx={pin.x} cy={pin.y} r="6" fill="#D61F26" />
                  <text x={pin.x} y={pin.y + 20} textAnchor="middle" fill="#6B7280" fontSize="10">{pin.label}</text>
                </g>
              ))}
              {/* Animated route line Sharjah → Dubai */}
              <motion.path
                d="M 380,120 Q 300,180 200,280"
                fill="none"
                stroke="#006B2E"
                strokeWidth="3"
                strokeDasharray="8 4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.path
                d="M 380,120 Q 300,180 200,280"
                fill="none"
                stroke="#D61F26"
                strokeWidth="1.5"
                strokeDasharray="4 8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </svg>
            <div className="absolute top-4 left-4 glass-light rounded-xl px-4 py-2">
              <p className="text-sm font-semibold text-pk-green flex items-center gap-2">
                <ArrowRight className="h-4 w-4" />
                Sharjah → Dubai
              </p>
            </div>
          </motion.div>

          {/* Route cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid sm:grid-cols-2 gap-3 max-h-[480px] overflow-y-auto pr-2"
          >
            {ROUTES.map((route) => (
              <motion.button
                key={route}
                type="button"
                variants={fadeUp}
                onClick={() => setActiveRoute(route)}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-xl text-left transition-all duration-300",
                  activeRoute === route
                    ? "bg-pk-green text-white shadow-lg"
                    : "bg-white text-charcoal hover:shadow-md"
                )}
              >
                <MapPin
                  className={cn(
                    "h-4 w-4 shrink-0",
                    activeRoute === route ? "text-white" : "text-pk-green"
                  )}
                />
                <span className="text-sm font-medium">{route}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
