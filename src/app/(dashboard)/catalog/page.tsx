import type { Metadata } from "next";
import { CatalogView } from "@/modules/catalog/components/catalog-view";

export const metadata: Metadata = {
  title: "Product Catalog",
  description: "Manage active products, pricing, and stock for OmniAI Vision Match and RAG.",
};

export default function CatalogPage() {
  return <CatalogView />;
}
