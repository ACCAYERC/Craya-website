"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Disc3,
  Download,
  Languages,
  Pause,
  Play,
  Sparkles,
  Timer,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const FEATURE_ITEMS = [
  {
    id: "music" as const,
    num: "01",
    title: "Keep your music close",
    desc: "See what is playing and pause or skip without leaving your current window.",
    icon: Disc3,
    videoSrc: "/music-demo.mp4",
    videoLabel: "Music playback demo in Craya",
  },
  {
    id: "ai" as const,
    num: "02",
    title: "Your AI tools, found for you",
    desc: "Craya scans for desktop AI apps on your PC and puts them one click away.",
    icon: Sparkles,
    videoSrc: "/agentic-demo.mp4",
    videoLabel: "AI agents demo in Craya",
  },
  {
    id: "focus" as const,
    num: "03",
    title: "Start a focus timer",
    desc: "Pull the timer out when you want it visible, or keep it inside the notch. Seven styles included.",
    icon: Timer,
    videoSrc: "/promodoro-demo.mp4",
    videoLabel: "Focus timer demo in Craya",
  },
  {
    id: "downloads" as const,
    num: "04",
    title: "See downloads",
    desc: "Keep your recent downloaded files one hover away so you can open, preview, or drag them without digging through folders.",
    icon: Download,
    videoSrc: "/downloads-demo.mp4",
    videoLabel: "Recent downloads demo in Craya",
  },
  {
    id: "translation" as const,
    num: "05",
    title: "Custom translation",
    desc: "Translate text across more than 25 languages right inside the notch, with no extra browser tabs.",
    icon: Languages,
    videoSrc: "/translation-demo.mp4",
    videoLabel: "Custom translation demo in Craya",
  },
];

function VideoDemoFrame({
  src,
  label,
  reducedMotion,
}: {
  src: string;
  label: string;
  reducedMotion: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [nearView, setNearView] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setNearView(true);
          if (!reducedMotion && videoRef.current?.paused) {
            void videoRef.current.play().then(() => setPlaying(true)).catch(() => {});
          }
        } else if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
          setPlaying(false);
        }
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [reducedMotion, src]);

  const toggleVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <motion.div
      ref={containerRef}
      key={src}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: EASE }}
      className="relative group rounded-[24px] overflow-hidden border-0 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
    >
      <video
        ref={videoRef}
        src={nearView ? src : undefined}
        loop
        muted
        playsInline
        preload={nearView ? "metadata" : "none"}
        aria-label={label}
        className="block w-full h-auto aspect-[16/9] rounded-[24px] border-0 outline-none bg-[#13171D]"
      />
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-[#0D0F12]/75 backdrop-blur-md text-[#F8FAFC] flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
      >
        {playing ? (
          <Pause className="w-4 h-4" strokeWidth={1.7} />
        ) : (
          <Play className="w-4 h-4 ml-0.5" strokeWidth={1.7} />
        )}
      </button>
    </motion.div>
  );
}

export function FeatureShowcase() {
  const reducedMotion = useReducedMotion();
  const [activeFeature, setActiveFeature] =
    useState<(typeof FEATURE_ITEMS)[number]["id"]>("music");

  const activeItem =
    FEATURE_ITEMS.find((item) => item.id === activeFeature) ?? FEATURE_ITEMS[0]!;

  return (
    <section
      id="features"
      className="border-t py-20 sm:py-24 px-5 sm:px-6"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="max-w-[1120px] mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: EASE }}
          className="max-w-[540px] mb-10"
        >
          <h2
            className="text-[28px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.15]"
            style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
          >
            Five everyday tools inside one top bar
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.6]" style={{ color: "var(--dim)" }}>
            Select a module on the left to test how each part works inside Craya.
          </p>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.06, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Rail */}
          <div className="lg:col-span-5 space-y-2">
            {FEATURE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const active = activeFeature === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFeature(item.id)}
                  initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.04, ease: EASE }}
                  className="relative w-full rounded-[12px] border p-4 text-left transition-[colors,transform] active:scale-[0.99] cursor-pointer"
                  style={{
                    borderColor: active ? "var(--line-strong)" : "transparent",
                    backgroundColor: active ? "var(--surface)" : "transparent",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="featureActiveBar"
                      transition={{ duration: 0.24, ease: EASE }}
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  )}
                  <div className="flex items-start gap-3 pl-1.5">
                    <div
                      className="w-8 h-8 rounded-[8px] border flex items-center justify-center shrink-0 mt-0.5 transition-colors"
                      style={{
                        borderColor: "var(--line)",
                        backgroundColor: active
                          ? "var(--accent-soft)"
                          : "var(--surface-muted)",
                        color: active ? "var(--accent-text)" : "var(--dim)",
                      }}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-[11px]"
                          style={{ color: "var(--faint)" }}
                        >
                          {item.num}
                        </span>
                        <h3
                          className="text-[15.5px] font-medium"
                          style={{ color: "var(--text)" }}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p
                        className="mt-1 text-[13.5px] leading-relaxed"
                        style={{ color: "var(--dim)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Borderless Curved Video Showcase */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <VideoDemoFrame
                key={activeItem.id}
                src={activeItem.videoSrc}
                label={activeItem.videoLabel}
                reducedMotion={Boolean(reducedMotion)}
              />
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
