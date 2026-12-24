import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CrayaLogo } from "../../components/CrayaLogo";

export const metadata: Metadata = {
  title: "Craya | Privacy Policy",
  description:
    "Craya is a Windows application that stores information on your own computer. Only a small number of features connect to online services.",
};

interface PrivacySection {
  id: string;
  num: string;
  title: string;
  intro?: string;
  bullets?: React.ReactNode[];
  outro?: string[];
}

const inlineCode =
  "font-mono text-[13px] px-1.5 py-0.5 rounded-[4px] border border-[var(--line)] bg-[var(--surface-muted)] text-[var(--text)]";

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: "licenses",
    num: "01",
    title: "What we collect for licenses",
    intro:
      "When you start Craya, just two pieces of information are sent to our online licence service (hosted on Supabase):",
    bullets: [
      "Your licence",
      <>
        A &lsquo;machine&rsquo; identifier (
        <code className={inlineCode}>machine_id</code>) generated on your
        computer &ndash; to recognise two computers without taking up additional
        licences on the same computer.
      </>,
    ],
    outro: [
      "We do NOT send your personal information (name and email), copied text, phone information, AI assistant information, web surfing information, documents and computer information from Craya to any external servers.",
    ],
  },
  {
    id: "local-storage",
    num: "02",
    title: "What stays on your PC",
    intro:
      "All other information is stored on your computer – predominantly in these folders:",
    bullets: [
      <>
        <code className={inlineCode}>%LOCALAPPDATA%\CRAYA\</code> for
        preferences, themes, pill information, licence data, copied text (and
        images where saved), usage time, and AI code assistant statistics.
      </>,
      <>
        <code className={inlineCode}>~/Downloads/CRAYA Drop Shelf/</code> for
        documents passed via the Drop Shelf.
      </>,
    ],
    outro: [
      "You may remove this information either using Craya or by removing the folder %LOCALAPPDATA%\\CRAYA\\.",
    ],
  },
  {
    id: "local-access",
    num: "03",
    title: "Local access and ports",
    intro: "To provide some of its functionality, Craya accesses:",
    bullets: [
      "Currently playing media (Windows SMTC) to recognise and control media",
      "Names and applications of open windows to recognise when you are using programme(s), games and/or phones",
      "Microphone and sound information to recognise and control phone calls (and to mute and adjust volume)",
      "Clipboard information (if enabled)",
      <>
        General computer information such as processor, memory, battery and
        internet connection information together with a test ping to{" "}
        <code className={inlineCode}>1.1.1.1</code>
      </>,
    ],
    outro: [
      "Also, on your computer (for optional use by the AI code assistant): 127.0.0.1:48910",
      "And on your local network (only if you use Phone Drop Shelf to send documents from your phone to another computer): 0.0.0.0:8765",
    ],
  },
  {
    id: "outside-services",
    num: "04",
    title: "Outside services used by optional features",
    intro: "Some features also make external requests from your computer:",
    bullets: [
      <>
        <span className="font-medium text-[var(--text)]">Weather:</span>{" "}
        determines your approximate geographical location (using either{" "}
        <code className={inlineCode}>ipwho.is</code>,{" "}
        <code className={inlineCode}>ipapi.co</code> or{" "}
        <code className={inlineCode}>get.geojs.io</code>) and then obtains
        weather information (temperature) from{" "}
        <code className={inlineCode}>api.open-meteo.com</code>. Information is
        stored locally for 30 minutes.
      </>,
      <>
        <span className="font-medium text-[var(--text)]">Lyrics:</span> sends
        song and artist names plus duration to{" "}
        <code className={inlineCode}>lrclib.net</code>.
      </>,
      <>
        <span className="font-medium text-[var(--text)]">Translate:</span> sends
        text that you enter or copy into the Translate section to{" "}
        <code className={inlineCode}>translate.googleapis.com</code>.
      </>,
      <>
        <span className="font-medium text-[var(--text)]">Licenses:</span>{" "}
        communicates with Supabase to confirm whether your licence is recognised
        and how many computers are currently using it.
      </>,
    ],
    outro: ["Each of these services has its own Privacy Policy."],
  },
  {
    id: "no-tracking",
    num: "05",
    title: "No ads or tracking",
    outro: [
      "We do not display adverts and do not use any background software to analyse your use of Craya. We will never sell or lend your information.",
    ],
  },
  {
    id: "delete-data",
    num: "06",
    title: "Turning off or deleting data",
    outro: [
      "You can disable specific computers using the Craya options. To completely remove Craya and associated information, simply uninstall the programme and remove the %LOCALAPPDATA%\\CRAYA\\ folder. For further information regarding orders and order confirmations please refer to the relevant online service’s terms and conditions or contact us at [Support Email].",
    ],
  },
  {
    id: "updates",
    num: "07",
    title: "Updates to this policy",
    outro: [
      "Should we alter Craya in any way which impacts on privacy, we will amend this page and amend the date given at the top.",
    ],
  },
];

export default function PrivacyPage() {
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
            href="/terms"
            className="text-[13.5px] no-underline transition-colors hover:text-[var(--text)]"
            style={{ color: "var(--dim)" }}
          >
            Terms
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
              Privacy policy
            </p>
            <h1
              className="mt-2 text-[32px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.12]"
              style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
            >
              Craya Privacy Policy
            </h1>
            <p
              className="mt-3 text-[14.5px] leading-[1.6]"
              style={{ color: "var(--dim)" }}
            >
              Craya is a Windows application which stores information on your own
              computer. Only a small number of features connect to online
              services.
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
                  [Support Email]
                </dd>
              </div>
            </dl>

            <nav
              aria-label="Privacy policy sections"
              className="hidden lg:block mt-8 pt-5 border-t"
              style={{ borderColor: "var(--line)" }}
            >
              <ul className="space-y-1">
                {PRIVACY_SECTIONS.map((section) => (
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
            {PRIVACY_SECTIONS.map((section, idx) => (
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
                  {section.intro && <p>{section.intro}</p>}

                  {section.bullets && (
                    <ul className="space-y-2.5 list-disc pl-5 marker:text-[var(--faint)]">
                      {section.bullets.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {section.outro?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <div
              className="pt-8 border-t flex flex-wrap items-center justify-between gap-4 text-[13.5px]"
              style={{ borderColor: "var(--line)", color: "var(--dim)" }}
            >
              <span>Also review our licensing rules and email accuracy policy.</span>
              <Link
                href="/terms"
                className="font-medium underline underline-offset-4 transition-colors hover:text-[var(--text)]"
                style={{ color: "var(--accent-text)" }}
              >
                Read Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
