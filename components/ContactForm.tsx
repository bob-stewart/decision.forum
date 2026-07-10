// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // Simulate submission — replace with actual endpoint
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-teal/30 bg-teal/5 p-8">
        <h3 className="text-white font-serif text-2xl mb-4">Request received.</h3>
        <p className="text-cool-gray font-sans leading-relaxed mb-6">
          You will hear from us within one business day to schedule your
          demonstration.
        </p>
        <p className="text-cool-gray font-sans text-sm leading-relaxed">
          In the meantime, explore how Evidence Bundles satisfy Federal Rules
          of Evidence:
        </p>
        <div className="mt-4">
          <a href="/how-it-works" className="btn-text text-sm">
            Review the Trust Architecture <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Honeypot */}
      <input
        type="text"
        name="_trap"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name" className="block text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full bg-slate border border-white/10 text-white font-sans px-4 py-3 text-sm focus:outline-none focus:border-teal/50 transition-colors placeholder:text-warm-gray"
          placeholder="Robert Stewart"
        />
      </div>

      <div>
        <label htmlFor="title" className="block text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          className="w-full bg-slate border border-white/10 text-white font-sans px-4 py-3 text-sm focus:outline-none focus:border-teal/50 transition-colors placeholder:text-warm-gray"
          placeholder="General Counsel"
        />
      </div>

      <div>
        <label htmlFor="organization" className="block text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">
          Organization
        </label>
        <input
          id="organization"
          name="organization"
          type="text"
          required
          className="w-full bg-slate border border-white/10 text-white font-sans px-4 py-3 text-sm focus:outline-none focus:border-teal/50 transition-colors placeholder:text-warm-gray"
          placeholder="Organization name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">
          Work Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full bg-slate border border-white/10 text-white font-sans px-4 py-3 text-sm focus:outline-none focus:border-teal/50 transition-colors placeholder:text-warm-gray"
          placeholder="you@organization.com"
        />
      </div>

      <div>
        <label htmlFor="use_case" className="block text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">
          Primary Use Case
        </label>
        <select
          id="use_case"
          name="use_case"
          required
          className="w-full bg-slate border border-white/10 text-white font-sans px-4 py-3 text-sm focus:outline-none focus:border-teal/50 transition-colors appearance-none"
        >
          <option value="" disabled selected>Select one</option>
          <option value="board_governance">Board Governance</option>
          <option value="executive">Executive Decision-Making</option>
          <option value="portfolio">Portfolio Governance</option>
          <option value="legal_compliance">Legal / Compliance</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="board_size" className="block text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">
          Board / Committee Members (approx.)
        </label>
        <select
          id="board_size"
          name="board_size"
          className="w-full bg-slate border border-white/10 text-white font-sans px-4 py-3 text-sm focus:outline-none focus:border-teal/50 transition-colors appearance-none"
        >
          <option value="">Select range</option>
          <option value="1_5">1–5</option>
          <option value="6_15">6–15</option>
          <option value="16_50">16–50</option>
          <option value="50_plus">50+</option>
        </select>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full justify-center"
        >
          {submitting ? "Submitting..." : "Request a Demo"}
        </button>
      </div>

      <p className="text-xs text-warm-gray font-sans leading-relaxed">
        decision.forum does not sell or share contact information. You will
        receive a single response from our team to schedule your
        demonstration.
      </p>
    </form>
  );
}