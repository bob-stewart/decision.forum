// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For PE/VC Portfolio Governance — decision.forum",
  description: "Your portfolio governance is only as strong as your weakest board. decision.forum standardizes decision governance across your portfolio.",
};

export default function ForPortfolioPage() {
  return (
    <div className="bg-navy pt-20">
      <section className="py-24 lg:py-32 border-b border-white/10">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">For PE/VC Portfolio Governance</p>
            <h1 className="text-white mb-8 leading-tight">
              Your portfolio governance is only as strong as your weakest board.
            </h1>
            <p className="text-xl text-cool-gray font-sans leading-relaxed mb-12">
              One undocumented board decision at one portfolio company can taint
              the entire fund. decision.forum standardizes decision governance
              across your portfolio without scaling headcount.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">Request a Demo</Link>
              <Link href="/pricing" className="btn-text">View Pricing <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              { title: "Inconsistent governance creates fund-level risk.", body: "A governance failure at any portfolio company — inadequate documentation of a major strategic decision, undisclosed AI tool usage, thin oversight records — can expose the GP to claims that it failed to maintain adequate governance standards across the portfolio." },
              { title: "Standardization at scale requires infrastructure, not headcount.", body: "Manual governance oversight across 20 or 50 portfolio companies is not scalable. decision.forum provides a consistent, auditable decision governance process at every company without adding board members or legal staff." },
              { title: "Exit-readiness increasingly includes governance records.", body: "Acquirers and IPO underwriters are asking about AI governance and decision documentation. A portfolio company with a complete Decision Archive — searchable, forensic-grade, self-authenticating — is materially better positioned than one that needs to reconstruct its governance history." },
            ].map((item, i) => (
              <div key={i} className="border-l-4 border-teal/30 pl-8">
                <h3 className="text-white font-serif text-xl mb-4">{item.title}</h3>
                <p className="text-cool-gray font-sans leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 text-center">
        <div className="section-container">
          <h2 className="text-white mb-8 max-w-2xl mx-auto">Standardize governance across your portfolio.</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">Request a Demo</Link>
            <Link href="/pricing" className="btn-text">Enterprise Pricing <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}