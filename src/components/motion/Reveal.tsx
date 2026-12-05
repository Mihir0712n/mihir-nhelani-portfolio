"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  y = 20,
  className,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: prefersReduced ? 0.25 : duration,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.75,
  className,
}: MaskedRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { y: "105%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: prefersReduced ? 0.25 : duration,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface HairlineRuleProps {
  className?: string;
  delay?: number;
  dark?: boolean;
}

export function HairlineRule({
  className = "",
  delay = 0,
  dark = false,
}: HairlineRuleProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReduced ? 0.2 : 0.85,
        delay,
        ease: EDITORIAL_EASE,
      }}
      style={{ originX: 0 }}
      className={`h-px w-full ${
        dark ? "bg-rule-dark" : "bg-rule"
      } ${className}`}
    />
  );
}
