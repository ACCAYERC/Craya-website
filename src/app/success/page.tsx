import React from "react";
import type { Metadata } from "next";
import { SuccessClient } from "./SuccessClient";

export const metadata: Metadata = {
  title: "Craya | License & Download",
  description:
    "Copy your Craya 2-PC license key and download the Craya-Setup.exe installer for Windows 10 and 11.",
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string | string[] | undefined }>;
}) {
  const resolved = await searchParams;
  const rawKey = Array.isArray(resolved.key) ? resolved.key[0] : resolved.key;
  const licenseKey = typeof rawKey === "string" ? rawKey.trim() : "";
  const downloadUrl = process.env.NEXT_PUBLIC_CRAYA_EXE_URL ?? "";

  return <SuccessClient licenseKey={licenseKey} downloadUrl={downloadUrl} />;
}
