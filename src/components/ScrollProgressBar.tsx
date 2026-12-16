"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, var(--accent), rgba(0, 255, 135, 0.85))",
        boxShadow: "0 0 10px rgba(0, 255, 135, 0.35)",
      }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none"
    />
  );
}