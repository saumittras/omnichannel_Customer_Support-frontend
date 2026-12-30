"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const smoothEase = [0.22, 1, 0.36, 1] as const;

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function FadeIn({ children, className, delay = 0, yOffset = 8 }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay, ease: smoothEase }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface SlidePanelProps {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right";
}

export function SlidePanel({ children, className, direction = "right" }: SlidePanelProps) {
  const xOffset = direction === "right" ? 16 : -16;
  return (
    <motion.div
      initial={{ opacity: 0, x: xOffset }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: xOffset }}
      transition={{ duration: 0.24, ease: smoothEase }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedListItemProps {
  children: ReactNode;
  className?: string;
  index?: number;
}

export function AnimatedListItem({ children, className, index = 0 }: AnimatedListItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2, delay: Math.min(index * 0.03, 0.24), ease: smoothEase }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
