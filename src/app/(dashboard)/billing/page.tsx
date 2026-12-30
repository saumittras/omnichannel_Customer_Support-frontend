import type { Metadata } from "next";
import { BillingView } from "@/modules/billing/components/billing-view";

export const metadata: Metadata = {
  title: "Billing & Plans",
  description: "Manage OmniAI subscriptions, SSLCommerz/MFS checkout, and PDF invoices.",
};

export default function BillingPage() {
  return <BillingView />;
}
