import { Check, X } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const COMPARISON_ROWS = [
  {
    aspect: "Setup & Onboarding Time",
    legacy: "Weeks of manual bot-tree building",
    omniai: "5 minutes via KB & Catalog sync",
  },
  {
    aspect: "Bilingual EN / বাংলা Support",
    legacy: "Broken translations or English-only",
    omniai: "Native EN, BN & Banglish understanding",
  },
  {
    aspect: "Customer Product Photo Search",
    legacy: false,
    omniai: true,
  },
  {
    aspect: "Human Takeover & AI Pause Lock",
    legacy: "Bot often replies over human agents",
    omniai: "Instant server-side HUMAN lock",
  },
  {
    aspect: "Price & Stock Hallucination Guardrail",
    legacy: false,
    omniai: true,
  },
  {
    aspect: "Local (SSLCommerz/MFS) + Global Billing",
    legacy: "USD cards only",
    omniai: "BDT (SSLCommerz/MFS) + Multi-currency",
  },
];

function RenderVal({ val }: { val: string | boolean }) {
  if (typeof val === "boolean") {
    return val ? (
      <Check className="mx-auto h-4 w-4 text-emerald-500" />
    ) : (
      <X className="mx-auto h-4 w-4 text-destructive/70" />
    );
  }
  return <span className="text-xs sm:text-sm">{val}</span>;
}

export function ComparisonSection() {
  return (
    <section className="mx-auto max-w-5xl space-y-6 px-4 py-14 sm:px-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Why Teams Switch from Legacy Helpdesks to OmniAI
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Purpose-built AI-native architecture instead of rigid rule-based chatbots.
        </p>
      </div>

      <div className="glass-panel overflow-x-auto rounded-2xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[200px]">Capability</TableHead>
              <TableHead className="text-center text-muted-foreground">Legacy Helpdesks</TableHead>
              <TableHead className="text-center font-bold text-primary">OmniAI</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {COMPARISON_ROWS.map((row) => (
              <TableRow key={row.aspect}>
                <TableCell className="font-medium">{row.aspect}</TableCell>
                <TableCell className="text-center text-muted-foreground">
                  <RenderVal val={row.legacy} />
                </TableCell>
                <TableCell className="text-center font-medium">
                  <RenderVal val={row.omniai} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
