"use client";

import React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface SilkBackgroundProps {
  theme: "light" | "dark";
}

/**
 * Layered sculptural backdrop anchored to deep midnight obsidian (#0D0F12) in dark mode
 * and clean neutral slate in light mode, with smooth scroll-linked depth.
 */
export function SilkBackground({ theme }: SilkBackgroundProps) {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  const layer1Y = useTransform(smoothScroll, [0, 1], [0, -90]);
  const layer2Y = useTransform(smoothScroll, [0, 1], [0, 75]);
  const layer3Y = useTransform(smoothScroll, [0, 1], [0, -140]);
  const layer1Rotate = useTransform(smoothScroll, [0, 1], [0, 5]);
  const layer2Rotate = useTransform(smoothScroll, [0, 1], [0, -6]);

  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background: isLight
          ? "linear-gradient(155deg, #F8FAFC 0%, #F1F5F9 52%, #EDF3F0 100%)"
          : "linear-gradient(155deg, #0D0F12 0%, #0D0F12 58%, #10151B 100%)",
      }}
    >
      {/* Layer 1: Upper-left sweeping fold */}
      <motion.div
        style={{
          y: reducedMotion ? 0 : layer1Y,
          rotate: reducedMotion ? 0 : layer1Rotate,
        }}
        className="absolute -top-[18%] -left-[14%] w-[78vw] min-w-[680px] max-w-[1180px] aspect-[4/3]"
      >
        <motion.svg
          viewBox="0 0 900 700"
          fill="none"
          className="w-full h-full"
          animate={
            reducedMotion
              ? { x: 0, y: 0, scale: 1 }
              : {
                x: [0, 26, -12, 0],
                y: [0, 18, -10, 0],
                scale: [1, 1.03, 0.99, 1],
              }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <defs>
            <linearGradient id="silkFoldA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop
                offset="0%"
                stopColor={isLight ? "#E2E8F0" : "#181D24"}
                stopOpacity={isLight ? "0.65" : "0.85"}
              />
              <stop
                offset="52%"
                stopColor={isLight ? "#E8F0EC" : "#13171D"}
                stopOpacity={isLight ? "0.45" : "0.6"}
              />
              <stop
                offset="100%"
                stopColor={isLight ? "#F8FAFC" : "#0D0F12"}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M-60 90 C 160 20, 320 260, 560 210 C 760 168, 860 360, 760 560 C 660 720, 290 660, 80 540 C -80 448, -120 220, -60 90 Z"
            fill="url(#silkFoldA)"
          />
        </motion.svg>
      </motion.div>

      {/* Layer 2: Right sculptural ribbon fold */}
      <motion.div
        style={{
          y: reducedMotion ? 0 : layer2Y,
          rotate: reducedMotion ? 0 : layer2Rotate,
        }}
        className="absolute -top-[8%] -right-[16%] w-[74vw] min-w-[640px] max-w-[1120px] aspect-[4/3]"
      >
        <motion.svg
          viewBox="0 0 900 700"
          fill="none"
          className="w-full h-full"
          animate={
            reducedMotion
              ? { x: 0, y: 0, scale: 1 }
              : {
                x: [0, -28, 14, 0],
                y: [0, 22, -14, 0],
                scale: [1, 0.98, 1.03, 1],
              }
          }
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <defs>
            <linearGradient id="silkFoldB" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop
                offset="0%"
                stopColor={isLight ? "#EDE9FE" : "#7C3AED"}
                stopOpacity={isLight ? "0.55" : "0.1"}
              />
              <stop
                offset="55%"
                stopColor={isLight ? "#E2E8F0" : "#181D24"}
                stopOpacity={isLight ? "0.5" : "0.7"}
              />
              <stop
                offset="100%"
                stopColor={isLight ? "#F8FAFC" : "#0D0F12"}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M190 40 C 410 -40, 690 80, 840 240 C 970 380, 820 620, 560 650 C 340 676, 220 510, 120 360 C 40 240, 50 92, 190 40 Z"
            fill="url(#silkFoldB)"
          />
        </motion.svg>
      </motion.div>

      {/* Layer 3: Lower diagonal ridge */}
      <motion.div
        style={{
          y: reducedMotion ? 0 : layer3Y,
        }}
        className="absolute -bottom-[24%] left-[8%] w-[86vw] min-w-[740px] max-w-[1340px] aspect-[16/9]"
      >
        <motion.svg
          viewBox="0 0 1200 640"
          fill="none"
          className="w-full h-full"
          animate={
            reducedMotion
              ? { x: 0, y: 0 }
              : {
                x: [0, 22, -18, 0],
                y: [0, -16, 12, 0],
              }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <defs>
            <linearGradient id="silkFoldC" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop
                offset="0%"
                stopColor={isLight ? "#E2E8F0" : "#13171D"}
                stopOpacity={isLight ? "0.55" : "0.75"}
              />
              <stop
                offset="48%"
                stopColor={isLight ? "#E9D5FF" : "#8B5CF6"}
                stopOpacity={isLight ? "0.45" : "0.08"}
              />
              <stop
                offset="100%"
                stopColor={isLight ? "#F8FAFC" : "#0D0F12"}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M40 520 C 240 290, 510 380, 740 210 C 940 62, 1130 140, 1180 320 C 1220 465, 1020 620, 680 610 C 370 600, 140 610, 40 520 Z"
            fill="url(#silkFoldC)"
          />
        </motion.svg>
      </motion.div>

      {/* Soft diffuser veil (gradient instead of full-screen backdrop-blur for smooth 60fps scrolling) */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? "radial-gradient(ellipse 80% 70% at 50% 40%, rgba(248, 250, 252, 0.25) 0%, rgba(248, 250, 252, 0.55) 100%)"
            : "radial-gradient(ellipse 80% 70% at 50% 40%, rgba(13, 15, 18, 0.35) 0%, rgba(13, 15, 18, 0.72) 100%)",
        }}
      />
    </div>
  );
}