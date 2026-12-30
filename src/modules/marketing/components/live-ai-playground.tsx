"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, CheckCircle2, ImageIcon, Send, ShieldAlert, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type DemoChannel = "WHATSAPP" | "MESSENGER" | "INSTAGRAM";

interface DemoScenario {
  id: string;
  label: string;
  channel: DemoChannel;
  customerMsg: string;
  aiReply: string;
  confidence: string;
  mode: "AI" | "HUMAN";
  productCard?: { name: string; price: string; stock: string };
}

const SCENARIOS: DemoScenario[] = [
  {
    id: "bn-price",
    label: "বাংলা (Bangla Price)",
    channel: "WHATSAPP",
    customerMsg: "ভাইয়া, AirMax Pro Sneaker-টার দাম কত আর M-সাইজ স্টকে আছে?",
    aiReply:
      "জি, AirMax Pro Sneaker বর্তমানে স্টকে আছে (১২টি পিস)। দাম ৳৪,২৫০। অর্ডার কনফার্ম করতে আপনার নাম ও ঠিকানা দিন।",
    confidence: "98% Confidence • KB + Active Catalog",
    mode: "AI",
    productCard: { name: "AirMax Pro Sneaker", price: "৳4,250", stock: "In Stock (12)" },
  },
  {
    id: "vision-ig",
    label: "Photo Match (IG)",
    channel: "INSTAGRAM",
    customerMsg: "[Sent Product Photo] Do you have this exact jacket in Black?",
    aiReply:
      "Matched from your photo: Urban Tech Bomber Jacket (Black). Price: $68.00 — In Stock (8 units). Would you like the checkout link?",
    confidence: "95% Vision Match • Active Catalog",
    mode: "AI",
    productCard: { name: "Urban Tech Bomber Jacket", price: "$68.00", stock: "In Stock (8)" },
  },
  {
    id: "refund-escalate",
    label: "Human Takeover",
    channel: "MESSENGER",
    customerMsg: "My order #4921 arrived damaged. I need an urgent refund!",
    aiReply:
      "Confidence Gate triggered: Sensitive refund request escalated to Support Agent. Thread locked to HUMAN mode.",
    confidence: "Escalated • Server HUMAN Lock Active",
    mode: "HUMAN",
  },
];

export function LiveAiPlayground() {
  const [active, setActive] = useState<DemoScenario>(SCENARIOS[0]);
  const [customInput, setCustomInput] = useState("");
  const [customReply, setCustomReply] = useState<string | null>(null);

  const handleSelectScenario = (scenario: DemoScenario) => {
    setActive(scenario);
    setCustomReply(null);
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    setCustomReply(
      `OmniAI (${active.channel}): Checked your tenant Knowledge Base & Active Catalog for "${customInput.trim()}". Ready to respond in < 1.8s with zero fabricated pricing.`
    );
    setCustomInput("");
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <div className="mb-8 text-center">
        <Badge variant="outline" className="mb-3">
          Interactive Sandbox
        </Badge>
        <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
          Test OmniAI Before You Sign Up
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Try real customer scenarios across WhatsApp, Messenger, and Instagram—including Bengali queries,
          photo matching, and automatic Human Takeover.
        </p>
      </div>

      <div className="glass-panel mx-auto max-w-4xl overflow-hidden rounded-2xl">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/40 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap gap-2">
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectScenario(s)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active.id === s.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-background/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <Badge variant={active.mode === "AI" ? "secondary" : "destructive"} className="gap-1">
            {active.mode === "AI" ? (
              <>
                <Bot className="h-3 w-3" /> Mode: AI
              </>
            ) : (
              <>
                <UserCheck className="h-3 w-3" /> Mode: HUMAN LOCK
              </>
            )}
          </Badge>
        </div>

        {/* Chat Stream */}
        <div className="space-y-4 p-5 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id + (customReply || "")}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              {/* Customer Bubble */}
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm border bg-muted/60 px-4 py-3 text-sm">
                  <div className="mb-1 flex items-center gap-2 text-[11px] font-semibold text-muted-foreground">
                    <span>{active.channel} CUSTOMER</span>
                    {active.id === "vision-ig" && <ImageIcon className="h-3 w-3 text-primary" />}
                  </div>
                  <p>{active.customerMsg}</p>
                </div>
              </div>

              {/* AI / System Reply Bubble */}
              <div className="flex justify-end">
                <div
                  className={`max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-3 text-sm ${
                    active.mode === "HUMAN"
                      ? "border border-amber-500/40 bg-amber-500/10 text-foreground"
                      : "bg-primary text-primary-foreground"
                  }`}
                >
                  <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold opacity-85">
                    {active.mode === "HUMAN" ? (
                      <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    )}
                    <span>{active.confidence}</span>
                  </div>
                  <p>{customReply ?? active.aiReply}</p>
                </div>
              </div>

              {/* Matched Product Card */}
              {active.productCard && !customReply && (
                <div className="flex justify-end">
                  <div className="glass-card flex items-center gap-4 rounded-xl px-4 py-2.5 text-xs">
                    <div>
                      <p className="font-semibold text-foreground">{active.productCard.name}</p>
                      <p className="text-muted-foreground">{active.productCard.stock}</p>
                    </div>
                    <Badge variant="secondary" className="font-bold">
                      {active.productCard.price}
                    </Badge>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Interactive Prompt Input */}
          <form onSubmit={handleSendCustom} className="flex gap-2 pt-2">
            <Input
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Try typing a customer question (EN or বাংলা)..."
              aria-label="Test customer message"
            />
            <Button type="submit" size="icon" aria-label="Send test message">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
