import type { Metadata } from "next";
import { KnowledgeBaseView } from "@/modules/knowledge-base/components/knowledge-base-view";

export const metadata: Metadata = {
  title: "Knowledge Base",
  description: "Manage approved FAQs and policies for OmniAI vector search.",
};

export default function KnowledgeBasePage() {
  return <KnowledgeBaseView />;
}
