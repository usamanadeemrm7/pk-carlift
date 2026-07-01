"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { FAQS } from "@/lib/constants";

export function FAQSection() {
  return (
    <section className="section-padding bg-light-gray">
      <div className="container-custom max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our services."
        />
        <FAQAccordion items={FAQS} />
      </div>
    </section>
  );
}
