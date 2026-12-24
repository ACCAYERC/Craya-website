"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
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
        {/* Full-Bleed 4K Hero Section */}
        <section
          id="top"
          className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-28 pb-6 sm:pb-8 px-5 sm:px-6"
        >
          {/* Full-bleed 4K coastal background (static for smooth 60fps scrolling) */}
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
            {/* Calm center scrim so headline reads clearly without washing out the edges */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 54% at 50% 48%, rgba(13, 15, 18, 0.76) 0%, rgba(13, 15, 18, 0.36) 62%, rgba(13, 15, 18, 0.48) 100%)",
              }}
            />
            {/* Top navbar readability fade + seamless bottom blend */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  theme === "dark"
                    ? "linear-gradient(180deg, rgba(13, 15, 18, 0.58) 0%, transparent 22%, transparent 70%, #0D0F12 100%)"
                    : "linear-gradient(180deg, rgba(13, 15, 18, 0.52) 0%, transparent 22%, transparent 72%, rgba(13, 15, 18, 0.65) 100%)",
              }}
            />
          </div>

          {/* Top spacer so centered block sits at optical middle */}
          <div className="h-4 sm:h-6" aria-hidden="true" />

          {/* Centered Hero Content — visible immediately on SSR */}
          <div className="relative z-10 max-w-[840px] mx-auto text-center my-auto py-8">
            <div>
              <h1
                className="text-[38px] sm:text-[56px] lg:text-[68px] font-medium tracking-[-0.03em] leading-[1.04] text-[#F8FAFC]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                The notch that{" "}
                <span
                  className="inline-grid grid-cols-2 gap-[3px] w-[0.7em] h-[0.7em] align-middle mx-1 -translate-y-[0.06em]"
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
                className="mt-2 sm:mt-3 text-[28px] sm:text-[42px] lg:text-[50px] font-medium tracking-[-0.025em] leading-[1.08] text-[#F8FAFC]"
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
            </div>

            <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.6] max-w-[580px] mx-auto text-[#E2E8F0]">
              Craya keeps music, focus timers, tasks, AI tools, and clipboard
              history tucked at the top of your Windows screen until you hover or
              press{" "}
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

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/checkout"
                className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full text-[14.5px] font-semibold no-underline bg-[#F8FAFC] text-[#0D0F12] hover:bg-white active:scale-[0.98] transition-[transform,background-color]"
                style={{ boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.8)" }}
              >
                <span>Get Craya</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                />
              </Link>
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-[14.5px] font-medium no-underline border border-white/20 bg-[#0D0F12]/65 text-[#F8FAFC] hover:bg-[#0D0F12]/80 hover:border-white/30 active:scale-[0.98] transition-[transform,background-color,border-color]"
              >
                <span>Try the notch</span>
                <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>

            <p className="mt-4 text-[13px] tabular-nums text-[#CBD5E1]">
              Version 1.3.0 &middot; $5.50 one-time &middot; 1 license key (2 PCs) &middot; Lifetime updates
            </p>
          </div>

          {/* Bottom-Edge Meta Strip (aligned with navbar max-width) */}
          <div className="relative z-10 max-w-[1120px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 pt-4 text-[12px] font-mono text-[#CBD5E1]">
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
              <span>Windows 10 and 11</span>
            </div>

            <a
              href="#demo"
              className="inline-flex items-center gap-1.5 no-underline text-[#E2E8F0] hover:text-white transition-colors"
            >
              <span>Try it right here</span>
              <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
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
