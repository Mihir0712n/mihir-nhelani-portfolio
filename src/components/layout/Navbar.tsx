"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EDITORIAL_EASE } from "@/components/motion/Reveal";
import type { NavItem } from "@/types/portfolio";

interface NavbarProps {
  brandName: string;
  monogram: string;
  role: string;
  items: NavItem[];
  cta: NavItem;
}

function getHashFromHref(href: string): string {
  const hashIndex = href.indexOf("#");
  return hashIndex >= 0 ? href.slice(hashIndex) : href;
}

export function Navbar({
  brandName,
  monogram,
  role,
  items,
  cta,
}: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectsRoute = pathname.startsWith("/projects");
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = items
      .map((item) => getHashFromHref(item.href).replace("#", ""))
      .filter((id) => Boolean(id) && !id.startsWith("/"));

    const observedElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (observedElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    observedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isHome, items]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-rule bg-canvas/90 backdrop-blur-md"
          : "border-b border-transparent bg-canvas/75 backdrop-blur-sm"
      }`}
    >
      <Container>
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between transition-[height] duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Personal Monogram & Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-ink"
            aria-label={`${brandName} — ${role}`}
          >
            <span className="flex h-9 w-9 items-center justify-center border border-ink bg-ink font-mono text-xs font-medium tracking-wider text-canvas transition-colors duration-300 group-hover:border-accent group-hover:bg-accent">
              {monogram}
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight text-ink">
                {brandName}
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {role}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {items.map((item) => {
              const itemHash = getHashFromHref(item.href);
              const isActive =
                (isHome && activeSection === itemHash) ||
                (isProjectsRoute && itemHash === "#projects");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative py-1.5 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-accent"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Let's Talk CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href={cta.href}
              className="group hidden items-center gap-2 border border-ink bg-ink px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-canvas transition-colors duration-300 hover:border-accent hover:bg-accent sm:inline-flex"
            >
              <span>{cta.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center border border-rule bg-canvas text-ink transition-colors hover:border-ink lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-rule bg-canvas lg:hidden"
          >
            <Container className="py-6">
              <ul className="flex flex-col divide-y divide-rule">
                {items.map((item, idx) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-3.5 text-base font-medium text-ink transition-colors hover:text-accent"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-muted">
                        0{idx + 1}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4">
                <Link
                  href={cta.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 border border-ink bg-ink px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-canvas transition-colors hover:border-accent hover:bg-accent"
                >
                  <span>{cta.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
