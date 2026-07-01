import type { Metadata } from "next";
import Image from "next/image";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { CONTACT, ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book Your Seat | Contact PK Carlift",
  description:
    "Contact PK Carlift to book your daily car lift seat. Call, WhatsApp, or fill out our contact form. Serving Dubai and Sharjah.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-green hero-pattern">
        <div className="container-custom text-center text-white">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Ready to book your seat? Reach out and we&apos;ll confirm availability on your route.
          </p>
        </div>
      </section>

      <section className="section-padding bg-light-gray">
        <div className="container-custom grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left — Contact Info */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <Image
                src="/logo/pk-carlift-logo.svg"
                alt="PK Carlift Logo"
                width={80}
                height={80}
              />
              <div>
                <h2 className="font-heading text-2xl font-bold text-charcoal">PK Carlift</h2>
                <p className="text-pk-green font-medium">Frontline Passengers</p>
              </div>
            </div>

            <div className="space-y-6 mb-8">
              <a
                href={`tel:${CONTACT.ahsan.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-lg transition-shadow group"
              >
                <div className="w-12 h-12 rounded-xl bg-pk-green/10 flex items-center justify-center group-hover:bg-pk-green/20 transition-colors">
                  <Phone className="h-5 w-5 text-pk-green" />
                </div>
                <div>
                  <p className="text-sm text-medium-gray">{CONTACT.ahsan.name}</p>
                  <p className="font-semibold text-charcoal">{CONTACT.ahsan.phone}</p>
                </div>
              </a>

              <a
                href={`tel:${CONTACT.badal.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-lg transition-shadow group"
              >
                <div className="w-12 h-12 rounded-xl bg-pk-green/10 flex items-center justify-center group-hover:bg-pk-green/20 transition-colors">
                  <Phone className="h-5 w-5 text-pk-green" />
                </div>
                <div>
                  <p className="text-sm text-medium-gray">{CONTACT.badal.name}</p>
                  <p className="font-semibold text-charcoal">{CONTACT.badal.phone}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${CONTACT.ahsan.wa}?text=Hi%20PK%20Carlift,%20I%20would%20like%20to%20book%20a%20seat.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-lg transition-shadow group"
              >
                <div className="w-12 h-12 rounded-xl bg-pk-red/10 flex items-center justify-center group-hover:bg-pk-red/20 transition-colors">
                  <MessageCircle className="h-5 w-5 text-pk-red" />
                </div>
                <div>
                  <p className="text-sm text-medium-gray">WhatsApp</p>
                  <p className="font-semibold text-charcoal">Chat with us instantly</p>
                </div>
              </a>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] mb-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-5 w-5 text-pk-green" />
                <h3 className="font-heading font-semibold text-charcoal">Service Areas</h3>
              </div>
              <p className="text-medium-gray text-sm leading-relaxed mb-3">
                Dubai & Sharjah — including {ROUTES.slice(0, 5).join(", ")}, and more.
              </p>
              <a href="/routes" className="text-pk-green text-sm font-semibold hover:underline">
                View all routes →
              </a>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="h-5 w-5 text-pk-green" />
                <h3 className="font-heading font-semibold text-charcoal">Operating Hours</h3>
              </div>
              <p className="text-medium-gray text-sm">
                Sunday – Thursday: 5:00 AM – 10:00 PM<br />
                Saturday: 5:00 AM – 8:00 PM<br />
                Friday: Limited service
              </p>
            </div>

            {/* Map placeholder */}
            <div className="mt-6 rounded-2xl overflow-hidden h-48 bg-charcoal/10 flex items-center justify-center">
              <iframe
                title="PK Carlift Location"
                src="https://maps.google.com/maps?q=Dubai+UAE&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right — Contact Form */}
          <ContactForm />
        </div>
      </section>
    </>
  );
}
