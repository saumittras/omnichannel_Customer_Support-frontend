import { z } from "zod";

export const inviteMemberSchema = z.object({
  name: z.string().trim().min(2, "Full name is required").max(80),
  email: z.string().trim().email("Valid email address is required"),
  role: z.enum(["ADMIN", "AGENT"]),
});

export type InviteMemberValues = z.infer<typeof inviteMemberSchema>;
