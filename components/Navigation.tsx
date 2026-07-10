// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-sm border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="section-container flex items-center justify-between h-16 lg:h-20">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-serif text-xl font-semibold text-white tracking-tight hover:text-gold transition-colors"
        >
          decision.forum
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <Link
            href="/how-it-works"
            className="text-sm font-sans font-medium text-cool-gray hover:text-white transition-colors tracking-wide"
          >
            How It Works
          </Link>
          <div className="relative group">
            <button className="text-sm font-sans font-medium text-cool-gray hover:text-white transition-colors tracking-wide flex items-center gap-1">
              For
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className="absolute top-full left-0 mt-2 w-56 bg-slate border border-white/10 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <Link href="/for/board-directors" className="block px-4 py-3 text-sm text-cool-gray hover:text-white hover:bg-navy/50 transition-colors">
                Board Directors
              </Link>
              <Link href="/for/general-counsel" className="block px-4 py-3 text-sm text-cool-gray hover:text-white hover:bg-navy/50 transition-colors">
                General Counsel
              </Link>
              <Link href="/for/portfolio-governance" className="block px-4 py-3 text-sm text-cool-gray hover:text-white hover:bg-navy/50 transition-colors">
                PE/VC Portfolio Governance
              </Link>
              <Link href="/for/executive-teams" className="block px-4 py-3 text-sm text-cool-gray hover:text-white hover:bg-navy/50 transition-colors">
                Executive Teams
              </Link>
            </div>
          </div>
          <Link
            href="/pricing"
            className="text-sm font-sans font-medium text-cool-gray hover:text-white transition-colors tracking-wide"
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className="text-sm font-sans font-medium text-cool-gray hover:text-white transition-colors tracking-wide"
          >
            About
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/contact"
            className="text-sm font-sans font-medium text-cool-gray hover:text-white transition-colors tracking-wide"
          >
            Sign In
          </Link>
          <Link href="/contact" className="btn-primary text-sm px-5 py-2.5">
            Request a Demo
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden text-cool-gray hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-slate border-t border-white/10">
          <div className="px-6 py-4 space-y-4">
            <Link href="/how-it-works" className="block text-cool-gray hover:text-white transition-colors py-2" onClick={() => setMenuOpen(false)}>
              How It Works
            </Link>
            <Link href="/for/board-directors" className="block text-cool-gray hover:text-white transition-colors py-2" onClick={() => setMenuOpen(false)}>
              For Board Directors
            </Link>
            <Link href="/for/general-counsel" className="block text-cool-gray hover:text-white transition-colors py-2" onClick={() => setMenuOpen(false)}>
              For General Counsel
            </Link>
            <Link href="/pricing" className="block text-cool-gray hover:text-white transition-colors py-2" onClick={() => setMenuOpen(false)}>
              Pricing
            </Link>
            <Link href="/about" className="block text-cool-gray hover:text-white transition-colors py-2" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <div className="pt-4 border-t border-white/10">
              <Link href="/contact" className="btn-primary w-full text-center text-sm" onClick={() => setMenuOpen(false)}>
                Request a Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}