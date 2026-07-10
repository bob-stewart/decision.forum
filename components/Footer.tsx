// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10">
      {/* Trust Strip */}
      <div className="border-b border-white/10">
        <div className="section-container py-6">
          <p className="text-sm text-cool-gray text-center font-sans tracking-wider">
            Powered by{" "}
            <a
              href="https://exochain.foundation"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-teal transition-colors"
            >
              EXOCHAIN
            </a>{" "}
            &bull; Built on{" "}
            <a
              href="https://ai-sdlc.institute"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-teal transition-colors"
            >
              AI-SDLC Institute
            </a>{" "}
            Standards &bull; A{" "}
            <a
              href="https://legaldyne.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-teal transition-colors"
            >
              LegalDyne
            </a>{" "}
            Product
          </p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="font-serif text-xl font-semibold text-white tracking-tight">
              decision.forum
            </Link>
            <p className="mt-4 text-sm text-cool-gray font-sans leading-relaxed">
              Forensic-grade decision governance for boards and C-suites.
            </p>
            <p className="mt-4 text-xs text-warm-gray font-sans italic">
              The IRB for business.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-4">
              Platform
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/how-it-works", label: "How It Works" },
                { href: "/pricing", label: "Pricing" },
                { href: "/contact", label: "Request a Demo" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cool-gray hover:text-white transition-colors font-sans"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For */}
          <div>
            <h4 className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-4">
              For
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/for/board-directors", label: "Board Directors" },
                { href: "/for/general-counsel", label: "General Counsel" },
                { href: "/for/portfolio-governance", label: "Portfolio Governance" },
                { href: "/for/executive-teams", label: "Executive Teams" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cool-gray hover:text-white transition-colors font-sans"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About" },
                { href: "/about#legaldyne", label: "LegalDyne" },
                { href: "/about#exochain", label: "EXOCHAIN Foundation" },
                { href: "/about#ai-sdlc", label: "AI-SDLC Institute" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cool-gray hover:text-white transition-colors font-sans"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-warm-gray font-sans">
            &copy; {new Date().getFullYear()} LegalDyne, Inc. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            {[
              { href: "/privacy", label: "Privacy Policy" },
              { href: "/terms", label: "Terms of Service" },
              { href: "/security", label: "Security & Compliance" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-xs text-warm-gray hover:text-cool-gray transition-colors font-sans"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-8">
          <p className="text-xs text-warm-gray font-sans leading-relaxed max-w-3xl">
            decision.forum provides decision governance tools and documentation. It does not
            provide legal advice. Consult qualified legal counsel regarding your specific
            governance obligations. Evidence Bundle admissibility may vary by jurisdiction.
          </p>
        </div>
      </div>
    </footer>
  );
}