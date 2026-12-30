import { KeyRound, ShieldCheck, ServerCrash, Database } from "lucide-react";
import { FadeIn } from "@/components/motion/motion-primitives";

const SECURITY_CONTROLS = [
  {
    icon: Database,
    title: "Server-Derived tenantId",
    description: "Every query, vector search, and Socket.IO room is scoped by server-verified tenantId.",
  },
  {
    icon: KeyRound,
    title: "AES Encrypted Secrets",
    description: "Meta page tokens and channel credentials are encrypted at rest with AES.",
  },
  {
    icon: ShieldCheck,
    title: "Zero LLM Data Leakage",
    description: "Your catalog and customer conversations are never used to train public AI models.",
  },
  {
    icon: ServerCrash,
    title: "Signed Webhook Truth",
    description: "HMAC signature checks + idempotency keys protect every Meta and payment event.",
  },
];

export function SecurityGuardrails() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <div className="glass-panel rounded-2xl p-6 sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Zero-Trust Architecture
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Enterprise Security &amp; AI Guardrails Built In
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Designed from day one for multi-tenant SaaS compliance, data isolation, and safe AI automation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_CONTROLS.map((ctrl, idx) => {
            const Icon = ctrl.icon;
            return (
              <FadeIn key={ctrl.title} delay={idx * 0.05} className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{ctrl.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{ctrl.description}</p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
