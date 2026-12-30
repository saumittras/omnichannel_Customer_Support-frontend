"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { MOCK_TENANTS, type MockTenant } from "@/core/data/mock-data";
import { notifyConfirm, notifySuccess } from "@/core/utils/toast";
import { DataTable, type DataTableColumn } from "@/components/data-table/data-table";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SuperAdminTenantsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "ACTIVE" | "PAST_DUE">("ALL");
  const [page, setPage] = useState(1);
  const limit = 5;

  const filtered = MOCK_TENANTS.filter((t) => {
    const matchStatus = statusFilter === "ALL" || t.status === statusFilter;
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / limit));
  const paginated = filtered.slice((page - 1) * limit, page * limit);

  const handleAuditedAccess = (tenant: MockTenant) => {
    notifyConfirm(`Audited Support Access: ${tenant.name}`, {
      description: "This action is permanently logged in activity_logs.",
      confirmLabel: "Enter Workspace",
      onConfirm: () =>
        notifySuccess("Audited Session Logged", `Viewing ${tenant.name} in support mode.`),
    });
  };

  const columns: DataTableColumn<MockTenant>[] = [
    { key: "name", header: "Tenant", render: (r) => <span className="font-medium">{r.name}</span> },
    { key: "plan", header: "Plan", render: (r) => <Badge variant="outline">{r.plan}</Badge> },
    {
      key: "usage",
      header: "AI Quota",
      render: (r) => `${r.aiUsed.toLocaleString()} / ${r.aiLimit.toLocaleString()}`,
    },
    {
      key: "status",
      header: "Status",
      render: (r) => (
        <Badge variant={r.status === "ACTIVE" ? "secondary" : "destructive"}>{r.status}</Badge>
      ),
    },
    {
      key: "action",
      header: "Support Access",
      render: (r) => (
        <Button size="sm" variant="outline" className="gap-1.5" onClick={() => handleAuditedAccess(r)}>
          <ShieldCheck className="h-3.5 w-3.5" />
          Audit Access
        </Button>
      ),
    },
  ];

  return (
    <FadeIn className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Super Admin — Tenants</h1>
        <p className="text-sm text-muted-foreground">
          Monitor tenant subscriptions, AI quota consumption, and audited support access.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search tenants..."
          className="max-w-sm"
        />
        <div className="flex gap-1.5">
          {(["ALL", "ACTIVE", "PAST_DUE"] as const).map((st) => (
            <Button
              key={st}
              size="sm"
              variant={statusFilter === st ? "default" : "outline"}
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
            >
              {st}
            </Button>
          ))}
        </div>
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
