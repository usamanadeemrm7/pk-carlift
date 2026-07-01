"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CONTACT } from "@/lib/constants";
import { fadeUp, viewportOnce } from "@/lib/animations";

export function CTASection() {
  return (
    <section className="section-padding bg-gradient-green relative overflow-hidden">
      <div className="absolute inset-0 hero-pattern" />
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-32 h-32 rounded-full border border-white/10"
          style={{ left: `${10 + i * 25}%`, top: `${20 + (i % 2) * 40}%` }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 5 + i, repeat: Infinity }}
        />
      ))}

      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Travel Comfortably Every Day?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Join hundreds of satisfied passengers who trust PK Carlift for their
            daily commute. Book your seat today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/contact" size="lg" className="bg-white text-pk-green hover:bg-white/90">
              Book Your Seat
            </Button>
            <Button
              href={`https://wa.me/${CONTACT.ahsan.wa}?text=Hi%20PK%20Carlift,%20I%20would%20like%20to%20book%20a%20seat.`}
              variant="secondary"
              size="lg"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
