import { z } from "zod";

export const propertyInterests = [
  "Buying a home",
  "Selling a property",
  "Commercial property",
  "Investment opportunities",
  "Construction services",
] as const;

export const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Name is too long"),
  email: z.string().trim().pipe(z.email("Please enter a valid email address")),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,20}$/, "Please enter a valid phone number"),
  interest: z.enum(propertyInterests, {
    error: "Please choose what you are interested in",
  }),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be under 1000 characters")
    .optional()
    .or(z.literal("")),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type InquiryValues = z.output<typeof inquirySchema>;
