import React from "react";
import Image from "next/image";

interface CrayaLogoProps {
  size?: number;
  showWordmark?: boolean;
  priority?: boolean;
  className?: string;
}

export function CrayaMark({
  size = 24,
  priority = false,
}: {
  size?: number;
  priority?: boolean;
}) {
  return (
    <Image
      src="/craya-logo.png"
      alt="Craya logo"
      width={size}
      height={size}
      priority={priority}
      className="shrink-0 object-contain select-none"
    />
  );
}

export function CrayaLogo({
  size = 24,
  showWordmark = true,
  priority = false,
  className = "",
}: CrayaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <CrayaMark size={size} priority={priority} />
      {showWordmark && (
        <span
          className="text-[18px] tracking-[-0.01em] font-semibold leading-none select-none"
          style={{ fontFamily: "var(--font-pixel)" }}
        >
          <span style={{ color: "var(--accent-text)" }}>Cra</span>
          <span style={{ color: "var(--text)" }}>ya</span>
        </span>
      )}
    </span>
  );
}
