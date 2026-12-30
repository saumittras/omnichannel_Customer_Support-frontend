import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, Lock, Zap } from "lucide-react";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SecurityGuardrails } from "@/modules/marketing/components/security-guardrails";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how OmniAI helps modern businesses unify WhatsApp, Messenger, and Instagram customer support with zero-trust multi-tenant AI.",
};

const PILLARS = [
  {
    icon: Zap,
    title: "Built for Speed & Accuracy",
    description:
      "Fast webhook ingestion, BullMQ async workers, and RAG grounded strictly in your approved catalog and knowledge base.",
  },
  {
    icon: Lock,
    title: "Zero-Trust Multi-Tenancy",
    description:
      "Every record, vector embedding, and Socket.IO event is isolated by server-derived tenantId with AES-encrypted tokens.",
  },
  {
    icon: Globe2,
    title: "Local & Global Ready",
    description:
      "Native Bengali (BN) and English (EN) AI understanding, plus SSLCommerz/MFS and international billing support.",
  },
];

export default function AboutPage() {
  return (
    <main className="space-y-14 py-12 md:py-20">
      <section className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <FadeIn className="space-y-4 md:col-span-6">
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Reimagining Omnichannel Support with Safe AI
            </h1>
            <p className="text-base text-muted-foreground sm:text-lg">
              OmniAI was engineered to solve the chaos of multi-channel commerce support—combining accurate
              bilingual AI, visual product recognition, and seamless human agent takeover in one platform.
            </p>
            <div className="pt-2">
              <Link href="/register">
                <Button className="gap-2">
                  Start Your Workspace
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="md:col-span-6">
            <div className="glass-panel relative aspect-[16/10] w-full overflow-hidden rounded-2xl p-2">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/team-collaboration-ai.jpg"
                  alt="Human support agents collaborating with OmniAI"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={idx * 0.06}>
                <Card className="glass-card h-full">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </CardContent>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <SecurityGuardrails />
    </main>
  );
}
