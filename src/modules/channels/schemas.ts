import { z } from "zod";

export const connectChannelSchema = z.object({
  platform: z.enum(["WHATSAPP", "MESSENGER", "INSTAGRAM"]),
  accountName: z.string().trim().min(2, "Account name is required").max(80),
  identifier: z.string().trim().min(3, "Phone Number ID / Page ID is required").max(80),
  accessToken: z.string().trim().min(10, "Meta access token is required"),
});

export type ConnectChannelValues = z.infer<typeof connectChannelSchema>;
