import { Reveal } from "@/components/motion/Reveal";

interface SectionHeaderProps {
  index: string;
  label: string;
  headline: string;
  description?: string;
  dark?: boolean;
}

export function SectionHeader({
  index,
  label,
  headline,
  description,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-12 md:items-end">
      <Reveal className="md:col-span-5">
        <div className="mb-3 flex items-center gap-3">
          <span
            className={`font-mono text-xs tracking-widest ${
              dark ? "text-neutral-400" : "text-muted"
            }`}
          >
            ({index})
          </span>
          <span
            className={`h-px w-8 ${dark ? "bg-neutral-700" : "bg-rule"}`}
            aria-hidden="true"
          />
          <span
            className={`font-mono text-xs uppercase tracking-[0.18em] ${
              dark ? "text-neutral-400" : "text-muted"
            }`}
          >
            {label}
          </span>
        </div>
        <h2
          className={`text-3xl font-semibold tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08] ${
            dark ? "text-canvas" : "text-ink"
          }`}
        >
          {headline}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.08} className="md:col-span-6 md:col-start-7">
          <p
            className={`max-w-xl text-base leading-relaxed sm:text-[1.05rem] ${
              dark ? "text-neutral-400" : "text-muted"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
