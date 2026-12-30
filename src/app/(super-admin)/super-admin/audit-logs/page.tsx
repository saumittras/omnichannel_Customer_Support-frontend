"use client";

import { useState } from "react";
import { DataTable, type DataTableColumn } from "@/components/data-table/data-table";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface AuditLogRow {
  id: string;
  actor: string;
  tenant: string;
  action: "TAKEOVER" | "HANDBACK" | "BILLING" | "SUPPORT_ACCESS";
  detail: string;
  timestamp: string;
}

const MOCK_LOGS: AuditLogRow[] = [
  { id: "al-1", actor: "Nadia Rahman", tenant: "DhakaKart", action: "TAKEOVER", detail: "Locked conv-2 to HUMAN", timestamp: "2026-12-28 14:15" },
  { id: "al-2", actor: "Platform Owner", tenant: "TechHaat", action: "SUPPORT_ACCESS", detail: "Audited support inspection", timestamp: "2026-12-28 13:40" },
  { id: "al-3", actor: "SSLCommerz Webhook", tenant: "StyleLoft BD", action: "BILLING", detail: "Renewed Biz Monthly ($129)", timestamp: "2026-12-28 12:10" },
  { id: "al-4", actor: "Farhan Ahmed", tenant: "DhakaKart", action: "HANDBACK", detail: "Resumed AI mode on conv-3", timestamp: "2026-12-28 11:05" },
];

export default function SuperAdminAuditLogsPage() {
  const [filter, setFilter] = useState<string>("ALL");
  const [page, setPage] = useState(1);
  const limit = 5;

  const filtered = filter === "ALL" ? MOCK_LOGS : MOCK_LOGS.filter((l) => l.action === filter);
  const totalPages = Math.max(1, Math.ceil(filtered.length / limit));
  const paginated = filtered.slice((page - 1) * limit, page * limit);

  const columns: DataTableColumn<AuditLogRow>[] = [
    { key: "actor", header: "Actor", render: (r) => <span className="font-medium">{r.actor}</span> },
    { key: "tenant", header: "Tenant", render: (r) => r.tenant },
    { key: "action", header: "Action", render: (r) => <Badge variant="outline">{r.action}</Badge> },
    { key: "detail", header: "Detail", render: (r) => r.detail },
    { key: "timestamp", header: "Timestamp", render: (r) => <span className="font-mono text-xs">{r.timestamp}</span> },
  ];

  return (
    <FadeIn className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Audit Logs</h1>
        <p className="text-sm text-muted-foreground">
          Immutable activity trail for human takeovers, handbacks, billing webhooks, and support access.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {["ALL", "TAKEOVER", "HANDBACK", "BILLING", "SUPPORT_ACCESS"].map((act) => (
          <Button
            key={act}
            size="sm"
            variant={filter === act ? "default" : "outline"}
            onClick={() => {
              setFilter(act);
              setPage(1);
            }}
          >
            {act}
          </Button>
        ))}
      </div>

      <DataTable
        columns={columns}
        data={paginated}
        rowKey={(r) => r.id}
        pagination={{ page, limit, total: filtered.length, totalPages, onPageChange: setPage }}
      />
    </FadeIn>
  );
}
