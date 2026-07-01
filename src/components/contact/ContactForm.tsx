"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  contactSchema,
  type ContactFormData,
} from "@/lib/validations/contact";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/animations";

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { website: "" },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to send message");
      }

      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  const inputClass = (field: keyof ContactFormData) =>
    cn(
      "w-full px-4 py-3 rounded-xl border bg-white text-charcoal placeholder:text-medium-gray/60 transition-colors focus:outline-none focus:ring-2 focus:ring-pk-green/30 focus:border-pk-green",
      errors[field] ? "border-pk-red" : "border-gray-200"
    );

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl bg-white p-8 md:p-12 text-center shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
      >
        <CheckCircle className="h-16 w-16 text-success mx-auto mb-4" />
        <h3 className="font-heading text-2xl font-bold text-charcoal mb-2">
          Message Sent Successfully!
        </h3>
        <p className="text-medium-gray mb-6">
          Thank you for contacting PK Carlift. We will get back to you shortly.
        </p>
        <Button onClick={() => setStatus("idle")} variant="outline">
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl bg-white p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
    >
      <h3 className="font-heading text-2xl font-bold text-charcoal mb-6">
        Book Your Seat
      </h3>

      {status === "error" && (
        <div className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-pk-red/10 text-pk-red text-sm">
          <AlertCircle className="h-5 w-5 shrink-0" />
          {errorMessage}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-charcoal mb-1.5">
            Full Name *
          </label>
          <input id="fullName" {...register("fullName")} className={inputClass("fullName")} placeholder="Your full name" />
          {errors.fullName && <p className="mt-1 text-xs text-pk-red">{errors.fullName.message}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1.5">
            Phone Number *
          </label>
          <input id="phone" {...register("phone")} className={inputClass("phone")} placeholder="+971 50 123 4567" />
          {errors.phone && <p className="mt-1 text-xs text-pk-red">{errors.phone.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1.5">
            Email *
          </label>
          <input id="email" type="email" {...register("email")} className={inputClass("email")} placeholder="your@email.com" />
          {errors.email && <p className="mt-1 text-xs text-pk-red">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="pickupLocation" className="block text-sm font-medium text-charcoal mb-1.5">
            Pickup Location *
          </label>
          <input id="pickupLocation" {...register("pickupLocation")} className={inputClass("pickupLocation")} placeholder="e.g. Sharjah, Al Nahda" />
          {errors.pickupLocation && <p className="mt-1 text-xs text-pk-red">{errors.pickupLocation.message}</p>}
        </div>
        <div>
          <label htmlFor="dropoffLocation" className="block text-sm font-medium text-charcoal mb-1.5">
            Drop-off Location *
          </label>
          <input id="dropoffLocation" {...register("dropoffLocation")} className={inputClass("dropoffLocation")} placeholder="e.g. Business Bay" />
          {errors.dropoffLocation && <p className="mt-1 text-xs text-pk-red">{errors.dropoffLocation.message}</p>}
        </div>
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-charcoal mb-1.5">
            Company Name
          </label>
          <input id="companyName" {...register("companyName")} className={inputClass("companyName")} placeholder="Optional" />
        </div>
        <div>
          <label htmlFor="preferredRoute" className="block text-sm font-medium text-charcoal mb-1.5">
            Preferred Route *
          </label>
          <select id="preferredRoute" {...register("preferredRoute")} className={inputClass("preferredRoute")}>
            <option value="">Select a route</option>
            {ROUTES.map((route) => (
              <option key={route} value={route}>{route}</option>
            ))}
          </select>
          {errors.preferredRoute && <p className="mt-1 text-xs text-pk-red">{errors.preferredRoute.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1.5">
            Message *
          </label>
          <textarea id="message" rows={4} {...register("message")} className={inputClass("message")} placeholder="Tell us about your transportation needs..." />
          {errors.message && <p className="mt-1 text-xs text-pk-red">{errors.message.message}</p>}
        </div>
      </div>

      {/* Honeypot */}
      <input type="text" {...register("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <Button type="submit" size="lg" loading={status === "loading"} className="w-full mt-6">
        <Send className="h-5 w-5" />
        Submit Inquiry
      </Button>
    </motion.form>
  );
}
