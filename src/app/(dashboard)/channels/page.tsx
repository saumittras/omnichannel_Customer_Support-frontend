import type { Metadata } from "next";
import { ChannelsView } from "@/modules/channels/components/channels-view";

export const metadata: Metadata = {
  title: "Channels",
  description: "Connect and monitor WhatsApp Business, Facebook Messenger, and Instagram DM channels.",
};

export default function ChannelsPage() {
  return <ChannelsView />;
}
