"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUp,
  Check,
  HardDrive,
  KeyRound,
  Monitor,
  Plus,
  X,
} from "lucide-react";
import { CrayaLogo, CrayaMark } from "./CrayaLogo";

const EASE = [0.22, 1, 0.36, 1] as const;
const TOTAL_SLOTS = 25;
const REGULAR_PRICE = "$5.50";
const LAUNCH_PRICE = "$3.85";

const FAQS = [
  {
    q: "What is CRAYA?",
    a: "CRAYA is a light Windows notch HUD built with Tauri and Rust. Hover, click, or press Alt+Space to open it. It keeps AI agents, calls, media, stats, wake-lock, and files handy.",
  },
  {
    q: "Which operating systems are supported?",
    a: "CRAYA runs on 64-bit Windows using native Win32, Windows Media Session, and Core Audio. It works across single and multi-monitor setups.",
  },
  {
    q: "How do I open and hide the Notch HUD?",
    a: "Move your cursor to the top center, click the pill, or press Alt+Space (or Shift shortcuts) to open it. Press Esc or click outside to close it.",
  },
  {
    q: "Which AI coding agents and IDEs does CRAYA track?",
    a: "It tracks Google Antigravity, Kilo Code, Claude Code, Cursor, and OpenAI Codex. You can see live status, active files or commands, models, steps, tokens, and activity.",
  },
  {
    q: "Do I need to run commands after clicking \"Install Hooks\"?",
    a: "No. Clicking Install Hooks sets up the local runner and hooks for Claude Code, Cursor, and Codex automatically. Antigravity IDE and Kilo Code work from local logs with no extra setup.",
  },
  {
    q: "Can I approve or deny AI permission prompts directly from the Notch?",
    a: "Yes. When a hooked CLI agent asks for tool or command approval, the Notch highlights it. You can pick Allow, Always allow, or Deny right in the Agents tab.",
  },
  {
    q: "How does automatic Voice Call detection work?",
    a: "CRAYA uses Windows Core Audio and active window checks to spot calls on WhatsApp, Meet, Zoom, Teams, Discord, Slack, Telegram, and browsers. It avoids false triggers during music or video, and lets you mute your mic.",
  },
  {
    q: "How does Media & Lyrics tracking work?",
    a: "It reads your active Windows Media Session like Spotify, Chrome, Edge, or YouTube Music. You get artwork, playback controls, seeking, and synced scrolling lyrics.",
  },
  {
    q: "What is Smart Insomnia?",
    a: "Smart Insomnia keeps your PC and screen awake during builds, downloads, or agent runs. Use presets from Auto to 4h, with battery-limit protection so your laptop will not drain too low.",
  },
  {
    q: "What can I do with Drop Shelf and Clipboard?",
    a: "Drop files onto the notch to make a local Wi-Fi QR link for fast LAN sharing. You can also view recent and pinned items in your clipboard history.",
  },
  {
    q: "Will CRAYA slow down my PC or drain RAM?",
    a: "No. Its Rust backend uses file watchers and throttled polling with near-zero idle CPU and no heavy Electron bloat. You can pick Obsidian or Liquid Glass themes and tune polling in Settings.",
  },
  {
    q: "Does CRAYA send my code, prompts, or files to the cloud?",
    a: "No. Agent stats, local hooks, call checks, clipboard history, and LAN transfers stay on your PC. The network is only used for optional weather, lyrics or artwork, or GitHub if you set it up.",
  },
];

const SYSTEM_SPECS = [
  { label: "OS support", value: "Windows x64 (Tauri + Rust)", icon: Monitor },
  { label: "License", value: "1 key · up to 2 PCs", icon: KeyRound },
  { label: "Shortcuts", value: "Alt+Space · Shift", icon: HardDrive },
];

const FOOTER_LINKS = [
  { label: "Demo", href: "#demo" },
  { label: "Features", href: "#features" },
  { label: "More", href: "#more" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function PricingAndFaq() {
  const reducedMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [claimedSlots, setClaimedSlots] = useState(0);
  const router = useRouter();

  const remainingSlots = Math.max(0, TOTAL_SLOTS - claimedSlots);
  const claimedPct = Math.round((claimedSlots / TOTAL_SLOTS) * 100);
  const isSoldOut = remainingSlots === 0;
  const activePrice = isSoldOut ? REGULAR_PRICE : LAUNCH_PRICE;

  async function generateLicenseKey() {
    setGenerating(true);
    setError(null);
    setGeneratedKey(null);

    try {
      const res = await fetch("/api/license/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to generate license key");
      }

      setGeneratedKey(data.licenseKey);
      setClaimedSlots((c) => (c < TOTAL_SLOTS ? c + 1 : c));
      setGenerating(false);

      // Navigate to success page with the generated key
      router.push(data.successUrl);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate license key"
      );
      setGenerating(false);
    }
  }

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);

  return (
    <>
      <section
        id="pricing"
        className="border-t py-20 sm:py-24 px-5 sm:px-6"
        style={{ borderColor: "var(--line)" }}
      >
        {/* Clean Pricing Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.36, ease: EASE }}
          className="max-w-[420px] mx-auto rounded-[16px] border p-7 text-left"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
            boxShadow: "var(--shadow-soft)",
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-[9px] border flex items-center justify-center shrink-0"
                style={{
                  borderColor: "var(--line)",
                  backgroundColor: "var(--surface-muted)",
                }}
                aria-hidden="true"
              >
                <span className="grid grid-cols-2 gap-0.5 w-4 h-4">
                  <span className="bg-current opacity-85 rounded-[1px]" />
                  <span className="bg-current opacity-85 rounded-[1px]" />
                  <span className="bg-current opacity-85 rounded-[1px]" />
                  <span className="bg-current opacity-85 rounded-[1px]" />
                </span>
              </span>
              <div>
                <h2
                  className="text-[19px] font-medium tracking-[-0.02em] leading-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--text)",
                  }}
                >
                  Craya for Windows
                </h2>
                <p
                  className="text-[12.5px] mt-0.5"
                  style={{ color: "var(--dim)" }}
                >
                  1 license key · 2 PCs · Lifetime updates
                </p>
              </div>
            </div>

            {!isSoldOut && (
              <span
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium shrink-0"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent-text)",
                }}
              >
                30% off
              </span>
            )}
          </div>

          {/* Price */}
          <div
            className="flex items-baseline gap-2.5 py-4 border-y"
            style={{ borderColor: "var(--line)" }}
          >
            <strong
              className="text-[48px] font-medium leading-none tracking-[-0.03em] tabular-nums"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--text)",
              }}
            >
              {activePrice}
            </strong>
            {!isSoldOut && (
              <span
                className="text-[16px] line-through tabular-nums"
                style={{ color: "var(--dim)" }}
              >
                {REGULAR_PRICE}
              </span>
            )}
            <span className="text-[13.5px]" style={{ color: "var(--dim)" }}>
              one-time
            </span>
          </div>

          {/* Slot Progress */}
          <div className="my-5">
            <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
              <span style={{ color: "var(--dim)" }}>
                First {TOTAL_SLOTS} users (30% off)
              </span>
              <span
                className="font-medium tabular-nums"
                style={{ color: "var(--accent-text)" }}
              >
                {remainingSlots} remaining
              </span>
            </div>

            <div
              className="mt-2 mb-1.5 h-1.5 w-full rounded-full overflow-hidden"
              style={{ backgroundColor: "var(--surface-muted)" }}
              role="progressbar"
              aria-label="Launch slots claimed"
              aria-valuemin={0}
              aria-valuemax={TOTAL_SLOTS}
              aria-valuenow={claimedSlots}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${claimedPct}%`,
                  backgroundColor: "var(--accent)",
                }}
              />
            </div>

            <p className="text-[12px]" style={{ color: "var(--dim)" }}>
              {claimedSlots} of {TOTAL_SLOTS} claimed · Then {REGULAR_PRICE}{" "}
              one-time
            </p>
          </div>

          {/* Checklist */}
          <ul className="space-y-2.5 my-5">
            {[
              "Every Craya widget and timer mode",
              "1 license key for up to 2 Windows PCs",
              "Lifetime updates included",
              "Lightweight Windows desktop installer",
              "No monthly subscription",
            ].map((line) => (
              <li
                key={line}
                className="flex items-center gap-2.5 text-[14px] leading-snug"
                style={{ color: "var(--text)" }}
              >
                <Check
                  className="w-4 h-4 shrink-0"
                  style={{ color: "var(--accent-text)" }}
                  strokeWidth={1.6}
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="group w-full h-11 px-4 rounded-[10px] text-[14px] font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-90 active:scale-[0.98] cursor-pointer"
            style={{
              backgroundColor: "var(--btn-bg)",
              color: "var(--btn-text)",
            }}
          >
            <span>Get Craya · {activePrice}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.6}
            />
          </button>

          <p
            className="mt-3.5 text-[12px] leading-relaxed"
            style={{ color: "var(--dim)" }}
          >
            Instant download and 2-PC license key after checkout. No account
            required to run CRAYA locally.
          </p>
        </motion.div>

        {/* FAQ Section — Boxless Hairline Layout */}
        <div
          id="faq"
          className="max-w-[1120px] mx-auto mt-24 pt-16 border-t"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info & Flat Spec Lines */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, ease: EASE }}
              className="lg:col-span-5 lg:sticky lg:top-24"
            >
              <h2
                className="text-[28px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.14]"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--text)",
                }}
              >
                Good to know before you install
              </h2>
              <p
                className="mt-3 text-[15px] leading-[1.6]"
                style={{ color: "var(--dim)" }}
              >
                Windows setup, Alt+Space and Shift shortcuts, agent hooks,
                calls, and local privacy.
              </p>

              <div
                className="mt-4 flex flex-wrap items-center gap-2 text-[12.5px]"
                style={{ color: "var(--dim)" }}
              >
                <span>Shortcuts:</span>
                <kbd className="keycap">Alt</kbd>
                <kbd className="keycap">Space</kbd>
                <span>·</span>
                <kbd className="keycap">Shift</kbd>
              </div>

              {/* Flat Divider Spec Rows */}
              <div
                className="mt-6 border-t divide-y"
                style={{ borderColor: "var(--line)" }}
              >
                {SYSTEM_SPECS.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="py-3 flex items-center justify-between gap-3 text-[13px]"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <span
                        className="inline-flex items-center gap-2"
                        style={{ color: "var(--dim)" }}
                      >
                        <Icon
                          className="w-4 h-4 shrink-0"
                          style={{ color: "var(--accent-text)" }}
                          strokeWidth={1.5}
                        />
                        <span>{spec.label}</span>
                      </span>
                      <span
                        className="text-[12.5px]"
                        style={{ color: "var(--text)" }}
                      >
                        {spec.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right Flat Hairline Accordion */}
            <div
              className="lg:col-span-7 border-b"
              style={{ borderColor: "var(--line)" }}
            >
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="border-t"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 py-4 px-1 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="text-[12px] shrink-0 tabular-nums"
                          style={{
                            color: isOpen
                              ? "var(--accent-text)"
                              : "var(--faint)",
                          }}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="text-[15.5px] font-medium"
                          style={{ color: "var(--text)" }}
                        >
                          {item.q}
                        </span>
                      </div>
                      <Plus
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "rotate-45" : ""
                          }`}
                        style={{
                          color: isOpen ? "var(--accent-text)" : "var(--dim)",
                        }}
                        strokeWidth={1.6}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            reducedMotion ? false : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.24, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div
                            className="pb-4 px-1 pl-7 text-[14.5px] leading-[1.65]"
                            style={{ color: "var(--dim)" }}
                          >
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Plain Minimal Footer */}
      <motion.footer
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.36, ease: EASE }}
        className="border-t py-8 px-5 sm:px-6"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="max-w-[1120px] mx-auto flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.32, delay: 0.05, ease: EASE }}
              className="flex items-center gap-3"
            >
              <a href="#top" className="no-underline" aria-label="Craya, back to top">
                <CrayaLogo size={22} />
              </a>
              <span className="text-[13px]" style={{ color: "var(--dim)" }}>
                A quiet floating notch for Windows.
              </span>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: 8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.32, delay: 0.08, ease: EASE }}
              className="flex flex-wrap items-center justify-center gap-5"
            >
              <nav
                className="flex flex-wrap items-center gap-5 text-[13px]"
                aria-label="Footer links"
              >
                {FOOTER_LINKS.map((item) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    whileHover={reducedMotion ? {} : { y: -1 }}
                    transition={{ duration: 0.14, ease: EASE }}
                    className="no-underline transition-opacity hover:opacity-75"
                    style={{ color: "var(--dim)" }}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <motion.a
                  href="https://github.com/ACCAYERC"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile ACCAYERC"
                  title="GitHub · ACCAYERC"
                  whileHover={reducedMotion ? {} : { y: -2, scale: 1.06 }}
                  whileTap={reducedMotion ? {} : { scale: 0.94 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  className="w-8 h-8 rounded-full border flex items-center justify-center transition-colors"
                  style={{
                    borderColor: "var(--line)",
                    backgroundColor: "var(--surface)",
                    color: "var(--text)",
                  }}
                >
                  <GitHubIcon className="w-4 h-4" />
                </motion.a>

                <motion.a
                  href="#top"
                  aria-label="Scroll back to top"
                  title="Back to top"
                  whileHover={reducedMotion ? {} : { y: -2, scale: 1.06 }}
                  whileTap={reducedMotion ? {} : { scale: 0.94 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  className="w-8 h-8 rounded-full border flex items-center justify-center transition-colors"
                  style={{
                    borderColor: "var(--line)",
                    backgroundColor: "var(--surface)",
                    color: "var(--dim)",
                  }}
                >
                  <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.6} />
                </motion.a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.12, ease: EASE }}
            className="pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px]"
            style={{ borderColor: "var(--line)", color: "var(--faint)" }}
          >
            <p>
              Not affiliated with Apple Inc. “Dynamic Island” and “AirDrop” are
              trademarks of Apple Inc. Craya is an independent project.
            </p>
            <span>© 2026 Craya</span>
          </motion.div>
        </div>
      </motion.footer>

      {/* Installer & License Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="crayaModalTitle"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.98 }
              }
              transition={{ duration: 0.22, ease: EASE }}
              className="w-full max-w-[440px] rounded-[16px] border p-6 shadow-2xl"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--line)",
                color: "var(--text)",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CrayaMark size={36} />
                  <div>
                    <h3
                      id="crayaModalTitle"
                      className="text-[18px] font-medium"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Craya for Windows · {activePrice}
                    </h3>
                    <p className="text-[13px]" style={{ color: "var(--dim)" }}>
                      1 License Key · 2 PCs · Lifetime updates
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setModalOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                  style={{
                    backgroundColor: "var(--surface-muted)",
                    color: "var(--dim)",
                  }}
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div
                className="mt-5 rounded-[10px] border p-4 text-[13.5px] leading-relaxed"
                style={{
                  backgroundColor: "var(--surface-muted)",
                  borderColor: "var(--line)",
                  color: "var(--dim)",
                }}
              >
                <p
                  className="font-medium mb-1.5"
                  style={{ color: "var(--text)" }}
                >
                  Before you install
                </p>
                <p>
                  Connect your payment checkout URL here when publishing CRAYA.
                  After purchase, you receive your 2-PC license key and{" "}
                  <strong style={{ color: "var(--text)" }}>
                    Craya-Setup.exe
                  </strong>
                  . If Windows SmartScreen appears on first launch, click{" "}
                  <strong style={{ color: "var(--text)" }}>More info</strong>{" "}
                  and{" "}
                  <strong style={{ color: "var(--text)" }}>Run anyway</strong>
                  .
                </p>
              </div>

              {error && (
                <p className="mt-3 text-[12.5px] text-rose-400">{error}</p>
              )}

              <div className="mt-5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => generateLicenseKey()}
                  disabled={isSoldOut || generating}
                  className="px-3.5 py-2 rounded-[8px] text-[13px] font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-90 active:scale-[0.98] cursor-pointer disabled:opacity-45"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent-text)",
                  }}
                >
                  {generating ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      <span>Generating key</span>
                    </span>
                  ) : (
                    <>
                      <KeyRound className="w-3.5 h-3.5 me-1" strokeWidth={1.6} />
                      <span>{isSoldOut ? "All 25 slots claimed" : "Generate License Key"}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-[8px] text-[13px] font-medium border cursor-pointer"
                  style={{
                    borderColor: "var(--line)",
                    color: "var(--text)",
                  }}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}