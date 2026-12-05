"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HairlineRule, Reveal } from "@/components/motion/Reveal";
import type { AboutConfig } from "@/types/portfolio";

interface AboutProps {
  data: AboutConfig;
}

export function About({ data }: AboutProps) {
  return (
    <section
      id="about"
      className="border-b border-rule bg-surface py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <SectionHeader
          index={data.sectionIndex}
          label={data.sectionLabel}
          headline={data.headline}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Metadata Table */}
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <div className="border border-rule bg-canvas p-6 sm:p-7">
                <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Profile Overview
                </p>
                <dl className="divide-y divide-rule">
                  {data.metaDetails.map((detail) => (
                    <div key={detail.label} className="py-3.5 first:pt-0 last:pb-0">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        {detail.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Narrative & Approach */}
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-xl font-medium leading-[1.45] tracking-[-0.015em] text-ink sm:text-2xl">
                {data.leadParagraph}
              </p>
            </Reveal>

            <div className="mt-7 space-y-5">
              {data.paragraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.06 * (idx + 1)}>
                  <p className="text-base leading-[1.75] text-muted sm:text-[1.03rem]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <HairlineRule className="my-10 sm:my-12" />

            {/* Development Focus Pillars */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {data.focusAreas.map((area, idx) => (
                <Reveal key={area.title} delay={0.08 * idx}>
                  <div className="border-t border-ink/20 pt-4">
                    <span className="font-mono text-[11px] text-accent">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 text-base font-semibold tracking-tight text-ink">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {area.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
