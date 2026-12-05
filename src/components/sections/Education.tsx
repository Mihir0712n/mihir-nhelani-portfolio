"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import type { EducationItem } from "@/types/portfolio";

interface EducationProps {
  sectionIndex: string;
  sectionLabel: string;
  headline: string;
  description: string;
  items: EducationItem[];
}

export function Education({
  sectionIndex,
  sectionLabel,
  headline,
  description,
  items,
}: EducationProps) {
  return (
    <section
      id="education"
      className="border-b border-rule bg-surface py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <SectionHeader
          index={sectionIndex}
          label={sectionLabel}
          headline={headline}
          description={description}
        />

        <div className="divide-y divide-rule border-t border-b border-rule bg-canvas">
          {items.map((item, idx) => {
            const isOngoing = item.status === "Ongoing";

            return (
              <Reveal key={item.id} delay={0.07 * idx}>
                <article className="grid grid-cols-1 gap-6 px-5 py-8 sm:px-8 sm:py-10 md:grid-cols-12 md:items-start">
                  {/* Left: Status & Duration */}
                  <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:flex-col md:items-start">
                    <span
                      className={`inline-flex items-center gap-2 border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] ${
                        isOngoing
                          ? "border-accent/40 bg-accent/5 text-accent"
                          : "border-rule bg-surface text-ink"
                      }`}
                    >
                      {isOngoing && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                      <span>{item.status}</span>
                    </span>

                    {item.duration && (
                      <span className="font-mono text-xs text-muted">
                        {item.duration}
                      </span>
                    )}
                  </div>

                  {/* Middle: Degree & Institution */}
                  <div className="md:col-span-5">
                    <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {item.degree}
                    </h3>
                    {item.institution && (
                      <p className="mt-1 font-serif text-lg italic text-muted">
                        {item.institution}
                      </p>
                    )}
                    {item.grade && (
                      <p className="mt-2.5 inline-block border border-rule bg-surface px-2.5 py-0.5 font-mono text-xs text-ink">
                        {item.grade}
                      </p>
                    )}
                  </div>

                  {/* Right: Details */}
                  <div className="md:col-span-4">
                    <p className="text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                      {item.details}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
