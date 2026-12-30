import type { PaginationQuery } from "@/core/utils/pagination";

export const queryKeys = {
  inbox: {
    all: ["inbox"] as const,
    threads: (filters: { channel?: string; mode?: string; search?: string }) =>
      ["inbox", "threads", filters] as const,
    messages: (conversationId: string) => ["inbox", "messages", conversationId] as const,
  },
  catalog: {
    all: ["catalog"] as const,
    list: (query: Partial<PaginationQuery>) => ["catalog", "list", query] as const,
  },
  channels: {
    all: ["channels"] as const,
    list: () => ["channels", "list"] as const,
  },
  kb: {
    all: ["knowledge-base"] as const,
    list: (query: Partial<PaginationQuery>) => ["knowledge-base", "list", query] as const,
  },
  team: {
    all: ["team"] as const,
    list: (query: Partial<PaginationQuery>) => ["team", "list", query] as const,
  },
  billing: {
    all: ["billing"] as const,
    subscription: () => ["billing", "subscription"] as const,
    invoices: (query: Partial<PaginationQuery>) => ["billing", "invoices", query] as const,
  },
  superAdmin: {
    tenants: (query: Partial<PaginationQuery>) => ["super-admin", "tenants", query] as const,
    auditLogs: (query: Partial<PaginationQuery>) => ["super-admin", "audit-logs", query] as const,
  },
} as const;
