"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BrandedBus } from "@/components/shared/BrandedBus";
import { HERO_SLIDES, CONTACT } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Hero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} hero-pattern`}
        />
      </AnimatePresence>

      {/* Background base */}
      <div className="absolute inset-0 bg-gradient-to-br from-pk-green via-pk-green/90 to-pk-green-light/80" />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white/20"
          style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}

      {/* Route line animation */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
        aria-hidden="true"
      >
        <motion.path
          d="M 100,400 Q 300,200 500,300 T 900,250"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeDasharray="8 8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
        />
      </svg>

      <div className="container-custom relative z-10 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-white"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-2 mb-4">
            <MapPin className="h-4 w-4 text-pk-red-light" />
            <span className="text-sm font-medium text-white/80">{slide.location}</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
          >
            Reliable Daily Car Lift Services Across Dubai & Sharjah
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl text-white/85 leading-relaxed max-w-xl"
          >
            Comfortable, Safe and Affordable Staff Transportation with Professional
            Drivers and Fixed Monthly Packages.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact" size="lg">
              Book Your Seat
            </Button>
            <Button
              href={`tel:${CONTACT.ahsan.phone.replace(/\s/g, "")}`}
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-pk-green"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </Button>
            <Button
              href={`https://wa.me/${CONTACT.ahsan.wa}?text=Hi%20PK%20Carlift,%20I%20would%20like%20to%20book%20a%20seat.`}
              variant="secondary"
              size="lg"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center gap-6"
          >
            <button
              type="button"
              onClick={prev}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-8 bg-white" : "w-2 bg-white/40"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="relative">
            <BrandedBus variant="hero" className="aspect-[4/3] w-full" label={slide.title} />

            {/* Glass booking widget */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-4 md:-left-8 glass rounded-2xl p-5 md:p-6 max-w-xs shadow-2xl"
            >
              <p className="text-white font-heading font-semibold text-lg">
                {slide.subtitle}
              </p>
              <p className="text-white/70 text-sm mt-1">Sharjah → Dubai Route</p>
              <Button href="/contact" size="sm" className="mt-4 w-full">
                Reserve Now
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-white/60" />
        </div>
      </motion.div>
    </section>
  );
}
