import type { Metadata } from "next";
import { AiSettingsView } from "@/modules/ai-settings/components/ai-settings-view";

export const metadata: Metadata = {
  title: "AI Settings",
  description: "Configure OmniAI bilingual tone, confidence gate, and monthly AI quota.",
};

export default function AiSettingsPage() {
  return <AiSettingsView />;
}
