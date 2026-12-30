import { z } from "zod";

export const aiSettingsSchema = z.object({
  tone: z.string().trim().min(5, "Tone description is required").max(300),
  instructions: z.string().trim().min(10, "Instructions must be at least 10 characters").max(2000),
  confidenceThreshold: z.coerce
    .number()
    .min(0.5, "Minimum threshold is 0.50")
    .max(0.99, "Maximum threshold is 0.99"),
});

export type AiSettingsInput = z.input<typeof aiSettingsSchema>;
export type AiSettingsValues = z.output<typeof aiSettingsSchema>;
