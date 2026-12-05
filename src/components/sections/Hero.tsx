"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EDITORIAL_EASE, MaskedReveal } from "@/components/motion/Reveal";
import type { HeroConfig } from "@/types/portfolio";

interface HeroProps {
  data: HeroConfig;
}

export function Hero({ data }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex items-center overflow-x-clip border-b border-rule bg-canvas py-10 sm:py-12 md:py-16 lg:min-h-[calc(100svh-5rem)] lg:py-14"
    >
      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-9 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Column: Status, 3-Line Heading, Intro & CTAs */}
          <div className="min-w-0 md:col-span-7">
            {/* Subtle Availability Status */}
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="mb-5 inline-flex max-w-full items-center gap-2 border border-rule bg-surface px-3 py-1.5 sm:mb-7 sm:gap-2.5 sm:px-3.5"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                {data.isAvailable && !prefersReduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-ink sm:text-[11px] sm:tracking-[0.14em]">
                {data.availabilityText}
              </span>
            </motion.div>

            {/* Exactly Three-Line Controlled Editorial Heading */}
            <h1 className="text-[clamp(1.32rem,5vw,1.95rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[clamp(1.62rem,2.95vw,3.15rem)]">
              <MaskedReveal delay={0.05}>
                <span className="block whitespace-nowrap">
                  {data.headlineLine1}
                </span>
              </MaskedReveal>
              <MaskedReveal delay={0.13}>
                <span className="block whitespace-nowrap text-accent">
                  {data.headlineLine2}
                </span>
              </MaskedReveal>
              <MaskedReveal delay={0.21}>
                <span className="block whitespace-nowrap">
                  {data.headlineLine3}
                </span>
              </MaskedReveal>
            </h1>

            {/* Introduction Paragraph */}
            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                ease: EDITORIAL_EASE,
              }}
              className="mt-5 max-w-[33rem] text-[0.95rem] leading-[1.7] text-muted sm:mt-7 sm:text-[1.0625rem]"
            >
              {data.introduction}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.38,
                ease: EDITORIAL_EASE,
              }}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4"
            >
              <a
                href={data.primaryCta.href}
                className="group inline-flex items-center gap-2.5 border border-ink bg-ink px-4 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-canvas transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent sm:gap-3 sm:px-5 sm:py-3.5 sm:text-xs sm:tracking-[0.16em] lg:px-6"
              >
                <span>{data.primaryCta.label}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4" />
              </a>

              <a
                href={data.secondaryCta.href}
                className="group inline-flex items-center gap-2 border border-ink/25 bg-canvas px-4 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink sm:gap-2.5 sm:px-5 sm:py-3.5 sm:text-xs sm:tracking-[0.16em] lg:px-6"
              >
                <span>{data.secondaryCta.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink sm:h-4 sm:w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Prominent Portrait Frame */}
          <div className="flex justify-center md:col-span-5 md:justify-end">
            <motion.figure
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 20, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.75,
                delay: 0.18,
                ease: EDITORIAL_EASE,
              }}
              className="w-full max-w-[340px] border border-rule bg-surface p-2.5 sm:max-w-[360px] sm:p-3 md:max-w-[330px] lg:max-w-[385px] xl:max-w-[410px]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-obsidian">
                <motion.div
                  style={prefersReduced ? undefined : { y: imageY }}
                  className="h-full w-full"
                >
                  <Image
                    src={data.profileImage.src}
                    alt={data.profileImage.alt}
                    width={data.profileImage.width}
                    height={data.profileImage.height}
                    priority
                    sizes="(max-width: 767px) 340px, (max-width: 1023px) 330px, 410px"
                    className="h-full w-full object-cover object-top"
                  />
                </motion.div>
              </div>
              {data.profileImage.caption && (
                <figcaption className="mt-2.5 flex items-center justify-between gap-2 border-t border-rule pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted lg:text-[11px] lg:tracking-[0.14em]">
                  <span className="truncate">{data.profileImage.caption}</span>
                  <span className="shrink-0 text-accent">01</span>
                </figcaption>
              )}
            </motion.figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
