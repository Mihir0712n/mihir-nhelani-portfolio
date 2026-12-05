"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceProps {
  sectionIndex: string;
  sectionLabel: string;
  headline: string;
  description: string;
  items: ExperienceItem[];
}

export function Experience({
  sectionIndex,
  sectionLabel,
  headline,
  description,
  items,
}: ExperienceProps) {
  return (
    <section
      id="experience"
      className="border-b border-rule-dark bg-obsidian py-20 text-canvas sm:py-28 lg:py-32"
    >
      <Container>
        <SectionHeader
          index={sectionIndex}
          label={sectionLabel}
          headline={headline}
          description={description}
          dark
        />

        <div className="relative">
          {/* Vertical Timeline Axis */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-px bg-rule-dark md:left-[26%]"
          />

          <div className="space-y-12 sm:space-y-16">
            {items.map((item, idx) => (
              <Reveal key={item.id} delay={0.07 * idx}>
                <article className="relative grid grid-cols-1 gap-6 pl-8 md:grid-cols-12 md:gap-10 md:pl-0">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 left-0 flex h-4 w-4 items-center justify-center rounded-full border md:left-[calc(26%-7.5px)] ${
                      item.current
                        ? "border-accent bg-obsidian"
                        : "border-neutral-600 bg-obsidian"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.current ? "bg-accent" : "bg-neutral-500"
                      }`}
                    />
                  </span>

                  {/* Left Column: Duration & Type */}
                  <div className="md:col-span-3 md:pr-8">
                    <div className="flex flex-wrap items-center gap-2.5 md:flex-col md:items-start">
                      <span className="font-mono text-xs tracking-wide text-neutral-300">
                        {item.duration}
                      </span>
                      <span
                        className={`inline-flex items-center border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${
                          item.current
                            ? "border-accent/60 bg-accent/15 text-blue-300"
                            : "border-neutral-800 bg-neutral-900 text-neutral-400"
                        }`}
                      >
                        {item.current ? "Current" : item.type}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Company, Role & Responsibilities */}
                  <div className="md:col-span-8 md:col-start-5">
                    <div className="border border-rule-dark bg-[#161616] p-6 transition-colors duration-300 hover:border-neutral-700 sm:p-8">
                      <div className="flex flex-col justify-between gap-2 border-b border-rule-dark pb-5 sm:flex-row sm:items-baseline">
                        <div>
                          <h3 className="text-xl font-semibold tracking-tight text-canvas sm:text-2xl">
                            {item.company}
                          </h3>
                          <p className="mt-1 font-serif text-lg italic text-neutral-300">
                            {item.role}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                          0{idx + 1}
                        </span>
                      </div>

                      <ul className="mt-5 space-y-3">
                        {item.responsibilities.map((resp, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-3 text-sm leading-relaxed text-neutral-300 sm:text-[0.95rem]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 bg-accent"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                      {item.technologies && item.technologies.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-2 border-t border-rule-dark pt-5">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="border border-neutral-800 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-neutral-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
