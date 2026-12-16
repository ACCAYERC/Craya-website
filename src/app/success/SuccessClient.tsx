"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileText,
  KeyRound,
  Monitor,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CrayaLogo } from "../../components/CrayaLogo";

const EASE = [0.22, 1, 0.36, 1] as const;

interface SuccessClientProps {
  licenseKey: string;
  buyerName?: string;
  buyerEmail?: string;
  downloadUrl: string;
}

const SETUP_STEPS = [
  {
    num: "01",
    text: "Run Craya-Setup.exe to install the floating notch bar on your Windows 10 or 11 desktop.",
  },
  {
    num: "02",
    text: "Paste your license key when prompted. It activates up to 2 PCs and never burns an extra slot when re-activating the same machine.",
  },
  {
    num: "03",
    text: "Use Alt + Space or Shift shortcuts anytime to open, hide, and switch views inside Craya.",
  },
];

export function SuccessClient({
  licenseKey,
  buyerName = "",
  buyerEmail = "",
  downloadUrl,
}: SuccessClientProps) {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const hasKey = licenseKey.length > 0;
  const hasDownloadUrl = downloadUrl.length > 0;
  const firstName = buyerName.trim().split(/\s+/)[0] ?? "";

  const handleCopy = async () => {
    if (!hasKey) return;
    try {
      await navigator.clipboard.writeText(licenseKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveTxt = () => {
    if (!hasKey) return;
    const lines = [
      "CRAYA FOR WINDOWS — LICENSE DETAILS",
      "-----------------------------------",
      `License Key: ${licenseKey}`,
      ...(buyerName ? [`Issued To:   ${buyerName}`] : []),
      ...(buyerEmail ? [`Email:       ${buyerEmail}`] : []),
      "Plan:        2-PC Lifetime License (v1.x updates included)",
      "",
      "Quick Setup:",
      "1. Install and open Craya-Setup.exe on Windows 10 or 11 (x64).",
      "2. Paste your license key above when prompted.",
      "3. Press Alt + Space or Shift shortcuts to open the notch anytime.",
      "",
      "Keep this file somewhere safe.",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Craya-License-Key.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="min-h-screen flex flex-col px-5 sm:px-6 py-8 sm:py-12 relative overflow-x-clip"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      {/* Subtle Ambient Accent Glow */}
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? { opacity: 0.4, scale: 1 }
            : {
                opacity: [0.32, 0.52, 0.32],
                scale: [1, 1.04, 1],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none fixed -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[260px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.16), transparent 70%)",
        }}
      />

      {/* Top Bar */}
      <motion.header
        initial={reducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="relative z-10 max-w-[980px] w-full mx-auto flex items-center justify-between gap-4 mb-10"
      >
        <Link href="/" className="no-underline" aria-label="Craya home">
          <CrayaLogo size={24} priority />
        </Link>

        <Link
          href="/"
          className="group inline-flex items-center gap-2 py-1.5 text-[13px] font-medium no-underline transition-opacity hover:opacity-80"
          style={{ color: "var(--dim)" }}
        >
          <ArrowLeft
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
            strokeWidth={1.6}
          />
          <span>Back to home</span>
        </Link>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center">
        <div className="max-w-[980px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: License Key, Installer Download & Quick Setup */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span
                className="inline-flex items-center gap-1.5 text-[12px] font-mono uppercase tracking-[0.08em]"
                style={{ color: "var(--accent-text)" }}
              >
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.7} />
                <span>Purchase complete · License ready</span>
              </span>

              <span
                className="inline-flex items-center gap-1.5 text-[12px] font-mono"
                style={{ color: "var(--dim)" }}
              >
                <Monitor
                  className="w-3.5 h-3.5"
                  style={{ color: "var(--accent-text)" }}
                  strokeWidth={1.6}
                />
                <span>2-PC Lifetime License</span>
              </span>
            </div>

            <h1
              className="text-[28px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.12]"
              style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
            >
              {firstName
                ? `Your Craya license is ready, ${firstName}`
                : "Your Craya license & installer"}
            </h1>
            <p
              className="mt-2.5 text-[15px] leading-[1.6]"
              style={{ color: "var(--dim)" }}
            >
              Copy or save your license key below, download the Windows installer, and
              activate Craya on up to 2 PCs.
            </p>

            {/* License Key Block */}
            <div
              className="mt-7 py-5 border-y"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span
                  className="inline-flex items-center gap-1.5 text-[12px] font-mono"
                  style={{ color: "var(--dim)" }}
                >
                  <KeyRound
                    className="w-3.5 h-3.5"
                    style={{ color: "var(--accent-text)" }}
                    strokeWidth={1.6}
                  />
                  <span>Your license key</span>
                </span>
                {(buyerName || buyerEmail) && (
                  <span className="text-[12px] font-mono" style={{ color: "var(--faint)" }}>
                    Issued to {[buyerName, buyerEmail].filter(Boolean).join(" · ")}
                  </span>
                )}
              </div>

              <div
                className="rounded-[12px] border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--line-strong)",
                }}
              >
                <code
                  className="font-mono text-[15.5px] sm:text-[17px] font-medium tracking-wide break-all select-all"
                  style={{
                    color: hasKey ? "var(--text)" : "var(--dim)",
                  }}
                >
                  {hasKey ? licenseKey : "No key in URL (?key=CRYA-...)"}
                </code>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={!hasKey}
                    className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-[8px] border text-[13px] font-medium cursor-pointer transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: copied
                        ? "var(--accent-soft)"
                        : "var(--surface-muted)",
                      borderColor: copied
                        ? "rgba(139, 92, 246, 0.45)"
                        : "var(--line-strong)",
                      color: copied ? "var(--accent-text)" : "var(--text)",
                    }}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={1.8} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.6} />
                        <span>Copy key</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveTxt}
                    disabled={!hasKey}
                    aria-label="Save license key as text file"
                    className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-[8px] border text-[13px] font-medium cursor-pointer transition-opacity hover:opacity-85 disabled:opacity-45 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: "transparent",
                      borderColor: "var(--line-strong)",
                      color: "var(--dim)",
                    }}
                  >
                    <FileText className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>Save .txt</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Installer Download CTA */}
            <div className="mt-6">
              {hasDownloadUrl ? (
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 px-5 rounded-[10px] text-[14.5px] font-semibold flex items-center justify-center gap-2 no-underline transition-opacity hover:opacity-95 active:scale-[0.985]"
                  style={{
                    backgroundColor: "var(--btn-bg)",
                    color: "var(--btn-text)",
                    boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.22)",
                  }}
                >
                  <Download className="w-4 h-4" strokeWidth={1.8} />
                  <span>Download Craya-Setup.exe</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full h-12 px-5 rounded-[10px] text-[14.5px] font-semibold flex items-center justify-center gap-2 opacity-50 cursor-not-allowed"
                  style={{
                    backgroundColor: "var(--btn-bg)",
                    color: "var(--btn-text)",
                  }}
                >
                  <Download className="w-4 h-4" strokeWidth={1.8} />
                  <span>Installer URL not configured</span>
                </button>
              )}

              <p
                className="mt-3 text-[12.5px] flex items-start gap-2 leading-relaxed"
                style={{ color: "var(--dim)" }}
              >
                <ShieldCheck
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: "var(--accent-text)" }}
                  strokeWidth={1.6}
                />
                <span>
                  Windows 10 &amp; 11 (64-bit). If Windows SmartScreen appears on first
                  launch, click <strong style={{ color: "var(--text)" }}>More info</strong>{" "}
                  and then <strong style={{ color: "var(--text)" }}>Run anyway</strong>.
                </span>
              </p>
            </div>

            {/* Quick Setup */}
            <div
              className="mt-8 pt-6 border-t space-y-3"
              style={{ borderColor: "var(--line)" }}
            >
              <h2
                className="text-[15px] font-medium"
                style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
              >
                Quick setup
              </h2>

              <ol className="space-y-3 text-[13.5px]" style={{ color: "var(--dim)" }}>
                {SETUP_STEPS.map((step) => (
                  <li key={step.num} className="flex items-start gap-3">
                    <span
                      className="font-mono text-[11.5px] mt-0.5 shrink-0 tabular-nums"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {step.num}
                    </span>
                    <span className="leading-relaxed">{step.text}</span>
                  </li>
                ))}
              </ol>

              <div
                className="pt-2 flex flex-wrap items-center gap-2 text-[12.5px]"
                style={{ color: "var(--dim)" }}
              >
                <span>Shortcuts:</span>
                <kbd className="keycap">Alt</kbd>
                <kbd className="keycap">Space</kbd>
                <span>·</span>
                <kbd className="keycap">Shift</kbd>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Plain-English Thank You Letter */}
          <motion.aside
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
            className="lg:col-span-5 lg:border-l lg:pl-10 pt-6 lg:pt-0 border-t lg:border-t-0"
            style={{ borderColor: "var(--line)" }}
          >
            <span
              className="text-[11.5px] font-mono uppercase tracking-[0.08em]"
              style={{ color: "var(--accent-text)" }}
            >
              A note from us
            </span>

            <h2
              className="mt-2 text-[22px] font-medium tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
            >
              Thank you for getting Craya
            </h2>

            <div
              className="mt-4 border-l-2 pl-4 space-y-4 text-[14px] leading-[1.7]"
              style={{
                borderColor: "rgba(139, 92, 246, 0.45)",
                color: "var(--dim)",
              }}
            >
              <p style={{ color: "var(--text)" }}>
                {firstName ? `Hi ${firstName},` : "Hello,"}
              </p>

              <p>
                Thank you for choosing Craya. We built it for people who want music,
                focus timers, AI agents, recent downloads, and everyday tools right at
                the top of their Windows screen without cluttered windows or monthly
                subscriptions.
              </p>

              <p>
                Please keep a copy of your license key using the{" "}
                <strong style={{ color: "var(--text)" }}>Copy key</strong> or{" "}
                <strong style={{ color: "var(--text)" }}>Save .txt</strong> button on this
                page. Your key works on up to{" "}
                <strong style={{ color: "var(--text)" }}>2 Windows PCs</strong> and
                includes every future Craya v1.x update.
              </p>

              <p>
                We hope Craya makes your daily work calmer and faster. Thank you for
                supporting an independent project.
              </p>

              <p className="pt-1 font-medium" style={{ color: "var(--text)" }}>
                — Team Craya
              </p>
            </div>

            <div
              className="mt-6 pt-5 border-t text-[12.5px] leading-relaxed"
              style={{ borderColor: "var(--line)", color: "var(--faint)" }}
            >
              Need to review license rules or 2-PC terms? Read the{" "}
              <Link
                href="/terms"
                className="underline"
                style={{ color: "var(--dim)" }}
              >
                Terms &amp; Conditions
              </Link>
              .
            </div>
          </motion.aside>
        </div>
      </main>
    </div>
  );
}
