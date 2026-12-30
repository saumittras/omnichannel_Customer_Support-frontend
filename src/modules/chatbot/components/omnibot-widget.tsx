"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { createTtlCache } from "@/core/cache/memory-cache";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface BotActionLink {
  readonly label: string;
  readonly href: string;
}

interface BotMessage {
  readonly id: string;
  readonly sender: "BOT" | "USER";
  readonly text: string;
  readonly actionLink?: BotActionLink;
}

type BotReplyPayload = Omit<BotMessage, "id" | "sender">;

const replyCache = createTtlCache<string, BotReplyPayload>({
  maxEntries: 50,
  ttlMs: 10 * 60 * 1000,
});

const QUICK_PROMPTS: readonly string[] = [
  "Pricing plans?",
  "How does Vision Match work?",
  "বাংলায় সাপোর্ট আছে?",
  "Try Demo Dashboard",
];

function getOmniBotReply(query: string): BotReplyPayload {
  const normalized = query.trim().toLowerCase();
  const cached = replyCache.get(normalized);
  if (cached) return cached;

  let reply: BotReplyPayload;
  if (normalized.includes("price") || normalized.includes("pricing") || normalized.includes("plan") || normalized.includes("দাম") || normalized.includes("খরচ")) {
    reply = {
      text: "OmniAI offers Starter ($19/mo), Pro ($49/mo), and Biz ($129/mo) plans with 20% off on yearly billing. We support SSLCommerz/MFS (bKash, Nagad) and international cards.",
      actionLink: { label: "View Pricing", href: "/pricing" },
    };
  } else if (normalized.includes("vision") || normalized.includes("photo") || normalized.includes("image") || normalized.includes("ছবি")) {
    reply = {
      text: "With Vision Match, customers can send a product photo on WhatsApp, Messenger, or Instagram. OmniAI extracts the product details and matches active catalog SKUs with exact price & stock.",
      actionLink: { label: "Explore Features", href: "/#features" },
    };
  } else if (normalized.includes("বাংলা") || normalized.includes("bangla") || normalized.includes("bengali") || normalized.includes("bn")) {
    reply = {
      text: "হ্যাঁ! OmniAI বাংলা, ইংরেজি এবং Banglish—তিনভাবেই কাস্টমারের প্রশ্ন বুঝতে পারে এবং আপনার Knowledge Base ও Catalog থেকে নির্ভুল উত্তর দেয়।",
      actionLink: { label: "Try Demo Inbox", href: "/login" },
    };
  } else if (normalized.includes("demo") || normalized.includes("login") || normalized.includes("dashboard") || normalized.includes("inbox")) {
    reply = {
      text: "You can test the full Unified Inbox, Catalog, Knowledge Base, and RBAC roles right now using our 1-click Demo Login buttons (Admin, Agent, Super Admin).",
      actionLink: { label: "Open Demo Login", href: "/login" },
    };
  } else if (normalized.includes("contact") || normalized.includes("sales") || normalized.includes("help") || normalized.includes("যোগাযোগ")) {
    reply = {
      text: "Need custom onboarding for WhatsApp Business API or enterprise limits? Reach out to our team anytime.",
      actionLink: { label: "Contact Us", href: "/contact" },
    };
  } else {
    reply = {
      text: "I'm OmniBot, your OmniAI guide! Ask me about pricing, Bengali/English AI support, Vision Match, Human Takeover, or try our live Demo Dashboard.",
      actionLink: { label: "Go to Demo Login", href: "/login" },
    };
  }

  replyCache.set(normalized, reply);
  return reply;
}

export function OmniBotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const msgCounterRef = useRef(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<BotMessage[]>([
    {
      id: "welcome",
      sender: "BOT",
      text: "Hi! I'm OmniBot 👋 Ask me anything about OmniAI, pricing, Bengali AI support, or how to explore the demo dashboard.",
    },
  ]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const seq = msgCounterRef.current++;
    const userMsg: BotMessage = {
      id: `u-${seq}`,
      sender: "USER",
      text: trimmed,
    };

    const reply = getOmniBotReply(trimmed);
    const botMsg: BotMessage = {
      id: `b-${seq}`,
      sender: "BOT",
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel mb-3 flex h-[460px] w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-2xl shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b bg-primary px-4 py-3 text-primary-foreground">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/15">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold">OmniBot</span>
                    <Badge variant="secondary" className="h-4 px-1.5 text-[10px]">
                      AI Agent
                    </Badge>
                  </div>
                  <p className="text-[11px] opacity-85">Online &bull; EN / বাংলা</p>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/15"
                aria-label="Close OmniBot"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "USER" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                      msg.sender === "USER"
                        ? "rounded-tr-sm bg-primary text-primary-foreground"
                        : "rounded-tl-sm border bg-card text-card-foreground"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.actionLink && (
                      <Link
                        href={msg.actionLink.href}
                        onClick={() => setIsOpen(false)}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary underline underline-offset-4"
                      >
                        <Sparkles className="h-3 w-3" />
                        {msg.actionLink.label}
                      </Link>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5 border-t bg-muted/30 px-3 py-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuery(prompt)}
                  className="rounded-full border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuery(input);
              }}
              className="flex items-center gap-2 border-t bg-background/80 p-3"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask OmniBot (EN / বাংলা)..."
                aria-label="Ask OmniBot"
                className="h-9 text-xs sm:text-sm"
              />
              <Button type="submit" size="icon" className="h-9 w-9 shrink-0" aria-label="Send message">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle OmniBot AI Assistant"
        className="ml-auto flex h-13 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-xl transition-shadow hover:shadow-2xl"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden sm:inline">{isOpen ? "Close" : "OmniBot"}</span>
      </motion.button>
    </div>
  );
}
