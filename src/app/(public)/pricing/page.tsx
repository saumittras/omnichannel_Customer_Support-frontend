import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/motion-primitives";
import { PricingSection } from "@/modules/marketing/components/pricing-section";
import { PricingComparison } from "@/modules/marketing/components/pricing-comparison";
import { FaqSection } from "@/modules/marketing/components/faq-section";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent Starter, Pro, and Biz plans for OmniAI with monthly or yearly billing.",
};

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 md:py-20">
      <FadeIn className="mx-auto max-w-2xl space-y-3 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Simple, Transparent Pricing</h1>
        <p className="text-base text-muted-foreground sm:text-lg">
          Scale your WhatsApp, Messenger, and Instagram support with predictable monthly AI quotas.
        </p>
      </FadeIn>
      <PricingSection />
      <PricingComparison />
      <FaqSection />
    </main>
  );
}
