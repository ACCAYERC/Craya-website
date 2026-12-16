"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  KeyRound,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import { CrayaLogo, CrayaMark } from "../../components/CrayaLogo";

const EASE = [0.22, 1, 0.36, 1] as const;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function CheckoutClient() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!acceptedTerms) {
      setError(
        "Please confirm your email accuracy and accept the Terms & Conditions to continue."
      );
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/license/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          acceptedTerms: true,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to complete checkout.");
      }

      router.push(data.successUrl);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to complete checkout."
      );
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col px-5 sm:px-6 py-8 sm:py-12"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      {/* Top Navigation */}
      <header className="max-w-[920px] w-full mx-auto flex items-center justify-between gap-4 mb-10">
        <Link href="/" className="no-underline" aria-label="Craya home">
          <CrayaLogo size={24} priority />
        </Link>

        <Link
          href="/#pricing"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[13px] font-medium no-underline transition-opacity hover:opacity-80"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
            color: "var(--dim)",
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span>Back to pricing</span>
        </Link>
      </header>

      {/* Main Checkout Layout */}
      <main className="flex-1 flex items-center justify-center">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: EASE }}
          className="max-w-[920px] w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left: Checkout Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-[20px] border p-6 sm:p-8 relative overflow-hidden"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line-strong)",
              boxShadow:
                "inset 0 1px 0 rgba(255, 255, 255, 0.08), var(--shadow-soft)",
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

            <div className="mb-6">
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-mono border mb-3"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  borderColor: "rgba(139, 92, 246, 0.35)",
                  color: "var(--accent-text)",
                }}
              >
                <KeyRound className="w-3.5 h-3.5" strokeWidth={1.7} />
                <span>License Checkout</span>
              </span>
              <h1
                className="text-[26px] sm:text-[32px] font-medium tracking-[-0.025em] leading-[1.15]"
                style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
              >
                Your details for Craya
              </h1>
              <p className="mt-1.5 text-[14px]" style={{ color: "var(--dim)" }}>
                Enter your name and email address to issue your 2-PC Windows license key.
              </p>
            </div>

            <div className="space-y-4">
              {/* Name */}
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-[13px] font-medium mb-1.5"
                  style={{ color: "var(--text)" }}
                >
                  Full name
                </label>
                <div className="relative">
                  <User
                    className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "var(--faint)" }}
                    strokeWidth={1.6}
                  />
                  <input
                    id="checkout-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full h-11 pl-10 pr-3.5 rounded-[10px] border text-[14px] outline-none transition-colors focus:border-[#8B5CF6]"
                    style={{
                      backgroundColor: "var(--surface-muted)",
                      borderColor: "var(--line-strong)",
                      color: "var(--text)",
                    }}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-[13px] font-medium mb-1.5"
                  style={{ color: "var(--text)" }}
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "var(--faint)" }}
                    strokeWidth={1.6}
                  />
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 pl-10 pr-3.5 rounded-[10px] border text-[14px] outline-none transition-colors focus:border-[#8B5CF6]"
                    style={{
                      backgroundColor: "var(--surface-muted)",
                      borderColor: "var(--line-strong)",
                      color: "var(--text)",
                    }}
                  />
                </div>
              </div>

              {/* Wrong Email Consequence Notice */}
              <div
                className="rounded-[12px] border p-4 text-[13px] leading-[1.6]"
                style={{
                  backgroundColor: "rgba(245, 158, 11, 0.07)",
                  borderColor: "rgba(245, 158, 11, 0.32)",
                  color: "var(--dim)",
                }}
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="w-4 h-4 text-amber-400 shrink-0 mt-0.5"
                    strokeWidth={1.8}
                  />
                  <div>
                    <p className="font-medium text-[#FDE68A]">
                      Check your email carefully before continuing
                    </p>
                    <p className="mt-1">
                      Your license key and recovery record are tied directly to this email.
                      Entering a wrong or misspelled email can cause permanent loss of key
                      recovery, exposure to an unintended recipient who may consume your 2-PC
                      slots, and no automatic refund or free key replacement under our{" "}
                      <Link
                        href="/terms"
                        className="underline font-medium"
                        style={{ color: "var(--text)" }}
                      >
                        Terms &amp; Conditions
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>

              {/* Terms Agreement Checkbox */}
              <label className="flex items-start gap-3 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded accent-[#7C3AED] cursor-pointer shrink-0"
                />
                <span className="text-[13px] leading-[1.55]" style={{ color: "var(--dim)" }}>
                  I confirm that my name and email address are accurate, and I accept the{" "}
                  <Link
                    href="/terms"
                    className="underline font-medium"
                    style={{ color: "var(--accent-text)" }}
                  >
                    Terms &amp; Conditions
                  </Link>{" "}
                  including the consequences of entering an incorrect email.
                </span>
              </label>

              {error && (
                <p
                  role="alert"
                  className="rounded-[10px] border px-3.5 py-2.5 text-[13px]"
                  style={{
                    backgroundColor: "rgba(244, 63, 94, 0.08)",
                    borderColor: "rgba(244, 63, 94, 0.35)",
                    color: "#FDA4AF",
                  }}
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="group w-full h-11 px-4 rounded-[10px] text-[14px] font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-90 active:scale-[0.98] cursor-pointer disabled:opacity-55"
                style={{
                  backgroundColor: "var(--btn-bg)",
                  color: "var(--btn-text)",
                }}
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    <span>Generating your license key</span>
                  </>
                ) : (
                  <>
                    <span>Continue &amp; Get License Key</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.7}
                    />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Right: Order Summary */}
          <aside
            className="lg:col-span-5 rounded-[20px] border p-6"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              boxShadow: "var(--shadow-soft)",
            }}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b" style={{ borderColor: "var(--line)" }}>
              <div className="flex items-center gap-3">
                <CrayaMark size={32} />
                <div>
                  <h2
                    className="text-[16.5px] font-medium"
                    style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
                  >
                    Craya for Windows
                  </h2>
                  <p className="text-[12.5px]" style={{ color: "var(--dim)" }}>
                    Version 1.3.0 · x64 installer
                  </p>
                </div>
              </div>
              <span
                className="px-2.5 py-1 rounded-full text-[11px] font-medium"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent-text)",
                }}
              >
                30% off
              </span>
            </div>

            <div className="py-4 border-b flex items-baseline justify-between" style={{ borderColor: "var(--line)" }}>
              <span className="text-[13.5px]" style={{ color: "var(--dim)" }}>
                One-time launch price
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-[14px] line-through tabular-nums" style={{ color: "var(--faint)" }}>
                  $5.50
                </span>
                <strong
                  className="text-[28px] font-medium tabular-nums"
                  style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
                >
                  $3.85
                </strong>
              </div>
            </div>

            <ul className="space-y-2.5 py-4">
              {[
                "1 license key valid on up to 2 PCs",
                "Lifetime v1.x updates included",
                "Instant Craya-Setup.exe download",
                "No monthly subscription or cloud lock-in",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[13.5px]"
                  style={{ color: "var(--text)" }}
                >
                  <Check
                    className="w-4 h-4 shrink-0"
                    style={{ color: "var(--accent-text)" }}
                    strokeWidth={1.7}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div
              className="rounded-[12px] border p-3.5 text-[12.5px] leading-relaxed flex items-start gap-2.5"
              style={{
                backgroundColor: "var(--surface-muted)",
                borderColor: "var(--line)",
                color: "var(--dim)",
              }}
            >
              <ShieldCheck
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{ color: "var(--accent-text)" }}
                strokeWidth={1.7}
              />
              <span>
                After submitting, you are taken straight to your license key and installer
                download page.
              </span>
            </div>
          </aside>
        </motion.div>
      </main>
    </div>
  );
}
