"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, ShoppingBag, Smartphone, Stethoscope } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface UseCase {
  id: string;
  label: string;
  icon: typeof ShoppingBag;
  headline: string;
  description: string;
  metric: string;
  bullets: string[];
}

const USE_CASES: UseCase[] = [
  {
    id: "ecommerce",
    label: "E-Commerce & D2C",
    icon: ShoppingBag,
    headline: "Turn Instagram & WhatsApp product photos into instant sales",
    description:
      "Customers send screenshots from your feed. OmniAI matches the active SKU, quotes exact price & stock, and escalates custom bulk orders to your team.",
    metric: "81% Automated Resolution",
    bullets: [
      "Vision Match across active catalog only",
      "Zero hallucinated discounts or stock counts",
      "Instant handover for damaged-order refunds",
    ],
  },
  {
    id: "electronics",
    label: "Electronics & Gadgets",
    icon: Smartphone,
    headline: "Answer technical specs & warranty questions in EN and বাংলা",
    description:
      "Sync your product manuals and warranty policies into OmniAI's vector Knowledge Base for accurate, sub-2-second bilingual replies.",
    metric: "3.4x Faster First Response",
    bullets: [
      "Model & spec extraction from photos",
      "Tenant-scoped RAG over warranty policies",
      "Agent internal notes for repair tracking",
    ],
  },
  {
    id: "clinics",
    label: "Clinics & Services",
    icon: Stethoscope,
    headline: "Automate appointment FAQs with strict human escalation",
    description:
      "Handle clinic hours, branch locations, and service pricing automatically—while routing sensitive patient inquiries directly to staff.",
    metric: "100% Sensitive Query Escalation",
    bullets: [
      "Confidence Gate blocks uncertain medical replies",
      "Server-side HUMAN lock during staff takeover",
      "Full activity audit trail for compliance",
    ],
  },
  {
    id: "agencies",
    label: "Multi-Brand Agencies",
    icon: Building2,
    headline: "Isolated workspaces for every client brand",
    description:
      "Manage multiple Meta pages and support teams with strict server-derived tenantId isolation and per-workspace AI usage metering.",
    metric: "Zero Cross-Tenant Leakage",
    bullets: [
      "Role-based access (Admin & Support Agent)",
      "Per-tenant tone, KB & quota limits",
      "Downloadable PDF billing invoices",
    ],
  },
];

export function IndustryUseCases() {
  const [selectedId, setSelectedId] = useState(USE_CASES[0].id);
  const current = USE_CASES.find((u) => u.id === selectedId) ?? USE_CASES[0];
  const Icon = current.icon;

  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6 md:py-20">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Tailored for High-Growth Industries
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          See how teams across commerce and services deploy OmniAI.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {USE_CASES.map((item) => {
          const TabIcon = item.icon;
          const active = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <TabIcon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="glass-panel grid gap-6 rounded-2xl p-6 sm:p-10 md:grid-cols-12 md:items-center"
      >
        <div className="space-y-4 md:col-span-8">
          <Badge variant="secondary">{current.metric}</Badge>
          <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{current.headline}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {current.description}
          </p>
          <ul className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-3">
            {current.bullets.map((b) => (
              <li key={b} className="rounded-lg border bg-background/50 p-3 text-xs font-medium">
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center md:col-span-4">
          <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:h-36 sm:w-36">
            <Icon className="h-14 w-14 sm:h-16 sm:w-16" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
