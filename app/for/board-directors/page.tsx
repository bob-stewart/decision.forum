// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Board Directors — decision.forum",
  description:
    "You can't un-sign a resolution. But you can prove it was informed. decision.forum for independent directors and board chairs.",
};

export default function ForBoardDirectorsPage() {
  return (
    <div className="bg-navy pt-20">
      {/* Hero */}
      <section className="py-24 lg:py-32 border-b border-white/10">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">For Board Directors</p>
            <h1 className="text-white mb-8 leading-tight">
              You cannot un-sign a resolution.
              <br />
              <span className="text-cool-gray">But you can prove it was informed.</span>
            </h1>
            <p className="text-xl text-cool-gray font-sans leading-relaxed mb-12">
              Independent directors now face non-exculpable personal liability
              for oversight failures. The Business Judgment Rule protects
              informed decisions. decision.forum makes every decision provably
              informed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">
                Request a Demo
              </Link>
              <Link href="/pricing" className="btn-text">
                View Pricing <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <h2 className="text-white mb-4">The exposure directors don&apos;t talk about openly.</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              {
                title: "Caremark liability has become a real threat.",
                body: "Caremark claims — where directors face personal liability for failure to implement adequate oversight systems — were once theoretical. After Marchand v. Barnhill (Del. Supr. 2019) and its progeny, they are routine. Officers face non-exculpable liability even when they acted in good faith, if the oversight system was inadequate.",
                stat: "Delaware courts dismissed only 2% of Caremark claims pre-Marchand. Post-Marchand, the dismissal rate has declined significantly.",
              },
              {
                title: "D&O insurance covers defense costs. It does not prevent reputational damage.",
                body: "D&O coverage typically reimburses defense costs — eventually. It does not prevent the reputational harm of being named in a shareholder derivative suit. And coverage is conditioned on the director having acted in good faith with an adequate process. A thin decision record is a coverage risk, not just a legal risk.",
                stat: "Average D&O defense costs for private companies: $150,000 to $1,000,000+. Average securities class action: over $10M.",
              },
              {
                title: "Meeting minutes are not a decision record.",
                body: "Board meeting minutes typically document who attended, what motions were made, and how votes were recorded. They do not document the alternatives considered, the assumptions stress-tested, the dissenting views heard, or the analysis that informed the decision. Under ex ante scrutiny, they are insufficient.",
                stat: "Courts evaluate the adequacy of board process based on what existed at the time of the decision — not what counsel reconstructs afterward.",
              },
              {
                title: "AI in the boardroom is not optional. It is already there.",
                body: "66% of boards are using AI in some capacity. Only 3% have integrated it with proper governance. Every undocumented AI-assisted decision is potential liability — not because AI was used, but because there is no audit trail proving how it was used and what oversight existed.",
                stat: "The EU AI Act creates explicit 'AI due care' and 'AI loyalty oversight' fiduciary obligations. US courts are watching.",
              },
            ].map((item, i) => (
              <div key={i} className="border-l-4 border-teal/30 pl-8">
                <h3 className="text-white font-serif text-xl mb-4">{item.title}</h3>
                <p className="text-cool-gray font-sans leading-relaxed mb-4">{item.body}</p>
                <p className="text-sm font-sans text-warm-gray italic border-t border-white/10 pt-4">{item.stat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How decision.forum addresses each */}
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <h2 className="text-white mb-4">What decision.forum provides for directors.</h2>
          </div>
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "A defensible decision record for every major deliberation",
                desc: "Every Decision Forum session produces a forensic-grade record that documents what was considered, what was challenged, and what was decided — at the moment it happened, not reconstructed afterward.",
              },
              {
                title: "Multi-source analysis that eliminates echo chamber risk",
                desc: "Independent AI models from different providers analyze each question without coordination. The Business Judgment Rule requires informed decisions — decision.forum makes the informedness provable.",
              },
              {
                title: "Adversarial Review that proves alternatives were weighed",
                desc: "A built-in challenge process actively surfaces flaws, risks, and unconsidered alternatives before the Decision Record is finalized. The review is preserved as part of the record.",
              },
              {
                title: "Minority Reports that demonstrate procedural rigor",
                desc: "Dissenting analysis is preserved permanently, not suppressed. When litigation asks 'did the board hear the other side?' — the Minority Report is the answer.",
              },
              {
                title: "Immutable records that cannot be questioned for authenticity",
                desc: "EXOCHAIN's deterministic finality means the record cannot be altered by anyone — including decision.forum. When outside counsel receives the Evidence Bundle, authenticity is self-proving.",
              },
              {
                title: "Governance methodology that is itself auditable",
                desc: "40+ published AI-SDLC Institute SOPs govern every session. The process is as defensible as the output.",
              },
            ].map((item, i) => (
              <div key={i} className="border border-white/10 bg-slate/20 p-6">
                <h3 className="text-white font-serif text-lg mb-3">{item.title}</h3>
                <p className="text-cool-gray font-sans text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scenario */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Scenario</p>
            <h2 className="text-white mb-8">The call no director wants to receive.</h2>
            <div className="space-y-6 text-cool-gray font-sans leading-relaxed">
              <p>
                Eighteen months ago, your board approved an acquisition. The
                integration has struggled. A shareholder group is now claiming
                the board failed to conduct adequate due diligence.
              </p>
              <p>
                Outside counsel calls. They ask: what documentation exists
                showing the board&apos;s deliberative process — the alternatives
                considered, the risks identified, the dissenting views heard?
              </p>
              <p className="text-white font-medium">
                Without decision.forum: The answer is meeting minutes and
                board materials. Counsel reconstructs the narrative. Discovery
                proceeds. Settlement discussions begin.
              </p>
              <p className="text-teal font-medium">
                With decision.forum: The answer is the Evidence Bundle.
                Multi-model analysis of the acquisition from five independent AI
                models. Adversarial Review identifying three specific risk
                factors that were stress-tested. A Minority Report documenting
                the dissenting valuation analysis. Panel Confidence Index: 91%.
                Cryptographically finalized at the time of the deliberation.
                Self-authenticating under FRE 902(13/14).
              </p>
              <p>
                The Business Judgment Rule protects informed decisions.
                decision.forum makes the informedness provable — at the time
                it happens, not when you need to prove it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Recommendation */}
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto text-center">
            <p className="label-text mb-6">Recommended Tier</p>
            <h2 className="text-white mb-4">Board tier: $24,000/year.</h2>
            <p className="text-cool-gray font-sans leading-relaxed mb-12 max-w-prose mx-auto">
              The Board tier provides 15 seats with role-based access, 250
              Decision Forum sessions per month, Evidence Bundle export, and
              priority support. Sized for operating boards with full deliberation
              calendars.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Request a Demo
              </Link>
              <Link href="/pricing" className="btn-text">
                Full Pricing Details <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}