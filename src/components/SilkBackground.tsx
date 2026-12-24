"use client";

import React from "react";

interface SilkBackgroundProps {
  theme: "light" | "dark";
}

/**
 * Calm layered tonal backdrop anchored to deep obsidian (#0D0F12) in dark mode
 * and neutral slate in light mode, with zero looping GPU work.
 */
export function SilkBackground({ theme }: SilkBackgroundProps) {
  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        backgroundColor: isLight ? "#F8FAFC" : "#0D0F12",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? "linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)"
            : "linear-gradient(180deg, #0D0F12 0%, #101318 100%)",
        }}
      />
    </div>
  );
}
