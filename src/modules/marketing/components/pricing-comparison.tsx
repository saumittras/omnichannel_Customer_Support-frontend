import { Check, Minus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  pro: string | boolean;
  biz: string | boolean;
}

const ROWS: ComparisonRow[] = [
  { feature: "Connected Meta Channels", starter: "1", pro: "3 (WA, FB, IG)", biz: "Unlimited" },
  { feature: "Support Agent Seats", starter: "2", pro: "10", biz: "Unlimited" },
  { feature: "Monthly AI Replies", starter: "2,500", pro: "15,000", biz: "60,000" },
  { feature: "Bilingual EN / BN RAG", starter: true, pro: true, biz: true },
  { feature: "Visual Product Photo Match", starter: false, pro: true, biz: true },
  { feature: "Human Takeover & Internal Notes", starter: true, pro: true, biz: true },
  { feature: "Socket.IO Realtime Presence", starter: true, pro: true, biz: true },
  { feature: "Audit Logs & Custom Guardrails", starter: false, pro: false, biz: true },
  { feature: "SSLCommerz / MFS & Intl Billing", starter: true, pro: true, biz: true },
];

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="mx-auto h-4 w-4 text-primary" aria-label="Included" />
    ) : (
      <Minus className="mx-auto h-4 w-4 text-muted-foreground/40" aria-label="Not included" />
    );
  }
  return <span className="text-sm font-medium">{value}</span>;
}

export function PricingComparison() {
  return (
    <section className="space-y-6 pt-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight">Compare Plan Capabilities</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Every tier includes server-side tenant isolation and encrypted Meta channel tokens.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[220px]">Feature</TableHead>
              <TableHead className="text-center">Starter</TableHead>
              <TableHead className="text-center">Pro</TableHead>
              <TableHead className="text-center">Biz</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((row) => (
              <TableRow key={row.feature}>
                <TableCell className="font-medium">{row.feature}</TableCell>
                <TableCell className="text-center"><CellValue value={row.starter} /></TableCell>
                <TableCell className="text-center"><CellValue value={row.pro} /></TableCell>
                <TableCell className="text-center"><CellValue value={row.biz} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
