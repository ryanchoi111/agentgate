import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AgentGate — Governance for AI Coding Agents",
  description:
    "Policy enforcement, merge orchestration, and a triage dashboard for teams running AI coding agents at scale. Join the waitlist.",
  openGraph: {
    title: "AgentGate — Governance for AI Coding Agents",
    description:
      "Policy enforcement, merge orchestration, and a triage dashboard for teams running AI coding agents at scale.",
    type: "website",
    siteName: "AgentGate",
  },
  twitter: {
    card: "summary_large_image",
    title: "AgentGate — Governance for AI Coding Agents",
    description:
      "Policy enforcement, merge orchestration, and a triage dashboard for teams running AI coding agents at scale.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
