import React from "react";
import type { Metadata } from "next";
import { CheckoutClient } from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Craya | Checkout",
  description:
    "Enter your name and email address to receive your Craya 2-PC Windows license key and installer.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
