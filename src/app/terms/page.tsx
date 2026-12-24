import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CrayaLogo } from "../../components/CrayaLogo";

export const metadata: Metadata = {
  title: "Craya | Terms & Conditions",
  description:
    "Terms covering how you can use CRAYA, including the desktop app and the craya.space website.",
};

interface TermSection {
  id: string;
  num: string;
  title: string;
  bullets: React.ReactNode[];
}

const inlineCode =
  "font-mono text-[13px] px-1.5 py-0.5 rounded-[4px] border border-[var(--line)] bg-[var(--surface-muted)] text-[var(--text)]";

const SECTIONS: TermSection[] = [
  {
    id: "license-limit",
    num: "01",
    title: "License & PC limit",
    bullets: [
      <>
        Each license gives you a personal, non-exclusive right to run CRAYA on
        up to <span className="font-medium text-[var(--text)]">2 PCs</span> at a
        time, tied to a hashed machine ID (
        <code className={inlineCode}>machine_id</code>).
      </>,
      "Re-activating on the same PC does not burn an extra slot. If you switch computers, deactivate the old one in settings or reach out to support.",
      "Do not share, resell, rent, or publicize your license key.",
    ],
  },
  {
    id: "acceptable-use",
    num: "02",
    title: "What you can and cannot do",
    bullets: [
      "You may use CRAYA for personal or internal work on your own devices.",
      "You may not reverse-engineer, decompile, crack, or bypass license checks except where local law explicitly allows it.",
      "You may not use CRAYA or its local ports/bridges for unlawful activity or to interfere with other people's systems.",
    ],
  },
  {
    id: "payments-refunds",
    num: "03",
    title: "Payments, keys & refunds",
    bullets: [
      <>
        Prices shown on <code className={inlineCode}>craya.space</code>{" "}
        (including any launch offers) are final at checkout unless stated
        otherwise.
      </>,
      "License keys are delivered after payment verification; keep your key safe.",
      "Refund requests are handled case by case—email [Insert Support Email] with your order details.",
    ],
  },
  {
    id: "ownership",
    num: "04",
    title: "Ownership",
    bullets: [
      "CRAYA's code, UI, branding, and assets belong to the maker of CRAYA.",
      "Your files, clipboard items, notes, and transfers remain yours.",
    ],
  },
  {
    id: "third-party-updates",
    num: "05",
    title: "Third-party services & updates",
    bullets: [
      "Optional features (weather, lyrics, translation, licensing) rely on outside services that can change or go down without notice.",
      "Updates may fix bugs, change features, or adjust compatibility with Windows and third-party apps.",
    ],
  },
  {
    id: "warranty-liability",
    num: "06",
    title: "No warranty & liability limit",
    bullets: [
      'CRAYA is provided "as is," without guarantees that it will be bug-free, uninterrupted, or compatible with every media player, game, or agent hook.',
      "To the fullest extent allowed by law, we are not liable for lost data, downtime, missed calls, or indirect damages from using the app.",
    ],
  },
  {
    id: "suspension-changes",
    num: "07",
    title: "Suspension & changes",
    bullets: [
      "We can suspend or revoke a license key if it is abused, leaked, or tied to chargebacks/fraud.",
      "We may update these terms from time to time and post the new effective date on this page.",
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
              Terms and Conditions
            </h1>
            <p
              className="mt-3 text-[14.5px] leading-[1.6]"
              style={{ color: "var(--dim)" }}
            >
              These terms cover how you can use{" "}
              <span className="font-medium text-[var(--text)]">CRAYA</span>{" "}
              (including the desktop app and the{" "}
              <code className={inlineCode}>craya.space</code> website). By
              installing or activating CRAYA, you agree to them.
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
                <dt style={{ color: "var(--faint)" }}>Contact</dt>
                <dd className="font-mono" style={{ color: "var(--dim)" }}>
                  [Insert Support Email]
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
                        style={{ color: "var(--faint)" }}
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
                    style={{ color: "var(--accent-text)" }}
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
                  className="pl-7 space-y-4 text-[15px] leading-[1.7] max-w-[64ch]"
                  style={{ color: "var(--dim)" }}
                >
                  <ul className="space-y-2.5 list-disc pl-5 marker:text-[var(--faint)]">
                    {section.bullets.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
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
