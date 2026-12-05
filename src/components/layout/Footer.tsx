"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { NavItem, SocialLink } from "@/types/portfolio";

interface FooterProps {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  navigation: NavItem[];
  socials: SocialLink[];
  copyrightHolder: string;
  note: string;
}

export function Footer({
  name,
  monogram,
  role,
  tagline,
  navigation,
  socials,
  copyrightHolder,
  note,
}: FooterProps) {
  const currentYear = 2026;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-rule-dark bg-obsidian text-canvas">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-rule-dark pb-14 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-neutral-700 font-mono text-xs font-medium tracking-wider text-canvas">
                {monogram}
              </span>
              <div>
                <p className="text-base font-semibold tracking-tight text-canvas">
                  {name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
                  {role}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              {tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-300 transition-colors hover:text-canvas"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
              Connect
            </p>
            <ul className="space-y-2.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={
                      social.platform === "email" ? undefined : "_blank"
                    }
                    rel={
                      social.platform === "email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="group inline-flex items-center gap-1.5 text-sm text-neutral-300 transition-colors hover:text-canvas"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-canvas" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="flex flex-col items-start justify-between gap-6 pt-8 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-xs text-neutral-400">
              &copy; {currentYear} {copyrightHolder}. All rights reserved.
            </p>
            <p className="font-mono text-[11px] text-neutral-500">{note}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 border border-neutral-700 px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-neutral-300 transition-colors hover:border-canvas hover:text-canvas"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
