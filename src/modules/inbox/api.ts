import { MOCK_CONVERSATIONS } from "@/core/data/mock-data";
import type { InboxMessage, InboxThread, SendReplyInput } from "./schemas";

// In-memory store seeded from MOCK_CONVERSATIONS so local demo browsing & TanStack Query cache stay reactive
let threadStore: InboxThread[] = MOCK_CONVERSATIONS.map((c) => ({
  ...c,
  messages: c.messages.map((m) => ({
    ...m,
    deliveryStatus: m.sender === "AGENT" || m.sender === "AI" ? "DELIVERED" : undefined,
  })),
}));

export async function fetchThreadsPage(params: {
  page: number;
  channel?: string;
  mode?: string;
  search?: string;
}): Promise<{ items: InboxThread[]; nextPage: number | null }> {
  const filtered = threadStore.filter((c) => {
    const matchChannel = !params.channel || params.channel === "ALL" || c.channel === params.channel;
    const matchMode = !params.mode || params.mode === "ALL" || c.mode === params.mode;
    const matchSearch =
      !params.search?.trim() ||
      c.customerName.toLowerCase().includes(params.search.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(params.search.toLowerCase());
    return matchChannel && matchMode && matchSearch;
  });

  const pageSize = 20;
  const start = (params.page - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);
  const nextPage = start + pageSize < filtered.length ? params.page + 1 : null;
  return { items, nextPage };
}

export async function fetchMessagesPage(params: {
  conversationId: string;
  page: number;
}): Promise<{ items: InboxMessage[]; nextPage: number | null }> {
  const thread = threadStore.find((c) => c.id === params.conversationId);
  return {
    items: thread?.messages ?? [],
    nextPage: null,
  };
}

export async function takeoverConversation(conversationId: string): Promise<InboxThread> {
  threadStore = threadStore.map((t) =>
    t.id === conversationId ? { ...t, mode: "HUMAN" } : t
  );
  const updated = threadStore.find((t) => t.id === conversationId);
  if (!updated) throw new Error("Conversation not found");
  return updated;
}

export async function handbackConversation(conversationId: string): Promise<InboxThread> {
  threadStore = threadStore.map((t) =>
    t.id === conversationId ? { ...t, mode: "AI" } : t
  );
  const updated = threadStore.find((t) => t.id === conversationId);
  if (!updated) throw new Error("Conversation not found");
  return updated;
}

export async function sendInboxReply(input: SendReplyInput): Promise<InboxMessage> {
  const msg: InboxMessage = {
    id: `m-${Date.now()}`,
    sender: input.isInternalNote ? "NOTE" : "AGENT",
    text: input.text,
    timestamp: "Just now",
    deliveryStatus: input.isInternalNote ? undefined : "SENT",
  };

  threadStore = threadStore.map((t) =>
    t.id === input.conversationId
      ? {
          ...t,
          mode: !input.isInternalNote && t.mode !== "HUMAN" ? "HUMAN" : t.mode,
          lastMessage: input.isInternalNote ? t.lastMessage : input.text,
          updatedAt: "Just now",
          messages: [...t.messages, msg],
        }
      : t
  );

  return msg;
}
