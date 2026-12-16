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
  { label: "Demo", href: "#demo" },
  { label: "Features", href: "#features" },
  { label: "More", href: "#more" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const reducedMotion = useReducedMotion();
  const [compact, setCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={reducedMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none"
    >
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 rounded-full border backdrop-blur-xl transition-[max-width,padding,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          compact
            ? "max-w-[920px] py-1.5 pl-4 pr-2"
            : "max-w-[1120px] py-2 pl-4 pr-2"
        }`}
        style={{
          backgroundColor: "var(--nav-bg)",
          borderColor: "var(--line)",
          boxShadow: "var(--shadow-soft)",
        }}
      >
        <a
          href="#top"
          className="flex items-center rounded-full py-1 px-1 no-underline"
          aria-label="Craya home"
        >
          <CrayaLogo size={24} />
        </a>

        <nav
          className="hidden md:flex items-center gap-1 ml-auto"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 rounded-full text-[13.5px] font-normal transition-colors no-underline"
              style={{ color: "var(--dim)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--text)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--dim)";
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark theme" : "Switch to light theme"
            }
            className="w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer active:scale-[0.96]"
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
            initial={reducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.98 }
            }
            transition={{ duration: 0.18, ease: EASE }}
            className="pointer-events-auto md:hidden mx-auto mt-2 max-w-[1120px] rounded-[16px] border p-3 shadow-lg"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
            }}
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-[10px] text-[14px] font-normal no-underline"
                  style={{ color: "var(--text)" }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center h-10 rounded-full px-4 text-[13.5px] font-medium no-underline"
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
