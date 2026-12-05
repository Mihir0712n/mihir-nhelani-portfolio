"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import type { SkillCategory } from "@/types/portfolio";

interface SkillsProps {
  sectionIndex: string;
  sectionLabel: string;
  headline: string;
  description: string;
  categories: SkillCategory[];
}

export function Skills({
  sectionIndex,
  sectionLabel,
  headline,
  description,
  categories,
}: SkillsProps) {
  return (
    <section
      id="skills"
      className="border-b border-rule bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <SectionHeader
          index={sectionIndex}
          label={sectionLabel}
          headline={headline}
          description={description}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {categories.map((category, idx) => (
            <Reveal key={category.id} delay={0.08 * idx}>
              <div className="flex h-full flex-col border border-rule bg-surface/60 p-6 sm:p-8">
                <div className="border-b border-rule pb-5">
                  <span className="font-mono text-xs tracking-widest text-accent">
                    {category.index}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {category.description}
                  </p>
                </div>

                <ul className="mt-4 flex-1 divide-y divide-rule">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex items-baseline justify-between gap-4 py-3.5 transition-colors"
                    >
                      <span className="text-sm font-semibold tracking-tight text-ink transition-colors group-hover:text-accent sm:text-[0.95rem]">
                        {skill.name}
                      </span>
                      {skill.note && (
                        <span className="text-right font-mono text-[11px] text-muted">
                          {skill.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
