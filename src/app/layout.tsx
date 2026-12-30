import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/core/providers/app-providers";
import { OmniBotWidget } from "@/modules/chatbot/components/omnibot-widget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "OmniAI — Multi-Tenant AI Omnichannel Customer Support",
    template: "%s | OmniAI",
  },
  description:
    "AI-powered omnichannel customer support SaaS for WhatsApp, Facebook Messenger, and Instagram Direct Messages with human takeover and visual product search.",
  openGraph: {
    title: "OmniAI — Omnichannel AI Customer Support",
    description:
      "Automate WhatsApp, Messenger & Instagram support with bilingual RAG, visual product matching, and instant human takeover.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OmniAI — Omnichannel AI Customer Support",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <AppProviders>
          {children}
          <OmniBotWidget />
        </AppProviders>
      </body>
    </html>
  );
}
