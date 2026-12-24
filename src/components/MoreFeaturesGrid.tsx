"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Download,
  FolderUp,
  Languages,
  LayoutGrid,
  Maximize2,
  Moon,
  Timer,
  X,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ShowcaseItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "overview",
    tag: "Overview",
    title: "Your whole desktop hub in one glance",
    description:
      "Check what is playing, local time and weather, Wi-Fi, Bluetooth, microphone status, and live CPU, memory, and network readouts without leaving your screen.",
    src: "/more/overview-hud.jpg",
    alt: "Craya Overview HUD floating over a desktop screen with media controls, local clock, quick toggles, and system stats",
    icon: LayoutGrid,
  },
  {
    id: "insomnia",
    tag: "Smart Insomnia",
    title: "Keep your screen awake on your terms",
    description:
      "Pick a quick wake duration, keep your screen unlocked while AI agents run in the background, and let Battery Saver manage power automatically.",
    src: "/more/smart-insomnia.jpg",
    alt: "Craya Smart Insomnia panel showing duration presets, screen unlock toggle, AI agent auto-wake, and battery saver power slider",
    icon: Moon,
  },
  {
    id: "system",
    tag: "System Monitor",
    title: "Spot heavy processes in real time",
    description:
      "Watch live CPU, GPU, and memory rings alongside a sorted list of your heaviest running apps so you know what is slowing down your PC.",
    src: "/more/system-monitor.jpg",
    alt: "Craya System Monitor displaying circular CPU, GPU, and memory gauges next to top running processes",
    icon: Cpu,
  },
  {
    id: "timer",
    tag: "Focus Timer",
    title: "Lock in with a draggable focus ring",
    description:
      "Adjust your focus block by dragging the ring or scrolling, pick presets from 1 to 45 minutes, and track your daily completed sessions.",
    src: "/more/focus-timer.jpg",
    alt: "Craya Focus Timer featuring an interactive 25-minute ring, duration presets, start button, and daily session count",
    icon: Timer,
  },
  {
    id: "dropshelf",
    tag: "Drop Shelf",
    title: "Send files to your phone over Wi-Fi",
    description:
      "Drag files onto the top notch to generate a local QR code and link so any phone or tablet on the same Wi-Fi network can download them immediately.",
    src: "/more/drop-shelf.jpg",
    alt: "Craya Drop Shelf showing a local Wi-Fi QR code scanner, transfer instructions, and copy link button",
    icon: FolderUp,
  },
  {
    id: "calendar",
    tag: "Calendar",
    title: "Plan your day right from the top bar",
    description:
      "Browse the monthly calendar, add timed tasks with reminders, and check off today's schedule without opening a separate planner.",
    src: "/more/calendar-tasks.jpg",
    alt: "Craya Calendar view showing December 2026 dates alongside daily tasks and reminder controls",
    icon: Calendar,
  },
  {
    id: "translate",
    tag: "Translate",
    title: "Translate across 28 languages instantly",
    description:
      "Paste text, auto-detect the source language, and copy the translation in one click right inside the notch.",
    src: "/more/translate.jpg",
    alt: "Craya Translate panel with auto-detect source input, target language selector, and one-click copy",
    icon: Languages,
  },
  {
    id: "downloads",
    tag: "Downloads",
    title: "Reach your latest downloads faster",
    description:
      "See recent files and file sizes the moment they finish saving, jump straight to their folder, or clear the list in one tap.",
    src: "/more/downloads.jpg",
    alt: "Craya Downloads panel listing recent files, file sizes, and folder shortcut buttons",
    icon: Download,
  },
  {
    id: "screentime",
    tag: "Screen Time",
    title: "See where your screen time goes",
    description:
      "Track daily, weekly, and monthly active screen time, category shares, and your most used apps in real time.",
    src: "/more/screen-time.jpg",
    alt: "Craya Screen Time dashboard showing total active hours, category donut chart, and most used apps",
    icon: Clock,
  },
];

export function MoreFeaturesGrid() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [activeModalIdx, setActiveModalIdx] = useState<number | null>(null);

  const activeItem = SHOWCASE_ITEMS[activeIdx] ?? SHOWCASE_ITEMS[0]!;
  const activeNum = String(activeIdx + 1).padStart(2, "0");

  const goPrev = () =>
    setActiveIdx(
      (prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length
    );
  const goNext = () =>
    setActiveIdx((prev) => (prev + 1) % SHOWCASE_ITEMS.length);

  useEffect(() => {
    if (activeModalIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModalIdx(null);
      if (e.key === "ArrowRight") {
        setActiveModalIdx((prev) =>
          prev === null ? null : (prev + 1) % SHOWCASE_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveModalIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModalIdx]);

  const activeModalItem =
    activeModalIdx !== null ? SHOWCASE_ITEMS[activeModalIdx] ?? null : null;

  return (
    <section
      id="more"
      className="border-t py-20 sm:py-24 px-5 sm:px-6"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="max-w-[1120px] mx-auto">
        {/* Header & Underline Icon Dock */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-6 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="max-w-[520px]">
            <h2
              className="text-[28px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.15]"
              style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
            >
              Everything you need, one hover away
            </h2>
            <p
              className="mt-3 text-[15px] leading-[1.6]"
              style={{ color: "var(--dim)" }}
            >
              Switch modules with the bar below or open any view full screen.
            </p>
          </div>

          {/* Icon-only notch switcher along the hairline */}
          <div
            className="flex items-center gap-1 overflow-x-auto pb-1 -mb-1 self-start lg:self-end"
            role="tablist"
            aria-label="Select Craya module preview"
          >
            {SHOWCASE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  title={item.tag}
                  aria-label={item.tag}
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className="relative w-10 h-10 rounded-[8px] flex items-center justify-center shrink-0 transition-colors cursor-pointer hover:text-[var(--text)]"
                  style={{
                    color: active ? "var(--text)" : "var(--faint)",
                  }}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  {active && (
                    <motion.span
                      layoutId="moreDockUnderline"
                      transition={{ duration: 0.22, ease: EASE }}
                      className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Open Featured Stage (Borderless Curved Screenshot) */}
        <div className="mt-8">
          <div className="relative aspect-[16/9] w-full rounded-[20px] overflow-hidden bg-[#13171D]">
            <AnimatePresence mode="wait">
              <motion.button
                key={activeItem.id}
                type="button"
                onClick={() => setActiveModalIdx(activeIdx)}
                aria-label={`Open full preview of ${activeItem.title}`}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                }
                transition={{ duration: 0.24, ease: EASE }}
                className="group relative block w-full h-full p-0 border-0 cursor-pointer text-left"
              >
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  unoptimized
                  priority={activeIdx === 0}
                  sizes="(max-width: 1120px) 100vw, 1120px"
                  className="object-cover object-top"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-4 h-9 px-3 rounded-[8px] bg-[#0D0F12]/80 text-[#F8FAFC] text-[13px] font-medium inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Full view</span>
                </span>
              </motion.button>
            </AnimatePresence>
          </div>

          {/* Open Editorial Caption Bar */}
          <div
            className="mt-5 pb-8 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{ borderColor: "var(--line)" }}
          >
            <div className="max-w-[68ch]">
              <div className="flex items-center gap-2.5 text-[13px]">
                <span
                  className="font-mono text-[12px] tabular-nums"
                  style={{ color: "var(--accent-text)" }}
                >
                  {activeNum}
                </span>
                <span style={{ color: "var(--faint)" }}>/</span>
                <span style={{ color: "var(--dim)" }}>{activeItem.tag}</span>
              </div>
              <h3
                className="mt-1.5 text-[20px] sm:text-[22px] font-medium leading-snug"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--text)",
                }}
              >
                {activeItem.title}
              </h3>
              <p
                className="mt-1 text-[14.5px] leading-[1.6]"
                style={{ color: "var(--dim)" }}
              >
                {activeItem.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous module"
                className="w-9 h-9 rounded-[8px] border flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--surface-muted)]"
                style={{
                  borderColor: "var(--line-strong)",
                  color: "var(--text)",
                }}
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next module"
                className="w-9 h-9 rounded-[8px] border flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--surface-muted)]"
                style={{
                  borderColor: "var(--line-strong)",
                  color: "var(--text)",
                }}
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Borderless 3-Column Overview Strip (No Boxes, Pure Curved Previews) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
          {SHOWCASE_ITEMS.map((item, idx) => {
            const active = idx === activeIdx;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="group text-left cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 rounded-[12px]"
              >
                <div
                  className={`relative aspect-[16/9] w-full rounded-[14px] overflow-hidden bg-[#13171D] transition-opacity duration-200 ${
                    active ? "opacity-100 ring-2 ring-[var(--accent)]" : "opacity-80 group-hover:opacity-100"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    quality={90}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span
                    className="text-[14.5px] font-medium transition-colors"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: active ? "var(--text)" : "var(--dim)",
                    }}
                  >
                    {item.tag}
                  </span>
                  <span
                    className="font-mono text-[12px] tabular-nums"
                    style={{ color: active ? "var(--accent-text)" : "var(--faint)" }}
                  >
                    {num}
                  </span>
                </div>
                <p
                  className="mt-0.5 text-[13px] leading-[1.5]"
                  style={{ color: "var(--faint)" }}
                >
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activeModalItem && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            onClick={() => setActiveModalIdx(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="moreLightboxTitle"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6, scale: 0.98 }
              }
              transition={{ duration: 0.22, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[1280px]"
            >
              <div className="relative aspect-[16/9] w-full rounded-[16px] overflow-hidden bg-[#13171D]">
                <Image
                  src={activeModalItem.src}
                  alt={activeModalItem.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => setActiveModalIdx(null)}
                  aria-label="Close preview"
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-[8px] border border-white/15 bg-[#0D0F12]/90 text-[#F8FAFC] flex items-center justify-center cursor-pointer transition-colors hover:bg-[#181D24]"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div
                className="mt-4 pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                style={{ borderColor: "var(--line)" }}
              >
                <div>
                  <h3
                    id="moreLightboxTitle"
                    className="text-[18px] font-medium text-[#F8FAFC]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {activeModalItem.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#94A3B8] max-w-[68ch]">
                    {activeModalItem.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setActiveModalIdx((prev) =>
                        prev === null
                          ? null
                          : (prev - 1 + SHOWCASE_ITEMS.length) %
                            SHOWCASE_ITEMS.length
                      )
                    }
                    className="w-9 h-9 rounded-[8px] border flex items-center justify-center cursor-pointer transition-colors hover:bg-[#181D24]"
                    style={{
                      borderColor: "var(--line-strong)",
                      backgroundColor: "var(--surface)",
                      color: "var(--text)",
                    }}
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setActiveModalIdx((prev) =>
                        prev === null
                          ? null
                          : (prev + 1) % SHOWCASE_ITEMS.length
                      )
                    }
                    className="w-9 h-9 rounded-[8px] border flex items-center justify-center cursor-pointer transition-colors hover:bg-[#181D24]"
                    style={{
                      borderColor: "var(--line-strong)",
                      backgroundColor: "var(--surface)",
                      color: "var(--text)",
                    }}
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
