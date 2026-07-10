// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Executive Teams — decision.forum",
  description: "The Caremark standard doesn't care that you meant well. decision.forum for CEOs, CFOs, and COOs at growth-stage and mid-market companies.",
};

export default function ForExecutiveTeamsPage() {
  return (
    <div className="bg-navy pt-20">
      <section className="py-24 lg:py-32 border-b border-white/10">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">For Executive Teams</p>
            <h1 className="text-white mb-8 leading-tight">
              The Caremark standard does not care that you meant well.
            </h1>
            <p className="text-xl text-cool-gray font-sans leading-relaxed mb-12">
              When a strategic decision is questioned — and it will be — the
              leaders who adopted forensic decision governance are not defending
              themselves. They are presenting evidence.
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
              { title: "Good faith is not a defense without documentation.", body: "The Business Judgment Rule protects officers and directors who made decisions on an informed basis. \"Informed\" is a legal standard, not a subjective one. Without contemporaneous documentation of the analysis that informed the decision, good faith is an assertion — not evidence." },
              { title: "AI tools used without governance create new exposure.", body: "When your executive team uses an AI tool to inform a major strategic decision — and does not document how the tool was used, what oversight existed, and what the output was — you have an undocumented AI-assisted decision. Under emerging fiduciary standards, that is an oversight failure." },
              { title: "The question is not whether decisions will be challenged. It is when.", body: "Growth-stage and mid-market companies face the same scrutiny as public companies once a significant event occurs: a failed acquisition, a regulatory action, a leadership dispute. The leaders who built the evidence trail before the event are in a fundamentally different position than those who did not." },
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
          <h2 className="text-white mb-8 max-w-2xl mx-auto">Be the one who saw it coming.</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">Request a Demo</Link>
            <Link href="/how-it-works" className="btn-text">How It Works <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}