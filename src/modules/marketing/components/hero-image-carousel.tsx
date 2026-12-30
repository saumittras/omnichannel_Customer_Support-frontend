"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface HeroSlide {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "inbox",
    label: "Unified Inbox",
    caption: "WhatsApp, Messenger & Instagram synced in real time",
    image: "/images/omnichannel-inbox-preview.svg",
    alt: "OmniAI Unified Omnichannel Inbox UI Preview",
  },
  {
    id: "vision",
    label: "Vision Match",
    caption: "Match customer product photos to active catalog items",
    image: "/images/vision-product-match.jpg",
    alt: "OmniAI Visual Product Recognition and Catalog Match",
  },
  {
    id: "takeover",
    label: "Human Takeover",
    caption: "One-click HUMAN lock pauses AI for seamless agent replies",
    image: "/images/team-collaboration-ai.jpg",
    alt: "Human Support Agents Collaborating with OmniAI",
  },
  {
    id: "rag",
    label: "Bilingual RAG",
    caption: "Native English & Bengali answers grounded in your KB",
    image: "/images/bilingual-rag-engine.svg",
    alt: "Bilingual EN and BN RAG Knowledge Base Engine",
  },
  {
    id: "billing",
    label: "Metered Billing",
    caption: "Atomic AI quota tracking with SSLCommerz & Intl checkout",
    image: "/images/billing-quota-metering.svg",
    alt: "OmniAI Subscription Plans and Atomic Quota Metering",
  },
  {
    id: "security",
    label: "Zero-Trust",
    caption: "Server-derived tenantId & AES-encrypted Meta tokens",
    image: "/images/zero-trust-security.svg",
    alt: "OmniAI Zero-Trust Multi-Tenant Security Controls",
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.98,
  }),
};

export function HeroImageCarousel() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % HERO_SLIDES.length, 1]);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goTo = (targetIdx: number) => {
    setSlide(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45) {
      setSlide(([prev]) => [(prev + 1) % HERO_SLIDES.length, 1]);
    } else if (info.offset.x > 45) {
      setSlide(([prev]) => [(prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length, -1]);
    }
  };

  const current = HERO_SLIDES[index];

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="glass-panel relative aspect-[16/10] w-full overflow-hidden rounded-2xl p-2">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            className="relative h-full w-full cursor-grab overflow-hidden rounded-xl active:cursor-grabbing"
          >
            <Image
              src={current.image}
              alt={current.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-primary/90 text-primary-foreground">{current.label}</Badge>
                <span className="text-xs font-medium text-white/90 sm:text-sm">{current.caption}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Interactive Slide Markers */}
      <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Hero showcase slides">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === index;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`View ${slide.label}`}
              onClick={() => goTo(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                active
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/35 hover:bg-muted-foreground/65"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
