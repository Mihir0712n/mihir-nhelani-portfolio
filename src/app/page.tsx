import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { portfolioConfig } from "@/config/portfolio";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar
        brandName={portfolioConfig.brand.name}
        monogram={portfolioConfig.brand.monogram}
        role={portfolioConfig.brand.role}
        items={portfolioConfig.navigation}
        cta={portfolioConfig.navCta}
      />

      <main id="main-content" className="flex-1">
        <Hero data={portfolioConfig.hero} />

        <About data={portfolioConfig.about} />

        <Projects
          sectionIndex={portfolioConfig.projectsSection.sectionIndex}
          sectionLabel={portfolioConfig.projectsSection.sectionLabel}
          headline={portfolioConfig.projectsSection.headline}
          description={portfolioConfig.projectsSection.description}
          items={portfolioConfig.projectsSection.items}
        />

        <Experience
          sectionIndex={portfolioConfig.experienceSection.sectionIndex}
          sectionLabel={portfolioConfig.experienceSection.sectionLabel}
          headline={portfolioConfig.experienceSection.headline}
          description={portfolioConfig.experienceSection.description}
          items={portfolioConfig.experienceSection.items}
        />

        <Skills
          sectionIndex={portfolioConfig.skillsSection.sectionIndex}
          sectionLabel={portfolioConfig.skillsSection.sectionLabel}
          headline={portfolioConfig.skillsSection.headline}
          description={portfolioConfig.skillsSection.description}
          categories={portfolioConfig.skillsSection.categories}
        />

        <Education
          sectionIndex={portfolioConfig.educationSection.sectionIndex}
          sectionLabel={portfolioConfig.educationSection.sectionLabel}
          headline={portfolioConfig.educationSection.headline}
          description={portfolioConfig.educationSection.description}
          items={portfolioConfig.educationSection.items}
        />

        <Contact data={portfolioConfig.contact} />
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
