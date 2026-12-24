"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { CrayaLogo } from "./CrayaLogo";

const EASE = [0.22, 1, 0.36, 1] as const;

interface NavbarProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

const navLinks = [
  { label: "Demo", href: "#demo", id: "demo" },
  { label: "Features", href: "#features", id: "features" },
  { label: "More", href: "#more", id: "more" },
  { label: "Pricing", href: "#pricing", id: "pricing" },
  { label: "FAQ", href: "#faq", id: "faq" },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      if (window.scrollY < 260) {
        setActiveId("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target?.id;
        if (top) setActiveId(top);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const isLight = theme === "light";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none px-3 sm:px-0">
      {/* Top-edge hardware notch bar */}
      <div
        className={`pointer-events-auto relative flex items-center justify-between gap-4 sm:gap-8 rounded-b-[20px] border-x border-b transition-[padding,background-color,border-color,width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] w-full sm:w-auto ${
          scrolled ? "h-12 px-4 sm:px-5" : "h-14 px-4 sm:px-6"
        }`}
        style={{
          backgroundColor: isLight
            ? "rgba(255, 255, 255, 0.94)"
            : "rgba(13, 15, 18, 0.94)",
          borderColor: scrolled ? "var(--line-strong)" : "var(--line)",
        }}
      >
        {/* Left: Brand mark */}
        <a
          href="#top"
          onClick={() => setActiveId("")}
          className="flex items-center no-underline shrink-0 pr-1"
          aria-label="Craya home"
        >
          <CrayaLogo size={20} priority />
        </a>

        {/* Center: Clean notch links with bottom hairline active indicator */}
        <nav
          className="hidden md:flex items-center h-full gap-1"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className="relative h-full px-3 flex items-center text-[13.5px] font-medium no-underline transition-colors hover:text-[var(--text)]"
                style={{ color: active ? "var(--text)" : "var(--dim)" }}
              >
                <span>{link.label}</span>
                {active && (
                  <motion.span
                    layoutId="notchActiveLine"
                    transition={{ duration: 0.2, ease: EASE }}
                    className="absolute bottom-0 left-3 right-3 h-[2px] rounded-t-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme toggle + compact action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "light"
                ? "Switch to dark theme"
                : "Switch to light theme"
            }
            className="w-8 h-8 rounded-[8px] flex items-center justify-center transition-colors cursor-pointer hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
            style={{ color: "var(--dim)" }}
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Sun className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>

          <Link
            href="/checkout"
            className="hidden sm:inline-flex items-center justify-center h-8 rounded-[8px] px-3.5 text-[13px] font-medium no-underline transition-opacity hover:opacity-90 active:scale-[0.98]"
            style={{
              backgroundColor: "var(--btn-bg)",
              color: "var(--btn-text)",
            }}
          >
            Get Craya
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden w-8 h-8 rounded-[8px] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--surface-muted)]"
            style={{ color: "var(--text)" }}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown anchored beneath notch */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="pointer-events-auto md:hidden w-full max-w-[360px] mt-2 rounded-[14px] border p-2"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line-strong)",
            }}
          >
            <nav className="flex flex-col gap-0.5" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const active = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      setActiveId(link.id);
                      setMobileOpen(false);
                    }}
                    className="px-3 py-2 rounded-[8px] text-[14px] font-medium no-underline transition-colors"
                    style={{
                      color: active ? "var(--text)" : "var(--dim)",
                      backgroundColor: active
                        ? "var(--surface-muted)"
                        : "transparent",
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
              <Link
                href="/checkout"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center h-9 rounded-[8px] px-4 text-[13.5px] font-medium no-underline"
                style={{
                  backgroundColor: "var(--btn-bg)",
                  color: "var(--btn-text)",
                }}
              >
                Get Craya
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
