import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z
    .string()
    .min(9, "Valid phone number is required")
    .regex(/^[\d\s+\-()]+$/, "Invalid phone number format"),
  email: z.string().email("Valid email is required"),
  pickupLocation: z.string().min(2, "Pickup location is required"),
  dropoffLocation: z.string().min(2, "Drop-off location is required"),
  companyName: z.string().optional(),
  preferredRoute: z.string().min(1, "Preferred route is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  website: z.string().max(0).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
