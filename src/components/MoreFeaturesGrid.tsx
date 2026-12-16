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
  Layers,
  LayoutGrid,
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
  const [filter, setFilter] = useState<string>("all");
  const [activeModalIdx, setActiveModalIdx] = useState<number | null>(null);

  const visibleItems =
    filter === "all"
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.id === filter);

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

  const filterTabs = [
    { id: "all", label: "All views", icon: Layers },
    ...SHOWCASE_ITEMS.map((item) => ({
      id: item.id,
      label: item.tag,
      icon: item.icon,
    })),
  ];

  return (
    <section
      id="more"
      className="w-full border-t py-16 sm:py-20"
      style={{ borderColor: "var(--line)" }}
    >
      {/* Full-Width Header Bar */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.36, ease: EASE }}
        className="w-full px-5 sm:px-8 lg:px-10 pb-8 border-b flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="max-w-[600px]">
          <h2
            className="text-[28px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.15]"
            style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
          >
            Everything you need, one hover away
          </h2>
          <p
            className="mt-3 text-[15.5px] leading-[1.6]"
            style={{ color: "var(--dim)" }}
          >
            Small everyday utilities built right into the Craya bar. Pick an icon to filter or click any view to inspect it up close.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full border self-start"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
          }}
          role="tablist"
          aria-label="Filter utility views"
        >
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                title={tab.label}
                aria-label={tab.label}
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className="relative w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer"
                style={{
                  color: active ? "var(--accent-text)" : "var(--dim)",
                }}
              >
                {active && (
                  <motion.span
                    layoutId="moreFilterPill"
                    transition={{ duration: 0.22, ease: EASE }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: "var(--surface-muted)" }}
                  />
                )}
                <Icon className="relative z-10 w-4 h-4" strokeWidth={1.6} />
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Full-Width Segmented Grid */}
      <motion.div
        layout={!reducedMotion}
        className={`w-full grid ${visibleItems.length === 1
            ? "grid-cols-1"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
      >
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item, idx) => {
            const Icon = item.icon;
            const fullIndex = SHOWCASE_ITEMS.findIndex(
              (entry) => entry.id === item.id
            );
            return (
              <motion.article
                key={item.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.98 }
                }
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx, 5) * 0.035,
                  ease: EASE,
                }}
                className="group flex flex-col justify-between p-6 sm:p-8 border-b border-r"
                style={{ borderColor: "var(--line)" }}
              >
                <div>
                  {/* Top Segment Line */}
                  <div
                    className="flex items-center gap-2 pb-3.5 mb-5 border-b text-[12px] font-medium"
                    style={{
                      borderColor: "var(--line)",
                      color: "var(--accent-text)",
                    }}
                  >
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                    <span>{item.tag}</span>
                  </div>

                  {/* Borderless Curved Card Image */}
                  <button
                    type="button"
                    onClick={() => setActiveModalIdx(fullIndex)}
                    aria-label={`Inspect ${item.title}`}
                    className="relative w-full aspect-[16/9] rounded-[16px] overflow-hidden border-0 p-0 cursor-pointer text-left block focus-visible:outline-2"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      quality={80}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                      className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </button>
                </div>

                {/* Bottom Text Segment Line */}
                <div
                  className="pt-4 mt-5 border-t"
                  style={{ borderColor: "var(--line)" }}
                >
                  <h3
                    className="text-[18px] font-medium tracking-[-0.02em] leading-snug"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--text)",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-1.5 text-[14px] leading-[1.6]"
                    style={{ color: "var(--dim)" }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activeModalItem && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            onClick={() => setActiveModalIdx(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="moreLightboxTitle"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.98 }
              }
              transition={{ duration: 0.24, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[1280px]"
            >
              <div
                className="relative aspect-[16/9] w-full rounded-[16px] overflow-hidden border"
                style={{ borderColor: "var(--line)" }}
              >
                <Image
                  src={activeModalItem.src}
                  alt={activeModalItem.alt}
                  fill
                  quality={85}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => setActiveModalIdx(null)}
                  aria-label="Close preview"
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#0D0F12]/85 text-[#F8FAFC] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.7} />
                </button>
              </div>

              <div
                className="mt-4 pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                style={{ borderColor: "var(--line)" }}
              >
                <div>
                  <h3
                    id="moreLightboxTitle"
                    className="text-[19px] font-medium text-[#F8FAFC]"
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
                          ? 0
                          : (prev - 1 + SHOWCASE_ITEMS.length) %
                          SHOWCASE_ITEMS.length
                      )
                    }
                    className="w-9 h-9 rounded-full border border-white/15 bg-[#13171D] text-[#F8FAFC] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.7} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setActiveModalIdx((prev) =>
                        prev === null ? 0 : (prev + 1) % SHOWCASE_ITEMS.length
                      )
                    }
                    className="w-9 h-9 rounded-full border border-white/15 bg-[#13171D] text-[#F8FAFC] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.7} />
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