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
  desktopSpan: string;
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
    desktopSpan: "lg:col-span-4",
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
    desktopSpan: "lg:col-span-2",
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
    desktopSpan: "lg:col-span-2",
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
    desktopSpan: "lg:col-span-2",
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
    desktopSpan: "lg:col-span-2",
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
    desktopSpan: "lg:col-span-3",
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
    desktopSpan: "lg:col-span-3",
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
    desktopSpan: "lg:col-span-3",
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
    desktopSpan: "lg:col-span-3",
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

  const activeTabLabel =
    filterTabs.find((tab) => tab.id === filter)?.label ?? "All views";

  return (
    <section
      id="more"
      className="border-t py-20 sm:py-24 px-5 sm:px-6"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="max-w-[1120px] mx-auto">
        {/* Aligned Section Header & Compact Icon Filter Bar */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="max-w-[540px]">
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
              Small everyday utilities inside the same top bar. Filter by icon or open any view to inspect it up close.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2 self-start lg:self-end">
            <span
              className="font-mono text-[12px] tabular-nums"
              style={{ color: "var(--faint)" }}
            >
              {activeTabLabel} · {visibleItems.length}{" "}
              {visibleItems.length === 1 ? "view" : "views"}
            </span>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[12px] border"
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
                    className="relative w-8 h-8 rounded-[8px] flex items-center justify-center transition-colors cursor-pointer"
                    style={{
                      color: active ? "var(--accent-text)" : "var(--dim)",
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="moreFilterPill"
                        transition={{ duration: 0.22, ease: EASE }}
                        className="absolute inset-0 rounded-[8px] border"
                        style={{
                          backgroundColor: "var(--surface-muted)",
                          borderColor: "var(--line-strong)",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
                        }}
                      />
                    )}
                    <Icon className="relative z-10 w-4 h-4" strokeWidth={1.5} />
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Varied 6-Column Rhythmic Grid (4+2, 2+2+2, 3+3, 3+3) */}
        <motion.div
          layout={!reducedMotion}
          className={`grid gap-4 sm:gap-5 ${
            visibleItems.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-6"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => {
              const Icon = item.icon;
              const fullIndex = SHOWCASE_ITEMS.findIndex(
                (entry) => entry.id === item.id
              );
              const num = String(fullIndex + 1).padStart(2, "0");
              const spanClass =
                visibleItems.length === 1
                  ? "col-span-1"
                  : `col-span-1 ${item.desktopSpan}`;

              return (
                <motion.article
                  key={item.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.98 }
                  }
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(idx, 5) * 0.04,
                    ease: EASE,
                  }}
                  className={`${spanClass} group flex flex-col rounded-[16px] border p-4 sm:p-5 transition-colors hover:border-[var(--line-strong)]`}
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--line)",
                  }}
                >
                  {/* Quiet Header Meta */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-flex items-center gap-2 text-[13px] font-medium"
                      style={{ color: "var(--dim)" }}
                    >
                      <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      <span>{item.tag}</span>
                    </span>
                    <span
                      className="font-mono text-[12px] tabular-nums"
                      style={{ color: "var(--faint)" }}
                    >
                      {num}
                    </span>
                  </div>

                  {/* Nested Radius Image Frame (16 outer - 16/20 padding -> 12 inner) */}
                  <button
                    type="button"
                    onClick={() => setActiveModalIdx(fullIndex)}
                    aria-label={`Inspect ${item.title}`}
                    className="relative w-full aspect-[16/9] rounded-[10px] overflow-hidden border p-0 cursor-pointer text-left block focus-visible:outline-2"
                    style={{
                      borderColor: "var(--line)",
                      backgroundColor: "var(--surface-muted)",
                    }}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      quality={90}
                      sizes={
                        item.desktopSpan === "lg:col-span-4"
                          ? "(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 720px"
                          : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
                      }
                      className="object-cover object-top"
                    />
                  </button>

                  {/* Copy */}
                  <div className="mt-4 flex-1 flex flex-col">
                    <h3
                      className="text-[16px] font-medium leading-snug"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--text)",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-1.5 text-[13.5px] leading-[1.6]"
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
            className="fixed inset-0 z-50 bg-black/88 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="moreLightboxTitle"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.98 }
              }
              transition={{ duration: 0.22, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[1280px]"
            >
              <div
                className="relative aspect-[16/9] w-full rounded-[16px] overflow-hidden border"
                style={{ borderColor: "var(--line-strong)" }}
              >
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
