import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Button } from "@/components/ui/button";
import { HeroImageCarousel } from "@/modules/marketing/components/hero-image-carousel";
import { SocialProofBar } from "@/modules/marketing/components/social-proof-bar";
import { LiveAiPlayground } from "@/modules/marketing/components/live-ai-playground";
import { FeatureSlider } from "@/modules/marketing/components/feature-slider";
import { CapabilitiesBento } from "@/modules/marketing/components/capabilities-bento";
import { IndustryUseCases } from "@/modules/marketing/components/industry-use-cases";
import { ComparisonSection } from "@/modules/marketing/components/comparison-section";
import { RoiCalculator } from "@/modules/marketing/components/roi-calculator";
import { TestimonialsSection } from "@/modules/marketing/components/testimonials-section";
import { SecurityGuardrails } from "@/modules/marketing/components/security-guardrails";
import { FaqSection } from "@/modules/marketing/components/faq-section";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Resolve 78%+ of WhatsApp, Messenger & Instagram support automatically with OmniAI's bilingual RAG, visual product matching, and instant human takeover.",
};

export default function HomePage() {
  return (
    <main>
      {/* 1. Outcome-Led Hero + Auto-Playing 6-Slide Product Carousel */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-muted/30 via-background to-background">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 md:py-16">
          <FadeIn className="space-y-5 md:col-span-6">
            <span className="glass-card inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              AI + Human Omnichannel Customer Service
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Resolve 78%+ of Customer Support Across WhatsApp, Messenger &amp; IG
            </h1>
            <p className="text-base text-muted-foreground sm:text-lg">
              Trained on your approved catalog and knowledge base. Understands English &amp; Bengali,
              matches product photos, and hands off to human agents in one click.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Link href="/register">
                <Button size="lg" className="w-full gap-2 sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Book a Demo
                </Button>
              </Link>
            </div>
            <p className="text-xs text-muted-foreground">
              5-minute setup &bull; No credit card required &bull; Zero-trust tenant isolation
            </p>
          </FadeIn>

          <div className="md:col-span-6">
            <HeroImageCarousel />
          </div>
        </div>
      </section>

      {/* 2. Social Proof & Authority Metrics */}
      <SocialProofBar />

      {/* 3. Interactive Live AI Sandbox Playground */}
      <LiveAiPlayground />

      {/* 4. Slideable Framer Motion End-to-End Workflow Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <FeatureSlider />
      </section>

      {/* 5. Capabilities Bento Grid */}
      <CapabilitiesBento />

      {/* 6. Industry Use-Case Tabs */}
      <IndustryUseCases />

      {/* 7. Legacy Helpdesks vs OmniAI Comparison */}
      <ComparisonSection />

      {/* 8. Interactive ROI Calculator */}
      <RoiCalculator />

      {/* 9. Customer Testimonials */}
      <TestimonialsSection />

      {/* 10. Zero-Trust Security & Guardrails */}
      <SecurityGuardrails />

      {/* 11. FAQ Accordion */}
      <FaqSection />

      {/* 12. Bottom-of-Funnel Conversion CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6">
        <div className="rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground shadow-lg sm:px-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            Stop drowning in repetitive support tickets.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm opacity-90 sm:text-base">
            Deploy your bilingual OmniAI agent in 5 minutes across WhatsApp, Messenger, and Instagram.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register">
              <Button size="lg" variant="secondary" className="w-full gap-2 sm:w-auto">
                Create Free Workspace
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button
                size="lg"
                variant="outline"
                className="w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
              >
                Compare Plans
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
