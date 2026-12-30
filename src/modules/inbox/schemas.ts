import { z } from "zod";

export const channelEnum = z.enum(["WHATSAPP", "MESSENGER", "INSTAGRAM"]);
export const modeEnum = z.enum(["AI", "HUMAN", "ESCALATED"]);

export const productMatchSchema = z.object({
  name: z.string(),
  price: z.string(),
  stock: z.string(),
});

export const inboxMessageSchema = z.object({
  id: z.string(),
  sender: z.enum(["CUSTOMER", "AI", "AGENT", "NOTE"]),
  text: z.string(),
  timestamp: z.string(),
  deliveryStatus: z.enum(["SENT", "DELIVERED", "READ"]).optional(),
  confidence: z.string().optional(),
  productMatch: productMatchSchema.optional(),
});

export const inboxThreadSchema = z.object({
  id: z.string(),
  customerName: z.string(),
  handle: z.string(),
  channel: channelEnum,
  mode: modeEnum,
  lastMessage: z.string(),
  updatedAt: z.string(),
  unread: z.number().int().nonnegative(),
  messages: z.array(inboxMessageSchema),
});

export const sendReplySchema = z.object({
  conversationId: z.string().min(1),
  text: z.string().trim().min(1, "Message cannot be empty").max(4000),
  isInternalNote: z.boolean().default(false),
});

export type InboxThread = z.infer<typeof inboxThreadSchema>;
export type InboxMessage = z.infer<typeof inboxMessageSchema>;
export type SendReplyInput = z.infer<typeof sendReplySchema>;
