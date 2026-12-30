"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface PlanTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  popular?: boolean;
  features: string[];
}

const PLANS: PlanTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For growing online shops automating WhatsApp or Messenger.",
    monthlyPrice: 19,
    yearlyPrice: 15,
    features: [
      "1 Connected Meta Channel",
      "2 Support Agent Seats",
      "2,500 AI Replies / month",
      "Bilingual EN / BN Support",
      "Standard Unified Inbox",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "Full omnichannel AI + Vision Match for scaling e-commerce brands.",
    monthlyPrice: 49,
    yearlyPrice: 39,
    popular: true,
    features: [
      "3 Meta Channels (WA, FB, IG)",
      "10 Support Agent Seats",
      "15,000 AI Replies / month",
      "Visual Product Photo Matching",
      "Vector Knowledge Base + Takeover",
    ],
  },
  {
    id: "biz",
    name: "Biz",
    description: "High-volume automation with custom limits and priority SLA.",
    monthlyPrice: 129,
    yearlyPrice: 99,
    features: [
      "Unlimited Meta Channels",
      "Unlimited Support Agents",
      "60,000 AI Replies / month",
      "Priority Queue & Dedicated Support",
      "Audit Logs & Custom Tone Guardrails",
    ],
  },
];

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="space-y-10">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="inline-flex items-center rounded-lg border bg-muted p-1">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
              billing === "monthly" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={`flex items-center gap-1.5 rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
              billing === "yearly" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            Yearly
            <Badge variant="secondary" className="text-[10px]">
              Save 20%
            </Badge>
          </button>
        </div>
        <p className="text-xs text-muted-foreground">
          Supports Bangladesh SSLCommerz / MFS &amp; International multi-currency checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PLANS.map((plan, idx) => {
          const price = billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
          return (
            <FadeIn key={plan.id} delay={idx * 0.06}>
              <Card className={`glass-card flex h-full flex-col ${plan.popular ? "border-primary/60 shadow-lg" : ""}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{plan.name}</CardTitle>
                    {plan.popular && <Badge>Most Popular</Badge>}
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <div>
                    <span className="text-4xl font-bold">${price}</span>
                    <span className="text-sm text-muted-foreground"> / month</span>
                  </div>
                  <ul className="space-y-2.5 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href="/register" className="w-full">
                    <Button variant={plan.popular ? "default" : "outline"} className="w-full">
                      Choose {plan.name}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </div>
  );
}
