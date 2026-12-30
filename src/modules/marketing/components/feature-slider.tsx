"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SlideItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

const SLIDES: SlideItem[] = [
  {
    id: "omnichannel",
    badge: "Step 1 • Ingestion",
    title: "Unified WhatsApp, Messenger & Instagram Inbox",
    description:
      "Every customer message is verified via Meta HMAC, deduplicated with idempotency keys, and synced in real time via Socket.IO.",
    highlights: ["WhatsApp Business Platform", "Facebook Messenger Pages", "Instagram Direct Messages"],
    image: "/images/omnichannel-inbox-preview.svg",
    imageAlt: "OmniAI Unified Omnichannel Inbox UI Preview",
  },
  {
    id: "vision-rag",
    badge: "Step 2 • AI & Vision",
    title: "Bilingual RAG (EN/BN) & Visual Product Match",
    description:
      "Customers can send text in English or Bengali—or upload a product photo. OmniAI matches active catalog items and never fabricates price or stock.",
    highlights: ["Tenant-Scoped Vector KB", "Active Catalog Vision Match", "Zero Price/Stock Hallucination"],
    image: "/images/vision-product-match.jpg",
    imageAlt: "OmniAI Visual Product Recognition and Catalog Match",
  },
  {
    id: "takeover",
    badge: "Step 3 • Human Takeover",
    title: "Instant Ownership Lock & AI Pause",
    description:
      "Agents can take over any thread in one click. Server-side locks immediately block AI replies while an agent owns or composes in a thread.",
    highlights: ["Server-Side HUMAN Lock", "Live Typing & Presence", "Audited Handback to AI"],
    image: "/images/team-collaboration-ai.jpg",
    imageAlt: "Human Agents Collaborating with OmniAI Assistant",
  },
  {
    id: "billing",
    badge: "Step 4 • Metering & Billing",
    title: "Atomic AI Quota & Local + Global Billing",
    description:
      "Enforce monthly AI allowances atomically and accept payments via SSLCommerz / MFS in Bangladesh or international multi-currency gateways.",
    highlights: ["Starter / Pro / Biz Plans", "SSLCommerz & MFS Ready", "Downloadable PDF Invoices"],
    image: "/images/omnichannel-inbox-preview.svg",
    imageAlt: "OmniAI Subscription and Usage Metering Preview",
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 120 : -120,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -120 : 120,
    opacity: 0,
  }),
};

export function FeatureSlider() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);

  const paginate = (newDir: number) => {
    setSlide(([prev]) => {
      const next = (prev + newDir + SLIDES.length) % SLIDES.length;
      return [next, newDir];
    });
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50) paginate(1);
    else if (info.offset.x > 50) paginate(-1);
  };

  const current = SLIDES[index];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            How OmniAI Works End-to-End
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Swipe or click through the interactive workflow stages.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous slide"
            onClick={() => paginate(-1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next slide"
            onClick={() => paginate(1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="glass-panel relative overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="cursor-grab active:cursor-grabbing"
          >
            <div className="grid gap-6 p-6 sm:p-10 md:grid-cols-12 md:items-center">
              <div className="space-y-4 md:col-span-6">
                <Badge variant="secondary">{current.badge}</Badge>
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{current.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {current.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {current.highlights.map((item) => (
                    <Badge key={item} variant="outline" className="font-normal">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="md:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/20 shadow-md">
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-2">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setSlide([idx, idx > index ? 1 : -1])}
            className={`h-2 rounded-full transition-all ${
              idx === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
