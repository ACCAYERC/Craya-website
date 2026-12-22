"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
    text: "Run CRAYA_1.0.1_x64-setup.exe to install the floating notch bar on your Windows 10 or 11 desktop.",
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
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [slotInfo, setSlotInfo] = useState<{
    usedSlots: number;
    maxMachines: number;
    status: string;
  } | null>(null);

  const hasKey = licenseKey.length > 0;
  const hasDownloadUrl = downloadUrl.length > 0;
  const firstName = buyerName.trim().split(/\s+/)[0] ?? "";

  useEffect(() => {
    if (!hasKey) return;
    let active = true;
    fetch(`/api/license/status?licenseKey=${encodeURIComponent(licenseKey)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (
          active &&
          data?.ok &&
          typeof data.usedSlots === "number" &&
          typeof data.maxMachines === "number"
        ) {
          setSlotInfo({
            usedSlots: data.usedSlots,
            maxMachines: data.maxMachines,
            status: String(data.status || "active"),
          });
        }
      })
      .catch(() => { });
    return () => {
      active = false;
    };
  }, [hasKey, licenseKey]);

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
      "1. Install and open CRAYA_1.0.1_x64-setup.exe on Windows 10 or 11 (x64).",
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
      {/* Top Bar */}
      <motion.header
        initial={reducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: EASE }}
        className="max-w-[980px] w-full mx-auto flex items-center justify-between gap-4 mb-10"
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
      <main className="flex-1 flex items-center justify-center">
        <div className="max-w-[980px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: License Key, Installer Download & Quick Setup */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span
                className="inline-flex items-center gap-1.5 text-[12px] font-mono"
                style={{ color: "var(--accent-text)" }}
              >
                <KeyRound className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>License ready</span>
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
                <span>
                  {slotInfo
                    ? `${slotInfo.usedSlots} / ${slotInfo.maxMachines} PCs activated`
                    : "2-PC Lifetime License"}
                </span>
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

            {/* Box-Free License Key Row with Text-Embedded Actions */}
            <div
              className="mt-7 py-5 border-y"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-[12px] font-mono" style={{ color: "var(--dim)" }}>
                  License key
                </span>
                {(buyerName || buyerEmail) && (
                  <span className="text-[12px] font-mono" style={{ color: "var(--faint)" }}>
                    {[buyerName, buyerEmail].filter(Boolean).join(" · ")}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <code
                  className="font-mono text-[16px] sm:text-[18px] font-medium tracking-wide break-all select-all"
                  style={{
                    color: hasKey ? "var(--text)" : "var(--dim)",
                  }}
                >
                  {hasKey ? licenseKey : "No key in URL (?key=CRYA-...)"}
                </code>

                <div className="flex items-center gap-4 shrink-0 text-[13px] font-medium">
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    disabled={!hasKey}
                    className="inline-flex items-center gap-1.5 py-1 cursor-pointer underline-offset-4 hover:underline transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{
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

                  <span style={{ color: "var(--faint)" }}>·</span>

                  <button
                    type="button"
                    onClick={handleSaveTxt}
                    disabled={!hasKey}
                    aria-label="Save license key as text file"
                    className="inline-flex items-center gap-1.5 py-1 cursor-pointer underline-offset-4 hover:underline transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ color: "var(--dim)" }}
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
                <motion.a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="CRAYA_1.0.1_x64-setup.exe"
                  whileHover={reducedMotion ? { y: 0 } : { y: -1 }}
                  whileTap={reducedMotion ? { scale: 1 } : { scale: 0.985 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  className="w-full h-12 px-5 rounded-[10px] text-[14.5px] font-semibold flex items-center justify-center gap-2 no-underline transition-opacity hover:opacity-95"
                  style={{
                    backgroundColor: "var(--btn-bg)",
                    color: "var(--btn-text)",
                    boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.22)",
                  }}
                >
                  <Download className="w-4 h-4" strokeWidth={1.8} />
                  <span>Download Craya-Setup.exe</span>
                  <span>Download CRAYA_1.0.1_x64-setup.exe (10.5 MB)</span>
                </motion.a>
              ) : (
                <button
                  type="button"
                  onClick={() => router.push("/")}
                  className="w-full h-12 px-5 rounded-[10px] text-[14.5px] font-semibold flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-95"
                  style={{
                    backgroundColor: "var(--btn-bg)",
                    color: "var(--btn-text)",
                  }}
                >
                  <Download className="w-4 h-4" strokeWidth={1.8} />
                  <span>Go to installer page</span>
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
                {SETUP_STEPS.map((step, idx) => (
                  <motion.li
                    key={step.num}
                    initial={reducedMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: 0.08 + idx * 0.05, ease: EASE }}
                    className="flex items-start gap-3"
                  >
                    <span
                      className="font-mono text-[11.5px] mt-0.5 shrink-0 tabular-nums"
                      style={{ color: "var(--accent-text)" }}
                    >
                      {step.num}
                    </span>
                    <span className="leading-relaxed">{step.text}</span>
                  </motion.li>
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
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE }}
            className="lg:col-span-5 lg:border-l lg:pl-10 pt-6 lg:pt-0 border-t lg:border-t-0"
            style={{ borderColor: "var(--line)" }}
          >
            <span
              className="text-[11.5px] font-mono"
              style={{ color: "var(--accent-text)" }}
            >
              Thank you
            </span>

            <h2
              className="mt-2 text-[22px] font-medium tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
            >
              Welcome to Craya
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
                Thank you for getting Craya. You have music, timers, calls, AI agents,
                recent downloads, and everyday tools right at the top of your Windows
                screen without heavy windows or monthly fees.
              </p>

              <p>
                Save your key with <strong style={{ color: "var(--text)" }}>Copy key</strong>{" "}
                or <strong style={{ color: "var(--text)" }}>Save .txt</strong>. It works on
                up to <strong style={{ color: "var(--text)" }}>2 Windows PCs</strong> and
                covers all v1.x updates.
              </p>

              <p>Thanks for building with Craya.</p>

              <p className="pt-1 font-medium" style={{ color: "var(--text)" }}>
                — Team Craya
              </p>
            </div>

            <div
              className="mt-6 pt-5 border-t text-[12.5px] leading-relaxed"
              style={{ borderColor: "var(--line)", color: "var(--faint)" }}
            >
              License details and 2-PC rules are in our{" "}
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