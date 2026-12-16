"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function InteractiveNotchStage() {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [nearView, setNearView] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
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
    observer.observe(stage);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
  });
  const stageScale = useTransform(smoothProgress, [0, 1], [0.97, 1]);
  const stageY = useTransform(smoothProgress, [0, 1], [22, 0]);

  const togglePlay = () => {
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

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  return (
    <section id="demo" ref={stageRef} className="py-16 sm:py-24 px-4 sm:px-6">
      <motion.div
        style={reducedMotion ? {} : { scale: stageScale, y: stageY }}
        className="max-w-[1060px] mx-auto"
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.36, ease: EASE }}
          className="mb-6"
        >
          <h2
            className="text-[28px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.15]"
            style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
          >
            Demo video
          </h2>
          <p className="mt-1.5 text-[15px]" style={{ color: "var(--dim)" }}>
            See how Craya floats at the top of your Windows screen and expands in one click.
          </p>
        </motion.div>

        {/* Borderless, no-background, curved-edge demo video */}
        <div className="relative group rounded-[24px] overflow-hidden border-0 bg-transparent shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
          <video
            ref={videoRef}
            src={nearView ? "/preview.mp4" : undefined}
            loop
            muted={muted}
            playsInline
            preload={nearView ? "metadata" : "none"}
            aria-label="Craya Windows notch demo video"
            className="block w-full h-auto aspect-[2560/1352] rounded-[24px] border-0 outline-none bg-[#13171D]"
          />

          <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute demo video" : "Mute demo video"}
              className="w-9 h-9 rounded-full bg-[#0D0F12]/75 backdrop-blur-md text-[#F8FAFC] flex items-center justify-center cursor-pointer hover:bg-[#0D0F12]"
            >
              {muted ? (
                <VolumeX className="w-4 h-4" strokeWidth={1.7} />
              ) : (
                <Volume2 className="w-4 h-4" strokeWidth={1.7} />
              )}
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause demo video" : "Play demo video"}
              className="w-9 h-9 rounded-full bg-[#0D0F12]/75 backdrop-blur-md text-[#F8FAFC] flex items-center justify-center cursor-pointer hover:bg-[#0D0F12]"
            >
              {playing ? (
                <Pause className="w-4 h-4" strokeWidth={1.7} />
              ) : (
                <Play className="w-4 h-4 ml-0.5" strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
