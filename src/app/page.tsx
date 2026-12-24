"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { SilkBackground } from "../components/SilkBackground";
import { ScrollProgressBar } from "../components/ScrollProgressBar";
import { InteractiveNotchStage } from "../components/InteractiveNotchStage";
import { FeatureShowcase } from "../components/FeatureShowcase";
import { MoreFeaturesGrid } from "../components/MoreFeaturesGrid";
import { PricingAndFaq } from "../components/PricingAndFaq";

const HERO_WORDS = ["deep", "solo", "daily", "coding", "client", "studio"];
const EASE = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [wordIndex, setWordIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
    }, 2400);
    return () => clearInterval(id);
  }, [reducedMotion]);

  const activeWord = HERO_WORDS[wordIndex] ?? "deep";

  return (
    <div className="relative min-h-screen flex flex-col">
      <ScrollProgressBar />
      <SilkBackground theme={theme} />

      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "light" ? "dark" : "light"))
        }
      />

      <main className="flex-1">
        {/* Full-Bleed Scene Hero — lets the coastal illustration breathe above the editorial lockup */}
        <section
          id="top"
          className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden pt-24 pb-10 sm:pb-14 px-5 sm:px-6"
        >
          {/* Full-bleed 4K coastal background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-0"
          >
            <Image
              src="/hero-wallpaper-4k.jpg"
              alt="Coastal landscape hero background"
              fill
              priority
              fetchPriority="high"
              quality={85}
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Calm bottom-weighted scrim: artwork stays vivid above, copy sits high-contrast below */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  theme === "dark"
                    ? "linear-gradient(180deg, rgba(13, 15, 18, 0.36) 0%, rgba(13, 15, 18, 0.14) 36%, rgba(13, 15, 18, 0.78) 72%, #0D0F12 100%)"
                    : "linear-gradient(180deg, rgba(13, 15, 18, 0.34) 0%, rgba(13, 15, 18, 0.14) 36%, rgba(13, 15, 18, 0.76) 72%, rgba(13, 15, 18, 0.94) 100%)",
              }}
            />
          </div>

          {/* Bottom-Aligned Asymmetric Lockup (no centered SaaS template stack) */}
          <div className="relative z-10 max-w-[1120px] w-full mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pb-8 border-b border-white/15">
              {/* Left: Display headline + concise description */}
              <div className="lg:col-span-8">
                <h1
                  className="text-[40px] sm:text-[56px] lg:text-[64px] font-medium tracking-[-0.03em] leading-[1.04] text-[#F8FAFC]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  The notch that{" "}
                  <span
                    className="inline-grid grid-cols-2 gap-[3px] w-[0.68em] h-[0.68em] align-middle mx-1 -translate-y-[0.06em]"
                    aria-label="Windows"
                    role="img"
                  >
                    <span className="bg-current rounded-[2px]" />
                    <span className="bg-current rounded-[2px]" />
                    <span className="bg-current rounded-[2px]" />
                    <span className="bg-current rounded-[2px]" />
                  </span>{" "}
                  never gave you
                </h1>

                <div
                  className="mt-2 sm:mt-3 text-[26px] sm:text-[36px] lg:text-[42px] font-medium tracking-[-0.025em] leading-[1.1] text-[#E2E8F0]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span>Built for your </span>
                  <motion.span
                    layout={!reducedMotion}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="inline-flex items-baseline align-baseline"
                  >
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeWord}
                        initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          reducedMotion ? { opacity: 1 } : { opacity: 0, y: -5 }
                        }
                        transition={{
                          duration: reducedMotion ? 0 : 0.2,
                          ease: EASE,
                        }}
                        className="inline-block font-semibold text-[#A78BFA]"
                        style={{ fontFamily: "var(--font-pixel)" }}
                      >
                        {activeWord}
                      </motion.span>
                    </AnimatePresence>
                  </motion.span>
                  <span> work</span>
                </div>

                <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.6] max-w-[560px] text-[#CBD5E1]">
                  Music, focus timers, AI coding agents, downloads, and
                  translation tucked at the top of your screen until you hover
                  or press{" "}
                  <span className="inline-flex items-center gap-1 align-middle mx-0.5">
                    <kbd className="keycap !bg-[#181D24] !text-[#F8FAFC] !border-white/20">
                      Win
                    </kbd>
                    <span className="text-[12px] text-[#94A3B8]">+</span>
                    <kbd className="keycap !bg-[#181D24] !text-[#F8FAFC] !border-white/20">
                      `
                    </kbd>
                  </span>
                </p>
              </div>

              {/* Right: Clean CTA pair */}
              <div className="lg:col-span-4 flex flex-wrap lg:flex-col items-stretch sm:items-start lg:items-end gap-3">
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto lg:justify-end">
                  <Link
                    href="/checkout"
                    className="group inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[10px] text-[14px] font-medium no-underline bg-[#F8FAFC] text-[#0D0F12] hover:bg-white active:scale-[0.98] transition-[transform,background-color]"
                    style={{
                      boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.85)",
                    }}
                  >
                    <span>Get Craya</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </Link>
                  <a
                    href="#demo"
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] text-[14px] font-medium no-underline border border-white/20 bg-[#0D0F12]/70 text-[#F8FAFC] hover:bg-[#13171D] hover:border-white/30 active:scale-[0.98] transition-[transform,background-color,border-color]"
                  >
                    <span>Watch demo</span>
                    <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* Quiet Hairline Meta Footer Row */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 text-[12.5px] font-mono tabular-nums text-[#94A3B8]">
              <div className="inline-flex items-center gap-2">
                <span
                  className="inline-grid grid-cols-2 gap-[1.5px] w-3 h-3"
                  aria-hidden="true"
                >
                  <i className="bg-current rounded-[0.5px]" />
                  <i className="bg-current rounded-[0.5px]" />
                  <i className="bg-current rounded-[0.5px]" />
                  <i className="bg-current rounded-[0.5px]" />
                </span>
                <span>Windows 10 and 11 (x64)</span>
              </div>

              <span>
                v1.1.2 &middot; $3.85 launch &middot; 1 license key / 2 PCs &middot; Lifetime updates
              </span>
            </div>
          </div>
        </section>

        {/* Demo Video Section */}
        <InteractiveNotchStage />

        {/* Interactive 5-Module Feature Rail */}
        <FeatureShowcase />

        {/* Module Showcase Stage */}
        <MoreFeaturesGrid />

        {/* Pricing, FAQ, and Footer */}
        <PricingAndFaq />
      </main>
    </div>
  );
}
