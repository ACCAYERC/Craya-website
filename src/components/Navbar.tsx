"use client";

import React, { useEffect, useState } from "react";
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
  const [compact, setCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 40);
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

  return (
    <motion.header
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none"
    >
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 rounded-full border backdrop-blur-md transition-[max-width,padding,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          compact
            ? "max-w-[860px] py-1.5 pl-4 pr-1.5"
            : "max-w-[1120px] py-2 pl-4 pr-2"
        }`}
        style={{
          backgroundColor: "var(--nav-bg)",
          borderColor: compact ? "var(--line-strong)" : "var(--line)",
          boxShadow:
            "inset 0 1px 0 rgba(255, 255, 255, 0.06), var(--shadow-soft)",
        }}
      >
        <a
          href="#top"
          onClick={() => setActiveId("")}
          className="flex items-center rounded-full py-1 px-1 no-underline shrink-0"
          aria-label="Craya home"
        >
          <CrayaLogo size={22} priority />
        </a>

        <nav
          className="hidden md:flex items-center gap-0.5 ml-auto"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className="relative px-3.5 py-1.5 rounded-full text-[13.5px] font-medium no-underline transition-colors hover:text-[var(--text)]"
                style={{ color: active ? "var(--text)" : "var(--dim)" }}
              >
                {active && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ duration: 0.22, ease: EASE }}
                    className="absolute inset-0 rounded-full border"
                    style={{
                      backgroundColor: "var(--surface-muted)",
                      borderColor: "var(--line)",
                    }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "light"
                ? "Switch to dark theme"
                : "Switch to light theme"
            }
            className="w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer hover:text-[var(--text)] hover:border-[var(--line-strong)] active:scale-[0.97]"
            style={{
              borderColor: "var(--line)",
              backgroundColor: "var(--surface)",
              color: "var(--dim)",
            }}
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Sun className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>

          <a
            href="#pricing"
            className="hidden sm:inline-flex items-center justify-center h-9 rounded-full px-4 text-[13px] font-medium no-underline transition-opacity hover:opacity-90 active:scale-[0.98]"
            style={{
              backgroundColor: "var(--btn-bg)",
              color: "var(--btn-text)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.16)",
            }}
          >
            Get for Windows
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
            style={{
              borderColor: "var(--line)",
              backgroundColor: "var(--surface)",
              color: "var(--text)",
            }}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -4, scale: 0.98 }
            }
            transition={{ duration: 0.18, ease: EASE }}
            className="pointer-events-auto md:hidden mx-auto mt-2 max-w-[1120px] rounded-[16px] border p-2 shadow-lg"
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
                    className="px-3.5 py-2.5 rounded-[8px] text-[14px] font-medium no-underline transition-colors"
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
              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="mt-1.5 inline-flex items-center justify-center h-10 rounded-[10px] px-4 text-[13.5px] font-medium no-underline"
                style={{
                  backgroundColor: "var(--btn-bg)",
                  color: "var(--btn-text)",
                }}
              >
                Get for Windows
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
