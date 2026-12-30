"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "What happens when the AI is uncertain or a customer asks a sensitive question?",
    a: "OmniAI's Confidence Gate automatically pauses AI replies and escalates the conversation to your Support Agents in the Unified Inbox, ensuring no unverified or fabricated price/stock information is sent.",
  },
  {
    q: "How does Human Agent Takeover work?",
    a: "When an agent clicks Take Ownership, a server-side HUMAN lock is acquired immediately. AI is blocked from replying while the thread is owned or while an agent is composing, and only an authorized user can hand it back to AI.",
  },
  {
    q: "Does OmniAI support Bengali and English?",
    a: "Yes. OmniAI detects intent and responds natively in both Bengali (BN) and English (EN) using your tenant-scoped Knowledge Base and product catalog.",
  },
  {
    q: "Which payment methods are supported for subscriptions?",
    a: "Businesses in Bangladesh can pay via SSLCommerz and MFS (bKash, Nagad, cards), while international teams can use multi-currency card checkout.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Frequently Asked Questions</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Everything you need to know about OmniAI automation, security, and billing.
        </p>
      </div>

      <div className="divide-y rounded-xl border bg-card">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="p-4 sm:p-5">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 text-left font-medium"
              >
                <span className="text-sm sm:text-base">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
