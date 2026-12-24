import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { CrayaLogo } from "../../components/CrayaLogo";

export const metadata: Metadata = {
  title: "Craya | Privacy Policy",
  description:
    "Craya is a Windows application that stores information on your own computer. Only a small number of features connect to online services.",
};

interface PrivacySection {
  num: string;
  title: string;
  intro?: string;
  bullets?: React.ReactNode[];
  outro?: string[];
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    num: "01",
    title: "What We Collect for Licenses",
    intro:
      "When you start Craya, just two pieces of information are sent to our online licence service (hosted on Supabase):",
    bullets: [
      "Your licence",
      <>
        A &lsquo;machine&rsquo; identifier (<code>machine_id</code>) generated on
        your computer &ndash; to recognise two computers without taking up
        additional licences on the same computer.
      </>,
    ],
    outro: [
      "We do NOT send your personal information (name and email), copied text, phone information, AI assistant information, web surfing information, documents and computer information from Craya to any external servers.",
    ],
  },
  {
    num: "02",
    title: "What Stays on Your PC",
    intro:
      "All other information is stored on your computer – predominantly in the folders %LOCALAPPDATA%\\CRAYA\\ and ~/Downloads/CRAYA Drop Shelf/. This includes:",
    bullets: [
      "Preferences, themes and pill information together with licence information",
      "Copied text (and images where saved)",
      "Usage and time information",
      "Information relating to and statistics for the AI code assistant",
      "Documents passed via the Drop Shelf",
    ],
    outro: [
      "You may remove this information either using Craya or by removing the folder %LOCALAPPDATA%\\CRAYA\\.",
    ],
  },
  {
    num: "03",
    title: "Local Access and Ports",
    intro: "To provide some of its functionality, Craya accesses:",
    bullets: [
      "Currently playing media (Windows SMTC) to recognise and control media",
      "Names and applications of open windows to recognise when you are using programme(s), games and/or phones",
      "Microphone and sound information to recognise and control phone calls (and to mute and adjust volume)",
      "Clipboard information (if enabled)",
      <>
        General computer information such as processor, memory, battery and
        internet connection information together with a test ping to{" "}
        <code>1.1.1.1</code>
      </>,
    ],
    outro: [
      "Also, on your computer (for optional use by the AI code assistant): 127.0.0.1:48910",
      "And on your local network (only if you use Phone Drop Shelf to send documents from your phone to another computer): 0.0.0.0:8765",
    ],
  },
  {
    num: "04",
    title: "Outside Services Used by Optional Features",
    intro: "Some features also make external requests from your computer:",
    bullets: [
      <>
        <strong style={{ color: "var(--text)" }}>Weather:</strong> determines
        your approximate geographical location (using either{" "}
        <code>ipwho.is</code>, <code>ipapi.co</code> or{" "}
        <code>get.geojs.io</code>) and then obtains weather information
        (temperature) from <code>api.open-meteo.com</code>. Information is
        stored locally for 30 minutes.
      </>,
      <>
        <strong style={{ color: "var(--text)" }}>Lyrics:</strong> sends song and
        artist names plus duration to <code>lrclib.net</code>.
      </>,
      <>
        <strong style={{ color: "var(--text)" }}>Translate:</strong> sends text
        that you enter or copy into the Translate section to{" "}
        <code>translate.googleapis.com</code>.
      </>,
      <>
        <strong style={{ color: "var(--text)" }}>Licenses:</strong> communicates
        with Supabase to confirm whether your licence is recognised and how many
        computers are currently using it.
      </>,
    ],
    outro: ["Each of these services has its own Privacy Policy."],
  },
  {
    num: "05",
    title: "No Ads or Tracking",
    outro: [
      "We do not display adverts and do not use any background software to analyse your use of Craya. We will never sell or lend your information.",
    ],
  },
  {
    num: "06",
    title: "Turning Off or Deleting Data",
    outro: [
      "You can disable specific computers using the Craya options. To completely remove Craya and associated information, simply uninstall the programme and remove the %LOCALAPPDATA%\\CRAYA\\ folder. For further information regarding orders and order confirmations please refer to the relevant online service’s terms and conditions or contact us at [Support Email].",
    ],
  },
  {
    num: "07",
    title: "Updates to This Policy",
    outro: [
      "Should we alter Craya in any way which impacts on privacy, we will amend this page and amend the date given at the top.",
    ],
  },
];

export default function PrivacyPage() {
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
              <span>Privacy Policy</span>
            </span>
            <span
              className="text-[12px] font-mono"
              style={{ color: "var(--faint)" }}
            >
              Effective December 24, 2026
            </span>
          </div>

          <h1
            className="text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.15]"
            style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
          >
            Craya Privacy Policy
          </h1>
          <p
            className="mt-2.5 text-[14.5px] leading-[1.6]"
            style={{ color: "var(--dim)" }}
          >
            Craya is a Windows application which stores information on your own
            computer. Only a small number of features connect to online
            services.
          </p>

          <p
            className="mt-3 text-[13px] font-mono"
            style={{ color: "var(--faint)" }}
          >
            Effective Date: December 24, 2026 &middot; Contact: [Support Email]
          </p>

          <div className="mt-8 space-y-6">
            {PRIVACY_SECTIONS.map((section) => (
              <section
                key={section.num}
                className="rounded-[14px] border p-5"
                style={{
                  backgroundColor: "var(--surface-muted)",
                  borderColor: "var(--line)",
                }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className="font-mono text-[12px] tabular-nums"
                    style={{ color: "var(--accent-text)" }}
                  >
                    {section.num}
                  </span>
                  <h2
                    className="text-[16.5px] font-medium"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--text)",
                    }}
                  >
                    {section.title}
                  </h2>
                </div>

                <div
                  className="space-y-3 text-[14px] leading-[1.65]"
                  style={{ color: "var(--dim)" }}
                >
                  {section.intro && <p>{section.intro}</p>}

                  {section.bullets && (
                    <ul className="list-disc pl-5 space-y-1.5">
                      {section.bullets.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {section.outro?.map((paragraph) => (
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
