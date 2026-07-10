// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — decision.forum",
  description:
    "A LegalDyne product. Powered by EXOCHAIN. Built on AI-SDLC Institute Standards. The institutional infrastructure behind decision.forum.",
};

export default function AboutPage() {
  return (
    <div className="bg-navy pt-20">
      {/* Hero */}
      <section className="py-24 lg:py-32 border-b border-white/10">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Institutional Foundation</p>
            <h1 className="text-white mb-8">
              Built on three institutional pillars.
            </h1>
            <p className="text-xl text-cool-gray font-sans leading-relaxed">
              decision.forum is not a startup. It is the product of a legal
              technology company, an open-source trust infrastructure, and a
              published governance methodology. Each pillar is independently
              auditable.
            </p>
          </div>
        </div>
      </section>

      {/* LegalDyne */}
      <section id="legaldyne" className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Parent Company</p>
            <h2 className="text-white mb-8">LegalDyne</h2>
            <div className="space-y-6 text-cool-gray font-sans leading-relaxed">
              <p>
                LegalDyne is a legal technology company operating litigation
                support and governance platforms. decision.forum is its flagship
                governance product — purpose-built for the intersection of
                institutional decision-making, AI governance, and evidentiary
                standards.
              </p>
              <p>
                LegalDyne&apos;s platform infrastructure is built on EXOCHAIN
                and governed by AI-SDLC Institute standards. This institutional
                foundation is not incidental — it is the basis for the legal
                admissibility posture that distinguishes decision.forum from
                every alternative.
              </p>
            </div>
            <div className="mt-8">
              <a
                href="https://legaldyne.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                legaldyne.com <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EXOCHAIN */}
      <section id="exochain" className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Trust Substrate</p>
            <h2 className="text-white mb-8">EXOCHAIN Foundation</h2>
            <div className="space-y-6 text-cool-gray font-sans leading-relaxed">
              <p>
                EXOCHAIN is a DAG-based event-sourced trust substrate with
                Byzantine Fault Tolerant consensus and deterministic finality.
                It was designed for legal and evidentiary use cases where
                immutability must be architectural, not policy-based.
              </p>
              <p>
                The core design principle: no administrative override mechanism
                exists. The architecture enforces its own constitutional rules
                cryptographically. This means decision.forum cannot alter a
                finalized Decision Record — even if compelled to by a court
                order, because the technical mechanism to do so does not exist.
              </p>
              <p>
                EXOCHAIN is open source. The codebase is publicly auditable.
                External security audits are published. PII and PHI never touch
                the ledger. Identity attestation is handled through
                cryptographic proofs — not stored data.
              </p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-6">
              <a
                href="https://exochain.foundation"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                exochain.foundation <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* AI-SDLC Institute */}
      <section id="ai-sdlc" className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Governance Standards</p>
            <h2 className="text-white mb-8">AI-SDLC Institute</h2>
            <div className="space-y-6 text-cool-gray font-sans leading-relaxed">
              <p>
                The AI-SDLC Institute develops and publishes the Standard
                Operating Procedures that govern every Decision Forum session.
                40+ SOPs define the methodology for AI model panel composition,
                deliberation round structure, Adversarial Review protocol,
                Minority Report preservation, and Evidence Bundle generation.
              </p>
              <p>
                The methodology is not proprietary. It is published on GitHub
                and auditable by any party — clients, opposing counsel,
                regulators, or independent researchers. This transparency is
                deliberate: a governance methodology that cannot be audited
                cannot be defended.
              </p>
              <p>
                The AI-IRB governance structure applies the three-branch
                model to AI decision governance: AI-IRB (legislative), Holons
                (executive), CGR Kernel (judicial). Each function is
                structurally independent.
              </p>
            </div>
            <div className="mt-8">
              <a
                href="https://ai-sdlc.institute"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                ai-sdlc.institute <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-12">
            <p className="label-text mb-6">Leadership</p>
            <h2 className="text-white mb-4">Robert Stewart</h2>
          </div>
          <div className="max-w-prose mx-auto">
            <div className="border border-white/10 bg-navy/40 p-8">
              <div className="mb-6">
                <h3 className="text-white font-serif text-2xl mb-2">Robert Stewart</h3>
                <p className="text-teal font-sans text-sm font-medium tracking-wide">
                  Founder & Executive Director, AI-SDLC Institute &bull; Principal, LegalDyne
                </p>
              </div>
              <div className="space-y-4 text-cool-gray font-sans leading-relaxed">
                <p>
                  Robert Stewart is a fractional CTO, governance architect, and
                  the Executive Director of the AI-SDLC Institute. He has spent
                  more than two decades at the intersection of technology
                  architecture, legal systems, and institutional governance.
                </p>
                <p>
                  He created decision.forum in response to a specific gap: the
                  absence of any institutional mechanism that could produce
                  forensic-grade evidence of informed board deliberation. The
                  platform is the practical application of the AI-IRB
                  methodology he developed and published through the AI-SDLC
                  Institute.
                </p>
                <p>
                  His view: governance tools that cannot themselves be audited
                  have no place in fiduciary decision-making. Every element of
                  decision.forum — the process, the infrastructure, the
                  methodology — is designed to survive the scrutiny it is meant
                  to enable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="section-container text-center">
          <h2 className="text-white mb-8">Evaluate the infrastructure yourself.</h2>
          <p className="text-cool-gray font-sans mb-12 max-w-prose mx-auto">
            EXOCHAIN is open source. AI-SDLC Institute SOPs are published.
            The methodology is auditable before you commit.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Request a Demo
            </Link>
            <Link href="/how-it-works" className="btn-text">
              Review the Architecture <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}