import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, KeyRound, ShieldCheck } from "lucide-react";
import { CrayaLogo } from "../../components/CrayaLogo";

export const metadata: Metadata = {
  title: "Craya | Terms & Conditions",
  description:
    "License terms, 2-PC activation limits, and email accuracy policy for Craya for Windows.",
};

const SECTIONS = [
  {
    num: "01",
    title: "License Grant & 2-PC Activation Limit",
    body: [
      "Each CRAYA purchase issues one unique license key (CRYA-XXXX-XXXX-XXXX) valid for personal or commercial use on up to 2 distinct Windows 10 or Windows 11 (x64) PCs.",
      "Re-installing Windows or re-activating CRAYA on an already registered machineId does not consume an extra slot. Sharing, publishing, or reselling license keys—or exceeding the 2-PC limit through automated abuse—will result in permanent key revocation.",
    ],
  },
  {
    num: "02",
    title: "Email Accuracy & Consequences of Entering a Wrong Email",
    highlight: true,
    body: [
      "You are solely responsible for entering a valid, accurate email address that you own and can access during checkout.",
      "Permanent loss of key recovery: Your license key, purchase record, and future recovery or update notices are bound to the email address submitted at checkout. If you enter an incorrect, misspelled, or inaccessible email address, CRAYA cannot verify ownership or resend lost keys later.",
      "Risk of third-party exposure: If the mistyped email address belongs to another person, your license details or future recovery access may be delivered to that third party. Any PC slots activated by an unauthorized recipient count toward your 2-PC maximum.",
      "No automatic refund or free replacement: Once a license key is generated and issued at checkout, CRAYA is not liable for keys bound to a mistyped email address. Replacement keys or refunds are not automatically granted for user-entered email errors.",
    ],
  },
  {
    num: "03",
    title: "Lifetime Updates & Installer Usage",
    body: [
      "A one-time license includes lifetime updates to CRAYA v1.x releases without recurring monthly subscriptions. CRAYA runs locally on Windows using Tauri and Rust; no ongoing cloud account is required after activation.",
      "If payment fraud, unauthorized disputes, or chargebacks occur, the associated license key will be revoked immediately across all activated machines.",
    ],
  },
  {
    num: "04",
    title: "Privacy & Local Data",
    body: [
      "Checkout collects only your name and email address for license attribution and support verification. Inside the CRAYA desktop app, agent hooks, call detection, clipboard history, and Drop Shelf LAN transfers stay local to your PC.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div
      className="min-h-screen flex flex-col px-5 sm:px-6 py-8 sm:py-12"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      <header className="max-w-[780px] w-full mx-auto flex items-center justify-between gap-4 mb-10">
        <Link href="/" className="no-underline" aria-label="Craya home">
          <CrayaLogo size={24} />
        </Link>

        <div className="flex items-center gap-2.5">
          <Link
            href="/checkout"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[13px] font-medium no-underline transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--btn-bg)",
              color: "var(--btn-text)",
            }}
          >
            <span>Go to checkout</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[13px] font-medium no-underline transition-opacity hover:opacity-80"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              color: "var(--dim)",
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Home</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-[780px] w-full mx-auto">
        <div
          className="rounded-[20px] border p-6 sm:p-9 relative overflow-hidden"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line-strong)",
            boxShadow: "var(--shadow-soft)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-10 h-[1px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.65), transparent)",
            }}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-mono border"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "rgba(139, 92, 246, 0.35)",
                color: "var(--accent-text)",
              }}
            >
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.7} />
              <span>Terms &amp; Conditions</span>
            </span>
            <span className="text-[12px] font-mono" style={{ color: "var(--faint)" }}>
              Effective December 2026
            </span>
          </div>

          <h1
            className="text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.15]"
            style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
          >
            Craya License &amp; Checkout Terms
          </h1>
          <p className="mt-2.5 text-[14.5px] leading-[1.6]" style={{ color: "var(--dim)" }}>
            Plain-English terms governing your CRAYA license key, 2-PC activations, and
            checkout email accuracy.
          </p>

          <div className="mt-8 space-y-6">
            {SECTIONS.map((section) => (
              <section
                key={section.num}
                className="rounded-[14px] border p-5"
                style={{
                  backgroundColor: section.highlight
                    ? "rgba(245, 158, 11, 0.06)"
                    : "var(--surface-muted)",
                  borderColor: section.highlight
                    ? "rgba(245, 158, 11, 0.32)"
                    : "var(--line)",
                }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className="font-mono text-[12px] tabular-nums"
                    style={{
                      color: section.highlight ? "#FBBF24" : "var(--accent-text)",
                    }}
                  >
                    {section.num}
                  </span>
                  {section.highlight ? (
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" strokeWidth={1.7} />
                  ) : (
                    <KeyRound
                      className="w-4 h-4 shrink-0"
                      style={{ color: "var(--accent-text)" }}
                      strokeWidth={1.6}
                    />
                  )}
                  <h2
                    className="text-[16.5px] font-medium"
                    style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
                  >
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-2.5 text-[14px] leading-[1.65]" style={{ color: "var(--dim)" }}>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
