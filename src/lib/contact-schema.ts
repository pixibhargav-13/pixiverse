import { z } from "zod";

export const enquiryTypes = ["New project", "Book a call", "Dedicated team", "Partnership", "Careers", "Other"] as const;
export const budgets = ["Under $10k", "$10k to $25k", "$25k to $50k", "$50k+", "Not sure yet"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(200),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  type: z.enum(enquiryTypes),
  service: z.string().max(60).optional().or(z.literal("")),
  budget: z.enum(budgets).nullish(),
  message: z.string().trim().min(20, "Tell us a little more (at least 20 characters)").max(4000),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});

export type ContactInput = z.infer<typeof contactSchema>;
