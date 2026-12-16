"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { CrayaLogo, CrayaMark } from "../../components/CrayaLogo";

const EASE = [0.22, 1, 0.36, 1] as const;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PERKS = [
  "1 license key valid on up to 2 PCs",
  "Lifetime v1.x updates included",
  "Instant Craya-Setup.exe download",
  "No monthly subscription or cloud lock-in",
];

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
              opacity: [0.35, 0.55, 0.35],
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

      {/* Top Navigation */}
      <motion.header
        initial={reducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="relative z-10 max-w-[940px] w-full mx-auto flex items-center justify-between gap-4 mb-10"
      >
        <Link href="/" className="no-underline" aria-label="Craya home">
          <CrayaLogo size={24} priority />
        </Link>

        <Link
          href="/#pricing"
          className="group inline-flex items-center gap-2 py-1.5 text-[13px] font-medium no-underline transition-colors hover:opacity-80"
          style={{ color: "var(--dim)" }}
        >
          <ArrowLeft
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
            strokeWidth={1.6}
          />
          <span>Back to pricing</span>
        </Link>
      </motion.header>

      {/* Main Checkout Layout */}
      <main className="relative z-10 flex-1 flex items-center justify-center">
        <div className="max-w-[940px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Streamlined Form (No Boxed Cards) */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="mb-7">
              <motion.span
                initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.06, ease: EASE }}
                className="inline-flex items-center gap-1.5 text-[12px] font-mono uppercase tracking-[0.08em] mb-2.5"
                style={{ color: "var(--accent-text)" }}
              >
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.7} />
                <span>Buy now</span>
              </motion.span>

              <h1
                className="text-[28px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.14]"
                style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
              >
                Your details for Craya
              </h1>
              <p className="mt-2 text-[14px]" style={{ color: "var(--dim)" }}>
                Enter your name and email address to buy now and issue your 2-PC Windows
                license key.
              </p>
            </div>

            <div className="space-y-5">
              {/* Name */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08, ease: EASE }}
              >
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
                    className="w-full h-11 pl-10 pr-3.5 rounded-[10px] border text-[14px] outline-none transition-all duration-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
                    style={{
                      backgroundColor: "var(--surface-muted)",
                      borderColor: "var(--line-strong)",
                      color: "var(--text)",
                    }}
                  />
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.14, ease: EASE }}
              >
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
                    className="w-full h-11 pl-10 pr-3.5 rounded-[10px] border text-[14px] outline-none transition-all duration-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
                    style={{
                      backgroundColor: "var(--surface-muted)",
                      borderColor: "var(--line-strong)",
                      color: "var(--text)",
                    }}
                  />
                </div>
              </motion.div>

              {/* Inline Warning Strip (No Box) */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.2, ease: EASE }}
                className="border-l-2 border-amber-400/70 pl-4 py-1 text-[13px] leading-[1.6]"
                style={{ color: "var(--dim)" }}
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="w-4 h-4 text-amber-400 shrink-0 mt-0.5"
                    strokeWidth={1.8}
                  />
                  <div>
                    <p className="font-medium text-[#FDE68A]">
                      Check your email carefully before buying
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
              </motion.div>

              {/* Terms Agreement */}
              <motion.label
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.24, ease: EASE }}
                className="flex items-start gap-3 pt-1 cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded accent-[#7C3AED] cursor-pointer shrink-0 transition-transform active:scale-90"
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
              </motion.label>

              {/* Animated Error Message */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.p
                    key={error}
                    role="alert"
                    initial={reducedMotion ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="border-l-2 border-rose-400 pl-3.5 py-1 text-[13px] text-[#FDA4AF]"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Buy Now Submit Button */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.28, ease: EASE }}
                className="pt-1"
              >
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={reducedMotion || submitting ? {} : { y: -1 }}
                  whileTap={reducedMotion || submitting ? {} : { scale: 0.985 }}
                  transition={{ duration: 0.16, ease: EASE }}
                  className="group w-full h-11 px-5 rounded-[10px] text-[14px] font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-95 cursor-pointer disabled:opacity-55"
                  style={{
                    backgroundColor: "var(--btn-bg)",
                    color: "var(--btn-text)",
                  }}
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      <span>Preparing your buy now order...</span>
                    </>
                  ) : (
                    <>
                      <span>Buy now</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.7}
                      />
                    </>
                  )}
                </motion.button>
              </motion.div>
            </div>
          </motion.form>

          {/* Right: Clean Summary Flow Separated by Hairlines (No Box) */}
          <motion.aside
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
            className="lg:col-span-5 lg:border-l lg:pl-10 pt-6 lg:pt-0 border-t lg:border-t-0"
            style={{ borderColor: "var(--line)" }}
          >
            <div
              className="flex items-center justify-between gap-3 pb-5 border-b"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex items-center gap-3">
                <CrayaMark size={32} />
                <div>
                  <h2
                    className="text-[17px] font-medium"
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
                className="text-[11.5px] font-mono font-medium"
                style={{ color: "var(--accent-text)" }}
              >
                30% off
              </span>
            </div>

            <div
              className="py-5 border-b flex items-baseline justify-between"
              style={{ borderColor: "var(--line)" }}
            >
              <span className="text-[13.5px]" style={{ color: "var(--dim)" }}>
                One-time launch price
              </span>
              <div className="flex items-baseline gap-2">
                <span
                  className="text-[14px] line-through tabular-nums"
                  style={{ color: "var(--faint)" }}
                >
                  $5.50
                </span>
                <strong
                  className="text-[30px] font-medium tabular-nums"
                  style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
                >
                  $3.85
                </strong>
              </div>
            </div>

            <ul className="space-y-3 py-5 border-b" style={{ borderColor: "var(--line)" }}>
              {PERKS.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={reducedMotion ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.18 + idx * 0.05, ease: EASE }}
                  className="flex items-center gap-2.5 text-[13.5px]"
                  style={{ color: "var(--text)" }}
                >
                  <Check
                    className="w-4 h-4 shrink-0"
                    style={{ color: "var(--accent-text)" }}
                    strokeWidth={1.8}
                  />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            <div
              className="pt-4 text-[12.5px] leading-relaxed flex items-start gap-2.5"
              style={{ color: "var(--dim)" }}
            >
              <ShieldCheck
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{ color: "var(--accent-text)" }}
                strokeWidth={1.7}
              />
              <span>
                After clicking Buy now, you are taken straight to your license key and
                installer download page.
              </span>
            </div>
          </motion.aside>
        </div>
      </main>
    </div>
  );
}