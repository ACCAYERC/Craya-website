"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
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

  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 120, damping: 24 });
  const heroBgScale = useTransform(smoothY, [0, 600], [1, 1.06]);
  const heroCopyY = useTransform(smoothY, [0, 500], [0, -24]);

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
          {/* Full-bleed remastered 4K coastal background */}
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? {} : { scale: heroBgScale }}
            className="pointer-events-none absolute inset-0 -z-0 origin-center"
          >
            <Image
              src="/hero-wallpaper-4k.jpg"
              alt="Coastal landscape hero background"
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Radial center scrim for readable white text */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 75% 60% at 50% 48%, rgba(13, 15, 18, 0.72) 0%, rgba(13, 15, 18, 0.40) 58%, rgba(13, 15, 18, 0.54) 100%)",
              }}
            />
            {/* Top navbar readability fade + seamless bottom blend into #0D0F12 */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  theme === "dark"
                    ? "linear-gradient(180deg, rgba(13, 15, 18, 0.56) 0%, transparent 22%, transparent 68%, #0D0F12 100%)"
                    : "linear-gradient(180deg, rgba(13, 15, 18, 0.52) 0%, transparent 22%, transparent 72%, rgba(13, 15, 18, 0.65) 100%)",
              }}
            />
          </motion.div>

          {/* Top spacer so centered block sits at optical middle */}
          <div className="h-4 sm:h-8" aria-hidden="true" />

          {/* Centered Hero Content */}
          <motion.div
            style={reducedMotion ? {} : { y: heroCopyY }}
            className="relative z-10 max-w-[860px] mx-auto text-center my-auto py-8"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE }}
            >
              <h1
                className="text-[38px] sm:text-[56px] lg:text-[68px] font-medium tracking-[-0.03em] leading-[1.05] text-[#F8FAFC]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                The notch that{" "}
                <span
                  className="inline-grid grid-cols-2 gap-[3px] w-[0.72em] h-[0.72em] align-middle mx-1 -translate-y-[0.05em]"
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
                className="mt-2 sm:mt-3 text-[30px] sm:text-[44px] lg:text-[52px] font-medium tracking-[-0.03em] leading-[1.08] text-[#F8FAFC]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span>Built for your </span>
                <motion.span
                  layout={!reducedMotion}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="inline-flex items-baseline align-baseline"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeWord}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
                      }
                      transition={{
                        duration: reducedMotion ? 0 : 0.22,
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
            </motion.div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.07, ease: EASE }}
              className="mt-5 text-[15.5px] sm:text-[17.5px] leading-[1.6] max-w-[600px] mx-auto text-[#E2E8F0]"
            >
              Craya keeps music, focus timers, tasks, AI tools, and clipboard
              history tucked at the top of your Windows screen until you hover or
              press{" "}
              <span className="inline-flex items-center gap-1 align-middle mx-0.5">
                <kbd className="keycap !bg-[#181D24] !text-[#F8FAFC] !border-white/20">
                  Win
                </kbd>
                <kbd className="keycap !bg-[#181D24] !text-[#F8FAFC] !border-white/20">
                  `
                </kbd>
              </span>
              .
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.13, ease: EASE }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href="#pricing"
                className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full text-[14.5px] font-semibold no-underline bg-[#F8FAFC] text-[#0D0F12] hover:bg-white active:scale-[0.98] transition-[transform,background-color]"
              >
                <span>Get Craya</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.7}
                />
              </a>
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-[14.5px] font-medium no-underline border border-white/25 bg-[#0D0F12]/55 backdrop-blur-md text-[#F8FAFC] hover:bg-[#0D0F12]/75 active:scale-[0.98] transition-[transform,background-color]"
              >
                <span>Try the notch</span>
                <ArrowDown className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </motion.div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.19, ease: EASE }}
              className="mt-4 text-[13px] text-[#CBD5E1]"
            >
              Version 1.3.0 · $5.50 one-time · 1 license key (2 PCs) · Lifetime
              updates
            </motion.p>
          </motion.div>

          {/* Bottom-Edge Meta Strip */}
          <div className="relative z-10 max-w-[1280px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 pt-4 text-[12px] font-mono text-[#CBD5E1]">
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
              <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.6} />
            </a>
          </div>
        </section>

        {/* Full Interactive Windows Notch Stage */}
        <InteractiveNotchStage />

        {/* Interactive 4-Module Hardware Rail */}
        <FeatureShowcase />

        {/* Varied Bento Grid */}
        <MoreFeaturesGrid />

        {/* Pricing, FAQ, and Footer */}
        <PricingAndFaq />
      </main>
    </div>
  );
}