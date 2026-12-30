import { z } from "zod";

export const kbItemSchema = z.object({
  title: z.string().trim().min(3, "Title is required").max(160),
  category: z.string().trim().min(2, "Category is required").max(60),
  language: z.enum(["EN", "BN", "EN / BN"]),
  content: z.string().trim().min(10, "Policy / FAQ content must be at least 10 characters").max(4000),
});

export type KbItemValues = z.infer<typeof kbItemSchema>;
