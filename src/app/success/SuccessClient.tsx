"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  KeyRound,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import { CrayaLogo } from "../../components/CrayaLogo";

const EASE = [0.22, 1, 0.36, 1] as const;

interface SuccessClientProps {
  licenseKey: string;
  downloadUrl: string;
}

export function SuccessClient({ licenseKey, downloadUrl }: SuccessClientProps) {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const hasKey = licenseKey.length > 0;
  const hasDownloadUrl = downloadUrl.length > 0;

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

  return (
    <div
      className="min-h-screen flex flex-col px-5 sm:px-6 py-8 sm:py-12"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      {/* Top Bar */}
      <header className="max-w-[760px] w-full mx-auto flex items-center justify-between gap-4 mb-10">
        <Link href="/" className="no-underline" aria-label="Craya home">
          <CrayaLogo size={24} />
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[13px] font-medium no-underline transition-colors"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
            color: "var(--dim)",
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>Back to home</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE }}
          className="max-w-[640px] w-full rounded-[20px] border p-6 sm:p-8 relative overflow-hidden"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line-strong)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.08), var(--shadow-soft)",
          }}
        >
          {/* Subtle top purple accent hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-10 h-[1px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.65), transparent)",
            }}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-mono border"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "rgba(139, 92, 246, 0.35)",
                color: "var(--accent-text)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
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
              <span>2-PC Lifetime License</span>
            </span>
          </div>

          <h1
            className="text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.14]"
            style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
          >
            Your Craya license is ready
          </h1>
          <p
            className="mt-2.5 text-[15px] leading-[1.6]"
            style={{ color: "var(--dim)" }}
          >
            Save your key below, download the Windows installer, and activate Craya on up to 2 PCs with lifetime updates.
          </p>

          {/* License Key Box */}
          <div
            className="mt-6 rounded-[14px] border p-4"
            style={{
              backgroundColor: "var(--surface-muted)",
              borderColor: "var(--line)",
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className="inline-flex items-center gap-1.5 text-[12px] font-mono"
                style={{ color: "var(--dim)" }}
              >
                <KeyRound
                  className="w-3.5 h-3.5"
                  style={{ color: "var(--accent-text)" }}
                  strokeWidth={1.6}
                />
                <span>License key</span>
              </span>
              <span className="text-[11.5px] font-mono" style={{ color: "var(--faint)" }}>
                Valid for 2 PCs
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <code
                className="font-mono text-[15px] sm:text-[16px] font-medium tracking-wide break-all select-all"
                style={{
                  color: hasKey ? "var(--text)" : "var(--dim)",
                }}
              >
                {hasKey ? licenseKey : "No key in URL (?key=CRYA-...)"}
              </code>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!hasKey}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-[8px] border text-[13px] font-medium shrink-0 cursor-pointer transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: copied
                    ? "var(--accent-soft)"
                    : "var(--surface)",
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
            </div>
          </div>

          {/* Download Button */}
          <div className="mt-5">
            {hasDownloadUrl ? (
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 px-5 rounded-[10px] text-[14.5px] font-semibold flex items-center justify-center gap-2 no-underline transition-opacity hover:opacity-95 active:scale-[0.98]"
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
              className="mt-2.5 text-[12px] flex items-center gap-1.5"
              style={{ color: "var(--dim)" }}
            >
              <ShieldCheck
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: "var(--accent-text)" }}
                strokeWidth={1.6}
              />
              <span>
                Windows 10 &amp; 11 (x64). If Windows SmartScreen prompts on first run, click More info then Run anyway.
              </span>
            </p>
          </div>

          {/* Concise Setup Steps */}
          <div
            className="mt-7 pt-6 border-t space-y-3"
            style={{ borderColor: "var(--line)" }}
          >
            <h2
              className="text-[15px] font-medium"
              style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
            >
              Quick setup
            </h2>

            <ol className="space-y-2.5 text-[13.5px]" style={{ color: "var(--dim)" }}>
              <li className="flex items-start gap-3">
                <span
                  className="font-mono text-[11.5px] mt-0.5 shrink-0"
                  style={{ color: "var(--accent-text)" }}
                >
                  01
                </span>
                <span>
                  Run <strong style={{ color: "var(--text)" }}>Craya-Setup.exe</strong> to install the floating notch bar on your desktop.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="font-mono text-[11.5px] mt-0.5 shrink-0"
                  style={{ color: "var(--accent-text)" }}
                >
                  02
                </span>
                <span>
                  Paste your license key when prompted. Your key stays bound to up to <strong style={{ color: "var(--text)" }}>2 PCs</strong> and never uses extra slots when re-activating the same machine.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="font-mono text-[11.5px] mt-0.5 shrink-0"
                  style={{ color: "var(--accent-text)" }}
                >
                  03
                </span>
                <span className="leading-relaxed">
                  Use{" "}
                  <span className="inline-flex items-center gap-1 align-middle mx-0.5">
                    <kbd className="keycap">Alt</kbd>
                    <span>+</span>
                    <kbd className="keycap">Space</kbd>
                  </span>{" "}
                  or{" "}
                  <span className="inline-flex items-center gap-1 align-middle mx-0.5">
                    <kbd className="keycap">Shift</kbd>
                  </span>{" "}
                  shortcuts to summon and navigate Craya anytime.
                </span>
              </li>
            </ol>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
