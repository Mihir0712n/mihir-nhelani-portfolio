import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Container } from "@/components/ui/Container";
import { portfolioConfig } from "@/config/portfolio";

export function generateStaticParams() {
  return portfolioConfig.projectsSection.items.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioConfig.projectsSection.items.find(
    (item) => item.id === slug
  );

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.caseStudy.seoTitle,
    description: project.caseStudy.seoDescription,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      type: "article",
      title: `${project.caseStudy.seoTitle} | ${portfolioConfig.brand.name}`,
      description: project.caseStudy.seoDescription,
      url: `${portfolioConfig.brand.siteUrl}/projects/${project.id}`,
      ...(project.image
        ? {
            images: [
              {
                url: project.image.src,
                width: project.image.width,
                height: project.image.height,
                alt: project.image.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.caseStudy.seoTitle} | ${portfolioConfig.brand.name}`,
      description: project.caseStudy.seoDescription,
      ...(project.image ? { images: [project.image.src] } : {}),
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const projects = portfolioConfig.projectsSection.items;
  const currentIndex = projects.findIndex((item) => item.id === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <Navbar
        brandName={portfolioConfig.brand.name}
        monogram={portfolioConfig.brand.monogram}
        role={portfolioConfig.brand.role}
        items={portfolioConfig.navigation}
        cta={portfolioConfig.navCta}
      />

      <main id="main-content" className="flex-1 bg-canvas">
        {/* Case Study Hero */}
        <section className="border-b border-rule py-14 sm:py-20 lg:py-24">
          <Container>
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Back to Selected Work</span>
            </Link>

            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-medium tracking-widest text-accent">
                    CASE STUDY {project.index}
                  </span>
                  <span className="h-px w-6 bg-rule" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {project.category}
                  </span>
                </div>

                <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
                  {project.title}
                </h1>
                <p className="mt-2 font-serif text-xl italic text-muted sm:text-2xl">
                  {project.subtitle}
                </p>
                <p className="mt-6 max-w-2xl text-base leading-[1.75] text-muted sm:text-[1.06rem]">
                  {project.caseStudy.overview}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 border border-ink bg-ink px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-canvas transition-colors duration-300 hover:border-accent hover:bg-accent"
                  >
                    <span>{project.liveUrlLabel ?? "Visit Live Site"}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2.5 border border-ink/25 bg-canvas px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-ink"
                >
                  <span>Start a Project</span>
                </Link>
              </div>
            </div>

            {/* Metadata Strip */}
            <dl className="mt-12 grid grid-cols-1 divide-y divide-rule border border-rule bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-5 sm:p-6">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Role
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-ink">
                  {project.caseStudy.role}
                </dd>
              </div>
              <div className="p-5 sm:p-6">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Timeline
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-ink">
                  {project.caseStudy.timeline}
                </dd>
              </div>
              <div className="p-5 sm:p-6">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Technologies
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-rule bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </Container>
        </section>

        {/* Project Visual Showcase */}
        <section className="border-b border-rule bg-surface py-14 sm:py-20">
          <Container>
            {project.image ? (
              <div className="border border-rule bg-canvas p-2.5 sm:p-4">
                <div className="relative aspect-[2/1] w-full overflow-hidden bg-surface">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    priority
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              <div className="border border-rule bg-canvas p-2.5 sm:p-4">
                <div className="flex aspect-[16/9] w-full flex-col justify-between border border-dashed border-ink/20 bg-surface p-6 sm:p-12">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {project.index} / Application Showcase
                    </span>
                    <span className="inline-flex items-center gap-2 border border-rule bg-canvas px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Preview Media Slot</span>
                    </span>
                  </div>

                  <div className="my-auto max-w-lg py-6">
                    <p className="font-serif text-3xl italic text-ink sm:text-4xl">
                      {project.title}
                    </p>
                    <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                      {project.emptyStateLabel ?? "Screenshots Coming Soon"}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-4 font-mono text-[11px] text-muted">
                    <span>{project.subtitle}</span>
                    <span>{project.technologies.join(" · ")}</span>
                  </div>
                </div>
              </div>
            )}
          </Container>
        </section>

        {/* Challenge & Solution */}
        <section className="border-b border-rule py-16 sm:py-24">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="border-t border-ink/20 pt-6 lg:col-span-6">
                <span className="font-mono text-xs tracking-widest text-accent">
                  01 / THE CHALLENGE
                </span>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                  Problem &amp; Objectives
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-muted">
                  {project.caseStudy.challenge}
                </p>
              </div>

              <div className="border-t border-ink/20 pt-6 lg:col-span-6">
                <span className="font-mono text-xs tracking-widest text-accent">
                  02 / THE APPROACH
                </span>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                  Engineering Solution
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-muted">
                  {project.caseStudy.solution}
                </p>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="border border-rule bg-surface p-6 sm:p-8 lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Key Capabilities
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                  Delivered Features
                </h3>
                <ul className="mt-5 space-y-3">
                  {project.caseStudy.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-rule bg-obsidian p-6 text-canvas sm:p-8 lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                  Technical Stack
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-canvas">
                  Architecture Highlights
                </h3>
                <ul className="mt-5 space-y-3">
                  {project.caseStudy.architectureHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-relaxed text-neutral-300 sm:text-[0.95rem]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* Next / Previous Case Studies */}
        <section className="bg-surface py-14 sm:py-16">
          <Container>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Link
                href={`/projects/${prevProject.id}`}
                className="group flex flex-col justify-between border border-rule bg-canvas p-6 transition-colors hover:border-ink"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                  <span>Previous Case Study</span>
                </span>
                <div className="mt-4">
                  <p className="text-lg font-semibold text-ink group-hover:text-accent">
                    {prevProject.title}
                  </p>
                  <p className="mt-1 font-serif text-sm italic text-muted">
                    {prevProject.subtitle}
                  </p>
                </div>
              </Link>

              <Link
                href={`/projects/${nextProject.id}`}
                className="group flex flex-col justify-between border border-rule bg-canvas p-6 text-left transition-colors hover:border-ink sm:text-right"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:justify-end">
                  <span>Next Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
                <div className="mt-4">
                  <p className="text-lg font-semibold text-ink group-hover:text-accent">
                    {nextProject.title}
                  </p>
                  <p className="mt-1 font-serif text-sm italic text-muted">
                    {nextProject.subtitle}
                  </p>
                </div>
              </Link>
            </div>
          </Container>
        </section>
      </main>

      <Footer
        name={portfolioConfig.brand.name}
        monogram={portfolioConfig.brand.monogram}
        role={portfolioConfig.brand.role}
        tagline={portfolioConfig.brand.tagline}
        navigation={portfolioConfig.navigation}
        socials={portfolioConfig.socials}
        copyrightHolder={portfolioConfig.footer.copyrightHolder}
        note={portfolioConfig.footer.note}
      />
    </>
  );
}
