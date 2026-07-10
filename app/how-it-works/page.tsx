// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works — decision.forum",
  description:
    "The Decision Forum process: multi-model AI consensus, EXOCHAIN trust architecture, legal standing under Federal Rules of Evidence, and AI-IRB governance.",
};

export default function HowItWorksPage() {
  return (
    <div className="bg-navy pt-20">
      {/* Hero */}
      <section className="bg-navy py-24 lg:py-32 border-b border-white/10">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Process & Architecture</p>
            <h1 className="text-white mb-8">
              How a Decision Forum session works.
            </h1>
            <p className="text-xl text-cool-gray font-sans leading-relaxed">
              Every Decision Forum session follows a constitutionally enforced
              process — from question intake through cryptographically sealed
              Evidence Bundle. No step is optional. No shortcut is permitted by
              the architecture.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: The Process */}
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <p className="label-text mb-6">The Decision Forum Process</p>
            <h2 className="text-white mb-8">
              A real-world scenario: evaluating a $50M acquisition.
            </h2>
            <p className="text-lg text-cool-gray font-sans leading-relaxed">
              Your board is evaluating an $85M acquisition target. Integration
              risk is substantial. Regulatory exposure is unclear. Here is what
              a Decision Forum session produces — and why it matters when the
              decision is later questioned.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            {[
              {
                step: "01",
                title: "Question Framing",
                scenario:
                  "The board chair submits: \"Should the board approve the proposed acquisition of [Target Company] at the $85M valuation, given current market conditions, integration risk, and regulatory exposure?\"",
                mechanism:
                  "The question is cryptographically timestamped upon submission. The Decision Forum session is opened. All subsequent events are recorded to EXOCHAIN.",
                legal: "Establishes the evidential perimeter. Timestamp satisfies FRE 901(b)(9).",
              },
              {
                step: "02",
                title: "Independent Panel Analysis",
                scenario:
                  "Five frontier AI models — from independent providers, with no coordination — analyze the acquisition question in parallel.",
                mechanism:
                  "Models include Claude, GPT, Gemini, Grok, and DeepSeek — selected to minimize training correlation and maximize perspective diversity. Each produces a complete, independent analysis.",
                legal: "Multi-source independence eliminates single-point-of-bias objection.",
              },
              {
                step: "03",
                title: "Deliberation Rounds",
                scenario:
                  "Each model reviews the other models' analyses. Initial convergence is measured: 78%. Specific disagreements are identified and surfaced.",
                mechanism:
                  "Models revise positions based on each other's reasoning — not on authority, but on argument. Convergence is re-measured after each round. The process continues until convergence threshold is reached or a Minority Report is warranted.",
                legal: "Deliberation record demonstrates consideration of multiple perspectives.",
              },
              {
                step: "04",
                title: "Adversarial Review",
                scenario:
                  "The built-in Adversarial Review challenges the emerging consensus. It identifies: regulatory exposure in EU market (underweighted by panel); integration timeline underestimated by 40%; key personnel retention risk not adequately modeled.",
                mechanism:
                  "The Adversarial Review is not optional and cannot be bypassed. It is a separate process designed to find flaws in the consensus — not to validate it.",
                legal: "Demonstrates stress-testing of the decision — central to Business Judgment Rule defense.",
              },
              {
                step: "05",
                title: "Minority Report",
                scenario:
                  "One model maintained that the valuation premium was unjustified given comparable transactions. This dissenting view did not converge with the majority.",
                mechanism:
                  "Minority Reports are preserved permanently and included in the Evidence Bundle. They cannot be removed or suppressed. They prove the board considered — and documented — the opposing case.",
                legal: "Documented dissent is often more valuable than consensus in litigation defense.",
              },
              {
                step: "06",
                title: "Decision Record Generation",
                scenario:
                  "Final Panel Confidence Index: 91%. The Decision Record is generated, cryptographically signed, identity-verified, and recorded to EXOCHAIN with deterministic finality.",
                mechanism:
                  "The Evidence Bundle includes: panel composition, all analyses, deliberation transcripts, adversarial review findings, minority report, convergence scores, participant identity attestations, bailment contract reference, and EXOCHAIN checkpoint.",
                legal: "Satisfies FRE 901, 803(6), and 902(13/14). Self-authenticating. No network access required for verification.",
              },
            ].map((item, i) => (
              <div key={i} className="border border-white/10 bg-slate/30 p-8">
                <div className="flex items-start gap-4 mb-6">
                  <span className="text-xs font-mono text-teal flex-shrink-0 pt-1 font-medium">
                    {item.step}
                  </span>
                  <h3 className="text-white font-serif text-xl">{item.title}</h3>
                </div>
                <div className="space-y-4 pl-8">
                  <div>
                    <p className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">Scenario</p>
                    <p className="text-cool-gray font-sans text-sm leading-relaxed">{item.scenario}</p>
                  </div>
                  <div>
                    <p className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">Mechanism</p>
                    <p className="text-cool-gray font-sans text-sm leading-relaxed">{item.mechanism}</p>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-xs font-sans font-semibold tracking-widest uppercase text-teal mb-2">Legal Significance</p>
                    <p className="text-sm font-sans text-white">{item.legal}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Trust Architecture */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <p className="label-text mb-6">Trust Architecture</p>
            <h2 className="text-white mb-8">EXOCHAIN: the constitutional substrate.</h2>
            <p className="text-lg text-cool-gray font-sans leading-relaxed">
              EXOCHAIN is not a blockchain in the consumer sense. It is a
              DAG-based event-sourced ledger with Byzantine Fault Tolerant
              consensus and deterministic finality — purpose-built for
              evidentiary use cases.
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "DAG-Based Event Sourcing",
                desc: "Directed Acyclic Graph architecture ensures every event has a cryptographically verified causal chain. Events cannot be inserted retroactively.",
              },
              {
                title: "BFT Consensus",
                desc: "Byzantine Fault Tolerant consensus means the ledger reaches agreement even if a subset of nodes behaves maliciously. No single node controls finality.",
              },
              {
                title: "Deterministic Finality",
                desc: "Once a Decision Record achieves finality on EXOCHAIN, it is mathematically immutable. There is no fork mechanism, no rollback, and no administrative override.",
              },
              {
                title: "Constitutional Rules",
                desc: "Governance rules are enforced cryptographically — not by policy or administrators. The architecture cannot circumvent its own rules, even under legal compulsion.",
              },
              {
                title: "PII/PHI Isolation",
                desc: "No personally identifiable or protected health information ever touches the ledger. Identity attestation is handled through cryptographic proofs, not raw data.",
              },
              {
                title: "Open Source & Audited",
                desc: "EXOCHAIN is open source. The codebase is publicly auditable. External security audits are published. Trust is not claimed — it is verifiable.",
              },
            ].map((item, i) => (
              <div key={i} className="border border-white/10 bg-navy/40 p-6">
                <h3 className="text-white font-serif text-lg mb-3">{item.title}</h3>
                <p className="text-cool-gray font-sans text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Legal Standing */}
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-12">
            <p className="label-text mb-6">Legal Standing</p>
            <h2 className="text-white mb-8">Architectural alignment with Federal Rules of Evidence.</h2>
            <p className="text-lg text-cool-gray font-sans leading-relaxed">
              Evidence Bundle admissibility is not a marketing claim. It is an
              architectural design decision. Each element of the Evidence Bundle
              corresponds to a specific evidentiary requirement.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                rule: "FRE 901 — Authentication",
                requirement: "The proponent must produce evidence sufficient to support a finding that the item is what the proponent claims it is.",
                howWeAddress: "EXOCHAIN provides cryptographic proof of integrity. The Evidence Bundle includes the EXOCHAIN checkpoint reference, cryptographic hash of all content, and timestamp of finality. No manual chain-of-custody documentation required.",
              },
              {
                rule: "FRE 803(6) — Business Records",
                requirement: "Records of a regularly conducted activity: made at or near the time of the event; by someone with knowledge; kept in the course of regularly conducted activity; making the record was a regular practice.",
                howWeAddress: "Decision Forum sessions are conducted as a regular business practice. Records are generated at the time of deliberation, not reconstructed. Session logs are maintained in the ordinary course of governance.",
              },
              {
                rule: "FRE 902(13/14) — Self-Authenticating Electronic Records",
                requirement: "Machine-generated records certified by a qualified person, or records produced by an electronic process or system that produces an accurate result.",
                howWeAddress: "Evidence Bundles are self-verifying — they carry their own cryptographic proof of integrity and do not require live network access or witness testimony to authenticate.",
              },
            ].map((item, i) => (
              <div key={i} className="border-l-4 border-gold/40 pl-8 py-2">
                <h3 className="text-gold font-mono text-sm font-medium mb-3">{item.rule}</h3>
                <div className="mb-4">
                  <p className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">Rule Text (Summary)</p>
                  <p className="text-cool-gray font-sans text-sm leading-relaxed italic">{item.requirement}</p>
                </div>
                <div>
                  <p className="text-xs font-sans font-semibold tracking-widest uppercase text-teal mb-2">How decision.forum Addresses This</p>
                  <p className="text-white font-sans text-sm leading-relaxed">{item.howWeAddress}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-prose mx-auto mt-12">
            <p className="text-sm text-warm-gray font-sans italic leading-relaxed">
              Evidence Bundle admissibility determinations are made by courts on a
              case-by-case basis. The above describes the architectural alignment with
              Federal Rules of Evidence. Consult qualified legal counsel regarding
              admissibility in specific jurisdictions and proceedings.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: AI-IRB Governance */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-12">
            <p className="label-text mb-6">Governance Model</p>
            <h2 className="text-white mb-8">The AI-IRB: a three-branch governance structure.</h2>
            <p className="text-lg text-cool-gray font-sans leading-relaxed">
              The AI-SDLC Institute governs decision.forum&apos;s methodology through
              a published, peer-reviewable set of Standard Operating Procedures.
              The governance model draws explicitly on the separation of powers
              principle — legislative, executive, and judicial functions are
              kept structurally independent.
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                branch: "Legislative",
                body: "AI-IRB",
                role: "Defines the SOPs, methodology, and governance standards. Sets the rules that all Decision Forum sessions must follow.",
              },
              {
                branch: "Executive",
                body: "Holons",
                role: "Executes Decision Forum sessions according to AI-IRB standards. Conducts the deliberation, manages panel coordination, generates Decision Records.",
              },
              {
                branch: "Judicial",
                body: "CGR Kernel",
                role: "Enforces constitutional rules on EXOCHAIN. Reviews disputes, validates compliance, and maintains the integrity of the governance model.",
              },
            ].map((item, i) => (
              <div key={i} className="border border-white/10 bg-navy/40 p-6">
                <p className="text-xs font-sans font-semibold tracking-widest uppercase text-teal mb-2">{item.branch}</p>
                <h3 className="text-white font-serif text-xl mb-4">{item.body}</h3>
                <p className="text-cool-gray font-sans text-sm leading-relaxed">{item.role}</p>
              </div>
            ))}
          </div>

          <div className="max-w-prose mx-auto">
            <p className="text-cool-gray font-sans leading-relaxed mb-6">
              40+ Standard Operating Procedures are published on GitHub and
              auditable by any party — clients, regulators, opposing counsel, or
              independent researchers. No black boxes. No proprietary
              methodology that can be challenged as unverifiable.
            </p>
            <a
              href="https://ai-sdlc.institute"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-text"
            >
              View AI-SDLC Institute SOPs <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="section-container text-center">
          <h2 className="text-white mb-8 max-w-2xl mx-auto">
            See a live Decision Forum session.
          </h2>
          <p className="text-cool-gray font-sans mb-12 max-w-prose mx-auto">
            The most effective way to understand decision.forum is to observe a
            session in the context of a governance challenge you are currently
            facing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Request a Demo
            </Link>
            <Link href="/pricing" className="btn-text">
              View Pricing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}