"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import { MOCK_INVOICES, type MockInvoice } from "@/core/data/mock-data";
import { notifyConfirm, notifyInfo, notifySuccess } from "@/core/utils/toast";
import { DataTable, type DataTableColumn } from "@/components/data-table/data-table";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const BILLING_PLANS = [
  { id: "Starter", monthly: 19, yearly: 15, quota: "2,500 AI replies/mo" },
  { id: "Pro", monthly: 49, yearly: 39, quota: "15,000 AI replies/mo", current: true },
  { id: "Biz", monthly: 129, yearly: 99, quota: "60,000 AI replies/mo" },
];

export function BillingView() {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  const [currentPlan, setCurrentPlan] = useState("Pro");
  const [page, setPage] = useState(1);
  const limit = 5;

  const totalPages = Math.max(1, Math.ceil(MOCK_INVOICES.length / limit));
  const paginatedInvoices = MOCK_INVOICES.slice((page - 1) * limit, page * limit);

  const handleCheckout = (planName: string, gateway: "SSLCommerz / MFS" | "International Card") => {
    notifyConfirm(`Checkout ${planName} (${cycle}) via ${gateway}?`, {
      description: "Verified payment webhook will provision plan limits & PDF invoice.",
      confirmLabel: "Proceed",
      onConfirm: () => {
        setCurrentPlan(planName);
        notifySuccess("Plan Updated", `Workspace provisioned on ${planName} (${cycle}).`);
      },
    });
  };

  const columns: DataTableColumn<MockInvoice>[] = [
    { key: "invoiceNo", header: "Invoice #", render: (r) => <span className="font-mono text-xs">{r.invoiceNo}</span> },
    { key: "plan", header: "Plan", render: (r) => r.plan },
    { key: "amount", header: "Amount", render: (r) => r.amount },
    { key: "gateway", header: "Gateway", render: (r) => r.gateway },
    { key: "status", header: "Status", render: (r) => <Badge variant="secondary">{r.status}</Badge> },
    { key: "date", header: "Date", render: (r) => r.date },
    {
      key: "download",
      header: "PDF",
      render: (r) => (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => notifySuccess("Invoice Downloaded", `${r.invoiceNo}.pdf ready.`)}
          aria-label={`Download ${r.invoiceNo}`}
        >
          <Download className="h-4 w-4" />
        </Button>
      ),
    },
  ];

  return (
    <FadeIn className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Subscription &amp; Billing</h1>
          <p className="text-sm text-muted-foreground">
            Manage your OmniAI plan, SSLCommerz / International checkout, and PDF invoices.
          </p>
        </div>
        <div className="inline-flex rounded-lg border bg-muted p-1">
          <button
            type="button"
            onClick={() => setCycle("monthly")}
            className={`rounded-md px-3 py-1 text-xs font-medium ${
              cycle === "monthly" ? "bg-background shadow-sm" : "text-muted-foreground"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setCycle("yearly")}
            className={`rounded-md px-3 py-1 text-xs font-medium ${
              cycle === "yearly" ? "bg-background shadow-sm" : "text-muted-foreground"
            }`}
          >
            Yearly (-20%)
          </button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Current Plan: {currentPlan} ({cycle})</CardTitle>
            <CardDescription>11,240 / 15,000 AI replies used this billing cycle</CardDescription>
          </div>
          <Button variant="outline" onClick={() => notifyInfo("Webhook Truth", "Subscription state syncs via signed Pay Events.")}>
            Sync Billing Status
          </Button>
        </CardHeader>
        <CardContent>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[75%] rounded-full bg-primary" />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {BILLING_PLANS.map((plan) => {
          const price = cycle === "monthly" ? plan.monthly : plan.yearly;
          const isCurrent = plan.id === currentPlan;
          return (
            <Card key={plan.id} className={isCurrent ? "border-primary" : ""}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{plan.id}</CardTitle>
                  {isCurrent && <Badge>Active</Badge>}
                </div>
                <CardDescription>{plan.quota}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold">
                  ${price}
                  <span className="text-xs font-normal text-muted-foreground">/mo</span>
                </div>
                <div className="space-y-2">
                  <Button
                    size="sm"
                    className="w-full gap-1.5"
                    disabled={isCurrent}
                    onClick={() => handleCheckout(plan.id, "SSLCommerz / MFS")}
                  >
                    {isCurrent && <Check className="h-3.5 w-3.5" />}
                    {isCurrent ? "Current Plan" : "Pay via SSLCommerz / MFS"}
                  </Button>
                  {!isCurrent && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full"
                      onClick={() => handleCheckout(plan.id, "International Card")}
                    >
                      Pay via Intl Card
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <DataTable
        columns={columns}
        data={paginatedInvoices}
        rowKey={(r) => r.id}
        pagination={{ page, limit, total: MOCK_INVOICES.length, totalPages, onPageChange: setPage }}
      />
    </FadeIn>
  );
}
