import { Bot, Eye, Lock, MessageSquareCheck, ShieldAlert, Zap } from "lucide-react";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const BENTO_ITEMS = [
  {
    icon: Bot,
    title: "Bilingual RAG Engine (EN / BN)",
    description:
      "Understands customer intent in English, Bengali, and Banglish—retrieving answers strictly from your tenant-scoped vector knowledge base.",
    span: "md:col-span-2",
  },
  {
    icon: Eye,
    title: "Visual Catalog Match",
    description:
      "Customers send a screenshot or product photo; Vision AI extracts brand/model and returns exact active price, stock, and URL.",
    span: "md:col-span-1",
  },
  {
    icon: MessageSquareCheck,
    title: "Instant Human Takeover",
    description:
      "One click sets a server-side HUMAN lock, pausing AI immediately while your agent replies and adds internal notes.",
    span: "md:col-span-1",
  },
  {
    icon: ShieldAlert,
    title: "Zero Price/Stock Fabrication",
    description:
      "Confidence gate and strict prompt guardrails ensure uncertain or sensitive queries escalate to human agents instead of guessing.",
    span: "md:col-span-2",
  },
  {
    icon: Zap,
    title: "Fast Webhook Ack + BullMQ",
    description:
      "Meta webhooks are HMAC-verified, deduplicated by idempotency keys, acknowledged in milliseconds, and processed reliably in queues.",
    span: "md:col-span-1",
  },
  {
    icon: Lock,
    title: "Atomic AI Quota Metering",
    description:
      "Pre-check monthly plan allowances atomically in Redis so tenants never suffer surprise overages.",
    span: "md:col-span-2",
  },
];

export function CapabilitiesBento() {
  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Built for Human + AI Customer Service
        </h2>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Every component is engineered for accuracy, sub-second realtime sync, and strict tenant isolation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {BENTO_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <FadeIn key={item.title} delay={idx * 0.04} className={item.span}>
              <Card className="glass-card h-full">
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
