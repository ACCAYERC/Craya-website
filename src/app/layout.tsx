import type { Metadata } from "next";
import {
  DM_Sans,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Pixelify_Sans,
} from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-pixelify",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://craya-website.vercel.app"),
  title: "Craya | Quiet Windows Notch for Focus, Music, and Tools",
  description:
    "A compact notch at the top of your Windows screen for music controls, focus timers, tasks, AI shortcuts, and clipboard history.",
  openGraph: {
    title: "Craya | Quiet Windows Notch for Focus, Music, and Tools",
    description:
      "A compact notch at the top of your Windows screen for music controls, focus timers, tasks, AI shortcuts, and clipboard history.",
    url: "https://craya-website.vercel.app",
    siteName: "Craya",
    type: "website",
    images: [{ url: "/more/overview-hud.jpg", width: 1344, height: 756, alt: "Craya Windows notch HUD" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Craya | Quiet Windows Notch for Focus, Music, and Tools",
    description:
      "A compact notch at the top of your Windows screen for music controls, focus timers, tasks, AI shortcuts, and clipboard history.",
    images: ["/more/overview-hud.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${dmSans.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${pixelifySans.variable}`}
    >
      <body className="bg-[#0D0F12] text-[#F8FAFC] antialiased">
        {children}
      </body>
    </html>
  );
}
