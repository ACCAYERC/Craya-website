import React from "react";
import type { Metadata } from "next";
import { SuccessClient } from "./SuccessClient";

export const metadata: Metadata = {
  title: "Craya | License Key & Installer Download",
  description:
    "Copy your Craya 2-PC license key, read your thank-you note, and download CRAYA_1.0.1_x64-setup.exe for Windows 10 and 11.",
};

function getSingleParam(value: string | string[] | undefined): string {
  const first = Array.isArray(value) ? value[0] : value;
  return typeof first === "string" ? first.trim() : "";
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{
    key?: string | string[] | undefined;
    name?: string | string[] | undefined;
    email?: string | string[] | undefined;
  }>;
}) {
  const resolved = await searchParams;
  const licenseKey = getSingleParam(resolved.key);
  const buyerName = getSingleParam(resolved.name);
  const buyerEmail = getSingleParam(resolved.email);
  const downloadUrl = "/CRAYA_1.0.1_x64-setup.exe";

  return (
    <SuccessClient
      licenseKey={licenseKey}
      buyerName={buyerName}
      buyerEmail={buyerEmail}
      downloadUrl={downloadUrl}
    />
  );
}
