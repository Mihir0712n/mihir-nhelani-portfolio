"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EDITORIAL_EASE, Reveal } from "@/components/motion/Reveal";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectsProps {
  sectionIndex: string;
  sectionLabel: string;
  headline: string;
  description: string;
  items: ProjectItem[];
}

export function Projects({
  sectionIndex,
  sectionLabel,
  headline,
  description,
  items,
}: ProjectsProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="projects"
      className="border-b border-rule bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <SectionHeader
          index={sectionIndex}
          label={sectionLabel}
          headline={headline}
          description={description}
        />

        <div className="space-y-20 sm:space-y-28">
          {items.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={project.id}
                className="border-t border-rule pt-10 sm:pt-14"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                  {/* Editorial Case Study Details */}
                  <Reveal
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium tracking-widest text-accent">
                        PROJECT {project.index}
                      </span>
                      <span
                        className="h-px w-6 bg-rule"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-serif text-lg italic text-muted">
                      {project.subtitle}
                    </p>

                    <p className="mt-5 text-base leading-[1.7] text-muted">
                      {project.description}
                    </p>

                    {/* Technology Tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-rule bg-surface px-3 py-1 font-mono text-[11px] tracking-wide text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Live Link or Architectural Status */}
                    <div className="mt-8">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-3 border border-ink bg-ink px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-canvas transition-colors duration-300 hover:border-accent hover:bg-accent"
                        >
                          <span>{project.liveUrlLabel ?? "View Project"}</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ) : (
                        <div className="inline-flex items-center gap-2.5 border border-rule bg-surface px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                          <Layers className="h-3.5 w-3.5 text-accent" />
                          <span>Full-Stack Case Study</span>
                        </div>
                      )}
                    </div>
                  </Reveal>

                  {/* Single Large Project Screenshot or Intentional Empty Preview Slot */}
                  <motion.div
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: 24 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                    className={`lg:col-span-7 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {project.image ? (
                      <div className="group border border-rule bg-surface p-2 sm:p-3 transition-colors duration-300 hover:border-ink/40">
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
                          <Image
                            src={project.image.src}
                            alt={project.image.alt}
                            width={project.image.width}
                            height={project.image.height}
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                          />
                        </div>
                      </div>
                    ) : (
                      /* Intentional Empty Image Slot (No fake/generated/stock image) */
                      <div
                        aria-label={`${project.title} preview image slot empty`}
                        className="border border-rule bg-surface p-2 sm:p-3"
                      >
                        <div className="relative flex aspect-[16/9] w-full flex-col justify-between border border-dashed border-ink/20 bg-canvas p-6 sm:p-10">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                              {project.index} / Case Study Media
                            </span>
                            <span className="border border-rule bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                              Empty Image Slot
                            </span>
                          </div>

                          <div className="my-auto max-w-md py-4">
                            <p className="font-serif text-2xl italic text-ink sm:text-3xl">
                              {project.title}
                            </p>
                            <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                              {project.emptyStateLabel ?? "Preview Pending"}
                            </p>
                            {project.emptyStateNote && (
                              <p className="mt-2 text-sm text-muted">
                                {project.emptyStateNote}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-4 font-mono text-[11px] text-muted">
                            <span>{project.subtitle}</span>
                            <span>{project.technologies.join(" · ")}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
