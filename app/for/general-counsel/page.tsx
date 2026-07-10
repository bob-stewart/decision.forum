// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For General Counsel — decision.forum",
  description:
    "Every GC knows that the worst discovery response is 'we don't have documentation for that.' decision.forum for general counsel and CLOs.",
};

export default function ForGeneralCounselPage() {
  return (
    <div className="bg-navy pt-20">
      {/* Hero */}
      <section className="py-24 lg:py-32 border-b border-white/10">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">For General Counsel</p>
            <h1 className="text-white mb-8 leading-tight">
              When they come for the decision record,
              <br />
              <span className="text-cool-gray">you will have one.</span>
            </h1>
            <p className="text-xl text-cool-gray font-sans leading-relaxed mb-12">
              Every GC knows that the worst discovery response is &ldquo;we
              do not have documentation for that.&rdquo; decision.forum
              produces the evidence your outside counsel will wish every
              client had.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">
                Request a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <h2 className="text-white mb-4">What GCs know that executives forget.</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              {
                title: "Discovery comes for the decision process, not just the outcome.",
                body: "When a challenged decision goes to discovery, opposing counsel does not just ask what was decided. They ask what process produced the decision. What alternatives were considered. What risks were identified. What dissenting views were heard. Meeting minutes and slide decks do not answer those questions.",
              },
              {
                title: "Reconstructed narratives are more dangerous than gaps.",
                body: "Boards that reconstruct the decision rationale after litigation begins face a worse position than boards with documented gaps. Post-hoc rationalization is detectable, challenges credibility, and can implicate counsel. A contemporaneous forensic record eliminates the reconstruction problem entirely.",
              },
              {
                title: "AI records designed for discoverability are your defense, not your risk.",
                body: "The concern that AI-generated records could be used against the company misunderstands the posture. Under Caremark and its progeny, the question is whether the board had an adequate oversight system. A forensic-grade deliberation record that shows multi-model analysis, adversarial review, and documented dissent is evidence of adequate process — not a liability.",
              },
              {
                title: "AI in the boardroom without governance creates new exposure.",
                body: "When the board uses an AI tool — and they do, whether or not you know about it — and there is no governance record of how it was used, what oversight existed, and what the output was, you have an undocumented AI-assisted decision. That is a Caremark exposure, not a technology benefit.",
              },
            ].map((item, i) => (
              <div key={i} className="border-l-4 border-gold/40 pl-8">
                <h3 className="text-white font-serif text-xl mb-4">{item.title}</h3>
                <p className="text-cool-gray font-sans leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What GC Gets */}
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-12">
            <h2 className="text-white mb-4">What you hand to outside counsel.</h2>
            <p className="text-cool-gray font-sans leading-relaxed">
              The Evidence Bundle is designed to be placed in outside
              counsel&apos;s hands — and to speak for itself.
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                item: "Contemporaneous record",
                desc: "Generated at the time of deliberation, not reconstructed. Timestamp is cryptographically proven on EXOCHAIN.",
              },
              {
                item: "Multi-source analysis",
                desc: "Independent AI models from different providers. Eliminates single-source bias argument. Documents breadth of analysis.",
              },
              {
                item: "Adversarial Review findings",
                desc: "Specific risks identified, alternatives challenged, assumptions stress-tested — all documented and preserved.",
              },
              {
                item: "Minority Report",
                desc: "Dissenting perspectives preserved permanently. Proves the board heard and considered the opposing case.",
              },
              {
                item: "Panel Confidence Index",
                desc: "Quantified degree of analytical alignment across independent models. Provides objective measure of deliberative rigor.",
              },
              {
                item: "Participant identity attestation",
                desc: "Cryptographic proof of who participated, when, and in what capacity. Satisfies FRE 901.",
              },
              {
                item: "bailment.ai contract reference",
                desc: "Every session wrapped in a signed legal instrument. Not a log — a contract with standing.",
              },
              {
                item: "Self-authenticating under FRE 902(13/14)",
                desc: "No live network access required for verification. The Evidence Bundle carries its own proof of integrity.",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 border-b border-white/5 py-4">
                <div className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0 mt-2" />
                <div>
                  <p className="text-white font-sans font-medium text-sm mb-1">{item.item}</p>
                  <p className="text-cool-gray font-sans text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container text-center">
          <h2 className="text-white mb-8 max-w-2xl mx-auto">
            The evidence your outside counsel will wish every client had.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Request a Demo
            </Link>
            <Link href="/how-it-works" className="btn-text">
              Review the Trust Architecture <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}