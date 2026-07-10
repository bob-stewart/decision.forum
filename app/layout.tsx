// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "decision.forum — Forensic-Grade Decision Governance for Boards & C-Suites",
  description:
    "The first decision governance platform that produces legally admissible evidence of informed, deliberated, stress-tested institutional decision-making. Powered by EXOCHAIN.",
  openGraph: {
    title: "decision.forum — Your board's decisions are defensible. Can you prove it?",
    description:
      "Forensic-grade Decision Records through multi-model AI consensus on a constitutionally enforced trust substrate.",
    type: "website",
    url: "https://decision.forum",
    siteName: "decision.forum",
  },
  twitter: {
    card: "summary_large_image",
    title: "decision.forum — Forensic-Grade Decision Governance",
    description:
      "Forensic-grade Decision Records through multi-model AI consensus on a constitutionally enforced trust substrate.",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://decision.forum"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}