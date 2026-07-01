import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Share2,
  Globe,
} from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { NAV_LINKS, CONTACT, SERVICES, ROUTES } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white">
      <div className="container-custom section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <Logo light showText />
            <p className="mt-4 text-white/70 text-sm leading-relaxed">
              Reliable daily car lift and corporate staff transportation across
              Dubai and Sharjah. Comfortable, safe, and affordable.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="p-2 rounded-lg bg-white/10 hover:bg-pk-green transition-colors"
                aria-label="Facebook"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/10 hover:bg-pk-green transition-colors"
                aria-label="Instagram"
              >
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-pk-green-light text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.title}>
                  <Link
                    href="/services"
                    className="text-white/70 hover:text-pk-green-light text-sm transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${CONTACT.ahsan.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors group"
                >
                  <Phone className="h-4 w-4 text-pk-green-light group-hover:text-pk-green-light" />
                  <span>
                    {CONTACT.ahsan.name}: {CONTACT.ahsan.phone}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.badal.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors group"
                >
                  <Phone className="h-4 w-4 text-pk-green-light" />
                  <span>
                    {CONTACT.badal.name}: {CONTACT.badal.phone}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${CONTACT.ahsan.wa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors group"
                >
                  <MessageCircle className="h-4 w-4 text-pk-green-light" />
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin className="h-4 w-4 text-pk-green-light shrink-0 mt-0.5" />
                <span>Dubai & Sharjah, UAE</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            &copy; {currentYear} PK Carlift. All rights reserved.
          </p>
          <p className="text-white/50 text-sm">
            Serving {ROUTES.length}+ areas across Dubai & Sharjah
          </p>
        </div>
      </div>
    </footer>
  );
}
