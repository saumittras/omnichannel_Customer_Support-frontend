import type { Metadata } from "next";
import { UnifiedInboxView } from "@/modules/inbox/components/unified-inbox-view";

export const metadata: Metadata = {
  title: "Unified Inbox",
  description: "Manage WhatsApp, Messenger, and Instagram conversations with AI & Human Takeover.",
};

export default function InboxPage() {
  return <UnifiedInboxView />;
}
