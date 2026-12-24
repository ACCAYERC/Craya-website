import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CrayaLogo } from "../../components/CrayaLogo";

export const metadata: Metadata = {
  title: "Craya | Terms & Conditions",
  description:
    "License terms, 2-PC activation limits, and email accuracy policy for Craya for Windows.",
};

interface TermSection {
  id: string;
  num: string;
  title: string;
  highlight?: boolean;
  body: string[];
}

const SECTIONS: TermSection[] = [
  {
    id: "license-grant",
    num: "01",
    title: "License grant and 2-PC activation limit",
    body: [
      "Each CRAYA purchase issues one unique license key (CRYA-XXXX-XXXX-XXXX) valid for personal or commercial use on up to 2 distinct Windows 10 or Windows 11 (x64) PCs.",
      "Re-installing Windows or re-activating CRAYA on an already registered machineId does not consume an extra slot. Sharing, publishing, or reselling license keys—or exceeding the 2-PC limit through automated abuse—will result in permanent key revocation.",
    ],
  },
  {
    id: "email-accuracy",
    num: "02",
    title: "Email accuracy and wrong email consequences",
    highlight: true,
    body: [
      "You are solely responsible for entering a valid, accurate email address that you own and can access during checkout.",
      "Permanent loss of key recovery: Your license key, purchase record, and future recovery or update notices are bound to the email address submitted at checkout. If you enter an incorrect, misspelled, or inaccessible email address, CRAYA cannot verify ownership or resend lost keys later.",
      "Risk of third-party exposure: If the mistyped email address belongs to another person, your license details or future recovery access may be delivered to that third party. Any PC slots activated by an unauthorized recipient count toward your 2-PC maximum.",
      "No automatic refund or free replacement: Once a license key is generated and issued at checkout, CRAYA is not liable for keys bound to a mistyped email address. Replacement keys or refunds are not automatically granted for user-entered email errors.",
    ],
  },
  {
    id: "updates",
    num: "03",
    title: "Lifetime updates and installer usage",
    body: [
      "A one-time license includes lifetime updates to CRAYA v1.x releases without recurring monthly subscriptions. CRAYA runs locally on Windows using Tauri and Rust; no ongoing cloud account is required after activation.",
      "If payment fraud, unauthorized disputes, or chargebacks occur, the associated license key will be revoked immediately across all activated machines.",
    ],
  },
  {
    id: "privacy",
    num: "04",
    title: "Privacy and local data",
    body: [
      "Checkout collects only your name and email address for license attribution and support verification. Inside the CRAYA desktop app, agent hooks, call detection, clipboard history, and Drop Shelf LAN transfers stay local to your PC.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div
      className="min-h-screen flex flex-col px-6 sm:px-8 py-8 sm:py-12"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      <header className="max-w-[980px] w-full mx-auto flex items-center justify-between gap-4 pb-8 border-b border-[var(--line)]">
        <Link href="/" className="no-underline" aria-label="Craya home">
          <CrayaLogo size={24} priority />
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/privacy"
            className="text-[13.5px] no-underline transition-colors hover:text-[var(--text)]"
            style={{ color: "var(--dim)" }}
          >
            Privacy
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13.5px] no-underline transition-colors hover:text-[var(--text)]"
            style={{ color: "var(--dim)" }}
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Home</span>
          </Link>
          <Link
            href="/checkout"
            className="inline-flex items-center h-9 px-4 rounded-[8px] text-[13.5px] font-medium no-underline transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--btn-bg)",
              color: "var(--btn-text)",
            }}
          >
            Checkout
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-[980px] w-full mx-auto pt-12 sm:pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Index */}
          <aside className="lg:col-span-4 lg:sticky lg:top-12">
            <p
              className="font-mono text-[12px]"
              style={{ color: "var(--accent-text)" }}
            >
              Terms &amp; conditions
            </p>
            <h1
              className="mt-2 text-[32px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.12]"
              style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
            >
              Craya License Terms
            </h1>
            <p
              className="mt-3 text-[14.5px] leading-[1.6]"
              style={{ color: "var(--dim)" }}
            >
              Plain-English rules covering your Craya license key, 2-PC
              activations, and checkout email accuracy.
            </p>

            <dl
              className="mt-6 pt-5 border-t space-y-2 text-[13px]"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex items-center justify-between gap-4">
                <dt style={{ color: "var(--faint)" }}>Effective date</dt>
                <dd
                  className="font-mono tabular-nums"
                  style={{ color: "var(--text)" }}
                >
                  Dec 24, 2026
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt style={{ color: "var(--faint)" }}>License scope</dt>
                <dd className="font-mono" style={{ color: "var(--dim)" }}>
                  1 key &middot; 2 PCs
                </dd>
              </div>
            </dl>

            <nav
              aria-label="Terms sections"
              className="hidden lg:block mt-8 pt-5 border-t"
              style={{ borderColor: "var(--line)" }}
            >
              <ul className="space-y-1">
                {SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-baseline gap-3 py-1.5 text-[13.5px] no-underline transition-colors hover:text-[var(--text)]"
                      style={{ color: "var(--dim)" }}
                    >
                      <span
                        className="font-mono text-[12px] tabular-nums shrink-0"
                        style={{
                          color: section.highlight
                            ? "#FBBF24"
                            : "var(--faint)",
                        }}
                      >
                        {section.num}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Right Open Editorial Column */}
          <div className="lg:col-span-8">
            {SECTIONS.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-10 ${
                  idx === 0 ? "pb-8" : "py-8 border-t"
                }`}
                style={{ borderColor: "var(--line)" }}
              >
                <div className="flex items-baseline gap-3 mb-4">
                  <span
                    className="font-mono text-[12px] tabular-nums shrink-0"
                    style={{
                      color: section.highlight
                        ? "#FBBF24"
                        : "var(--accent-text)",
                    }}
                  >
                    {section.num}
                  </span>
                  <h2
                    className="text-[20px] font-medium leading-[1.3]"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--text)",
                    }}
                  >
                    {section.title}
                  </h2>
                </div>

                <div
                  className={`pl-7 space-y-4 text-[15px] leading-[1.7] max-w-[64ch] ${
                    section.highlight
                      ? "ml-1 border-l-2 border-amber-400/70 pl-5"
                      : ""
                  }`}
                  style={{ color: "var(--dim)" }}
                >
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <div
              className="pt-8 border-t flex flex-wrap items-center justify-between gap-4 text-[13.5px]"
              style={{ borderColor: "var(--line)", color: "var(--dim)" }}
            >
              <span>Want to see what stays local and what connects online?</span>
              <Link
                href="/privacy"
                className="font-medium underline underline-offset-4 transition-colors hover:text-[var(--text)]"
                style={{ color: "var(--accent-text)" }}
              >
                Read Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
