// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import Link from "next/link";
import { ArrowRight, Shield, Lock, FileText, CheckCircle, ChevronRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-navy">
      {/* ─────────────────────────────────────────────
          SECTION 1 — HERO
      ───────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center pt-20 pb-24 overflow-hidden">
        {/* Geometric background element */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03] border border-teal rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.04] border border-teal rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] opacity-[0.05] border border-teal rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-teal rounded-full opacity-60" />
        </div>

        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="label-text mb-8">Forensic-Grade Decision Governance</p>

            <h1 className="text-white mb-8 leading-tight">
              Your board&apos;s decisions are defensible.
              <br />
              <span className="text-cool-gray">Can you prove it?</span>
            </h1>

            <p className="text-xl text-cool-gray font-sans leading-relaxed max-w-3xl mx-auto mb-12">
              decision.forum produces forensic-grade evidence of informed,
              deliberated, stress-tested institutional decision-making — recorded
              on an immutable trust substrate that satisfies Federal Rules of
              Evidence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">
                Request a Demo
              </Link>
              <Link href="/how-it-works" className="btn-text w-full sm:w-auto justify-center">
                See a Decision Record <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust Strip */}
            <div className="border-t border-white/10 pt-8">
              <p className="text-sm text-warm-gray font-sans tracking-wider">
                Powered by{" "}
                <a href="https://exochain.foundation" target="_blank" rel="noopener noreferrer" className="text-cool-gray hover:text-white transition-colors">
                  EXOCHAIN
                </a>
                {"  "}•{"  "}
                Built on{" "}
                <a href="https://ai-sdlc.institute" target="_blank" rel="noopener noreferrer" className="text-cool-gray hover:text-white transition-colors">
                  AI-SDLC Institute
                </a>{" "}
                Standards{"  "}•{"  "}
                A{" "}
                <a href="https://legaldyne.com" target="_blank" rel="noopener noreferrer" className="text-cool-gray hover:text-white transition-colors">
                  LegalDyne
                </a>{" "}
                Product
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SECTION 2 — ACCUSATION AUDIT (Tactical Empathy)
      ───────────────────────────────────────────── */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">We understand what keeps you up at night.</p>
            <h2 className="text-white mb-16">
              The risks your board hasn&apos;t named out loud.
            </h2>

            <div className="space-y-12">
              {/* Block 1 */}
              <div className="border-l-2 border-teal/40 pl-8">
                <p className="text-xs font-sans font-semibold tracking-widest uppercase text-teal mb-3">
                  It seems like...
                </p>
                <p className="text-xl text-white font-sans leading-relaxed mb-4">
                  Every new regulation creates another way a good-faith decision
                  can be second-guessed with the benefit of hindsight.
                </p>
                <p className="text-sm text-cool-gray font-sans leading-relaxed border-t border-white/10 pt-4">
                  <span className="text-warm-gray font-medium">The record:</span> Under
                  recent Delaware case law, officers now face non-exculpable personal
                  liability for oversight failures — even when they acted in good faith.{" "}
                  <em>Marchand v. Barnhill</em>, Del. Supr. (2019).
                </p>
              </div>

              {/* Block 2 */}
              <div className="border-l-2 border-gold/40 pl-8">
                <p className="text-xs font-sans font-semibold tracking-widest uppercase text-gold mb-3">
                  It sounds like...
                </p>
                <p className="text-xl text-white font-sans leading-relaxed mb-4">
                  The documentation your board currently keeps — meeting minutes,
                  email threads, slide decks — would not survive a discovery
                  request for evidence of an &ldquo;informed basis.&rdquo;
                </p>
                <p className="text-sm text-cool-gray font-sans leading-relaxed border-t border-white/10 pt-4">
                  <span className="text-warm-gray font-medium">The record:</span> The
                  Business Judgment Rule requires demonstrating decisions were made on
                  an informed basis. Courts evaluate this <em>ex ante</em> — based on
                  what existed at the time of the decision, not reconstructed afterward.
                </p>
              </div>

              {/* Block 3 */}
              <div className="border-l-2 border-cool-gray/30 pl-8">
                <p className="text-xs font-sans font-semibold tracking-widest uppercase text-cool-gray mb-3">
                  You might be thinking...
                </p>
                <p className="text-xl text-white font-sans leading-relaxed mb-4">
                  AI tools are part of the problem, not the solution. Another
                  black box making recommendations with no accountability or
                  audit trail.
                </p>
                <p className="text-sm text-cool-gray font-sans leading-relaxed border-t border-white/10 pt-4">
                  <span className="text-warm-gray font-medium">The record:</span> 66%
                  of boards are already using AI. Only 3% have integrated it with
                  proper governance. The risk is not AI in the boardroom — it is AI
                  without a forensic audit trail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SECTION 3 — THE WEAPON (Product Introduction)
      ───────────────────────────────────────────── */}
      <section className="bg-navy py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <p className="label-text mb-6">The Decision Record</p>
            <h2 className="text-white mb-8">Your evidence of prescience.</h2>
            <p className="text-lg text-cool-gray font-sans leading-relaxed mb-6">
              decision.forum convenes an independent panel of leading AI models
              to deliberate your highest-stakes questions. They analyze
              independently. They challenge each other. A built-in Adversarial
              Review stress-tests the consensus.
            </p>
            <p className="text-lg text-cool-gray font-sans leading-relaxed mb-6">
              When the panel converges, you receive a Decision Record — a
              forensic-grade, cryptographically proven, legally wrapped audit
              artifact that documents exactly what was considered, what was
              challenged, and what survived scrutiny.
            </p>
            <p className="text-xl text-white font-serif font-semibold">
              Not a summary. Not an opinion. Evidence.
            </p>
          </div>

          {/* Process Visualization */}
          <div className="max-w-2xl mx-auto">
            <div className="space-y-0">
              {[
                {
                  step: "01",
                  title: "Question Posed",
                  desc: "The board frames the decision under review. Scope, context, and decision criteria are established.",
                  outcome: "Defines the evidential perimeter",
                },
                {
                  step: "02",
                  title: "Independent Panel Analysis",
                  desc: "Multiple AI models from independent providers analyze the question without coordination — no echo chamber by design.",
                  outcome: "Eliminates single-source bias",
                },
                {
                  step: "03",
                  title: "Deliberation Rounds",
                  desc: "Models review each other's analysis. Convergence is measured. Disagreement is preserved, not suppressed.",
                  outcome: "Quantifies degree of alignment",
                },
                {
                  step: "04",
                  title: "Adversarial Review",
                  desc: "A dedicated review pass actively challenges the emerging consensus — surfacing flaws, risks, and unconsidered alternatives.",
                  outcome: "Stress-tests before it becomes a record",
                },
                {
                  step: "05",
                  title: "Minority Report",
                  desc: "Dissenting perspectives that did not converge with the majority analysis are documented and preserved.",
                  outcome: "Proves alternatives were considered",
                },
                {
                  step: "06",
                  title: "Decision Record Generated",
                  desc: "Cryptographically signed, identity-verified, legally wrapped, recorded on an immutable trust substrate.",
                  outcome: "Satisfies FRE 901, 803(6), 902(13/14)",
                  highlight: true,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`relative flex gap-6 pb-0 ${
                    i < 5 ? "border-l border-teal/20 ml-5" : "ml-5"
                  }`}
                >
                  {/* Step marker */}
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-teal bg-navy flex-shrink-0" />

                  <div
                    className={`ml-8 mb-8 p-6 w-full ${
                      item.highlight
                        ? "border border-teal/30 bg-slate/50"
                        : "border border-white/5 bg-slate/20"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <span className="text-xs font-mono text-teal/60 font-medium">
                        {item.step}
                      </span>
                      <span className="text-xs font-sans text-convergence-green bg-convergence-green/10 px-2 py-0.5 flex-shrink-0">
                        {item.outcome}
                      </span>
                    </div>
                    <h3 className="text-white font-serif text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-cool-gray font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SECTION 4 — EVIDENCE STACK
      ───────────────────────────────────────────── */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <p className="label-text mb-6">Trust Architecture</p>
            <h2 className="text-white mb-6">Five layers of proof. No shortcuts.</h2>
            <p className="text-lg text-cool-gray font-sans leading-relaxed">
              decision.forum is not a wrapper around a chatbot. Every Decision
              Record is built on a constitutional infrastructure that was
              designed for legal scrutiny.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                layer: "Layer 1",
                name: "EXOCHAIN Trust Substrate",
                tag: "No admin override",
                desc: "Every deliberation recorded to a DAG-based event-sourced ledger with BFT consensus and deterministic finality. Once a Decision Record is finalized, it cannot be altered — not by administrators, not by us, not by anyone. The architecture has no override mechanism by design.",
                color: "border-teal",
                tagColor: "text-teal bg-teal/10",
              },
              {
                layer: "Layer 2",
                name: "AI-IRB Governance",
                tag: "40+ published SOPs",
                desc: "The methodology governing every Decision Forum session is defined by 40+ published, peer-reviewable Standard Operating Procedures developed by the AI-SDLC Institute. The process itself is auditable.",
                color: "border-gold",
                tagColor: "text-gold bg-gold/10",
              },
              {
                layer: "Layer 3",
                name: "bailment.ai Legal Contracts",
                tag: "Legal instruments, not logs",
                desc: "Every transaction is wrapped in a legal bailment contract, signed by all parties. Decision Records are not database entries — they are legal instruments with contractual standing.",
                color: "border-cool-gray",
                tagColor: "text-cool-gray bg-cool-gray/10",
              },
              {
                layer: "Layer 4",
                name: "0dentity Verification",
                tag: "Cryptographic identity attestation",
                desc: "Participants are verified through cryptographic identity attestation. The Decision Record proves who was present, who posed the question, and who received the analysis — with mathematical certainty.",
                color: "border-cool-gray",
                tagColor: "text-cool-gray bg-cool-gray/10",
              },
              {
                layer: "Layer 5",
                name: "Evidence Bundles",
                tag: "Self-verifying",
                desc: "Exportable, self-verifying audit artifacts that maintain forensic integrity without network access. Hand them to your outside counsel, your regulator, or your D&O insurer. They verify themselves.",
                color: "border-convergence-green",
                tagColor: "text-convergence-green bg-convergence-green/10",
              },
            ].map((layer, i) => (
              <div
                key={i}
                className={`border-l-4 ${layer.color} bg-navy/60 p-6 lg:p-8`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                  <div>
                    <span className="text-xs font-mono text-warm-gray tracking-widest uppercase">
                      {layer.layer}
                    </span>
                    <h3 className="text-white font-serif text-xl mt-1">{layer.name}</h3>
                  </div>
                  <span className={`text-xs font-sans font-medium px-3 py-1 self-start flex-shrink-0 ${layer.tagColor}`}>
                    {layer.tag}
                  </span>
                </div>
                <p className="text-cool-gray font-sans leading-relaxed text-sm lg:text-base">
                  {layer.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-prose mx-auto mt-12">
            <div className="border border-teal/20 p-6 bg-teal/5">
              <p className="text-white font-sans leading-relaxed">
                The result satisfies{" "}
                <span className="text-teal font-medium">Federal Rules of Evidence 901</span>{" "}
                (authentication),{" "}
                <span className="text-teal font-medium">803(6)</span> (business records),
                and{" "}
                <span className="text-teal font-medium">902(13/14)</span>{" "}
                (self-authenticating electronic records). This is not a feature list.
                It is a legal posture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SECTION 5 — BEFORE / AFTER
      ───────────────────────────────────────────── */}
      <section className="bg-navy py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <h2 className="text-white mb-4">
              The difference between &ldquo;we discussed it&rdquo; and
              &ldquo;here is the proof.&rdquo;
            </h2>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/5">
            {/* Without */}
            <div className="bg-navy p-8 lg:p-10">
              <h3 className="text-warm-gray font-sans text-sm font-semibold tracking-widest uppercase mb-8">
                Without decision.forum
              </h3>
              <div className="space-y-6">
                {[
                  "Meeting minutes drafted from memory, days after the fact",
                  "One perspective — internal team, single AI, or institutional instinct",
                  "No documentation of alternatives considered or rejected",
                  "\"We believed it was the right call\"",
                  "Mutable database logs that can be questioned or challenged",
                  "\"Our process was thorough\" — unverifiable",
                  "Discovery response: \"We will pull together what we can find\"",
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-warm-gray/40 flex-shrink-0 mt-2" />
                    <p className="text-warm-gray font-sans text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* With */}
            <div className="bg-slate p-8 lg:p-10">
              <h3 className="text-teal font-sans text-sm font-semibold tracking-widest uppercase mb-8">
                With decision.forum
              </h3>
              <div className="space-y-6">
                {[
                  "Decision Record generated in real time, during the deliberation",
                  "Independent multi-model panel with Adversarial Review — no echo chamber",
                  "Minority Reports preserving every dissenting perspective, permanently",
                  "Panel Confidence Index: 94% convergence across 5 independent models",
                  "Immutable, cryptographically finalized records that cannot be altered",
                  "40+ published SOPs governing every session — auditable by any party",
                  "Discovery response: \"Here is the Evidence Bundle.\"",
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                    <p
                      className={`font-sans text-sm leading-relaxed ${
                        i === 6 ? "text-white font-semibold text-base" : "text-cool-gray"
                      }`}
                    >
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SECTION 6 — PERSONA ENTRY POINTS
      ───────────────────────────────────────────── */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <h2 className="text-white mb-4">
              Built for leaders who carry the weight of consequential decisions.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                href: "/for/board-directors",
                heading: "You signed up to govern, not to gamble.",
                body: "Your fiduciary duty now explicitly extends to AI oversight and decision documentation. decision.forum gives you the evidence trail that proves you exercised informed oversight — before anyone asks.",
                cta: "Explore for Directors",
              },
              {
                href: "/for/general-counsel",
                heading: "When they come for the decision record, you will have one.",
                body: "You know what discovery looks like. You know what insufficient documentation costs. decision.forum produces the evidence your outside counsel will wish every client had.",
                cta: "Explore for GC",
              },
              {
                href: "/for/portfolio-governance",
                heading: "50 boards. One governance standard.",
                body: "One undocumented board decision at one portfolio company can taint the entire fund. decision.forum standardizes decision governance across your portfolio without scaling headcount.",
                cta: "Explore for Portfolio Governance",
              },
              {
                href: "/for/executive-teams",
                heading: "Be the one who saw it coming.",
                body: "When a strategic decision is questioned — and it will be — the leaders who adopted forensic decision governance are not defending themselves. They are presenting evidence.",
                cta: "Explore for Executive Teams",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="border border-white/10 bg-navy/40 p-8 hover:border-teal/30 transition-colors group"
              >
                <h3 className="text-white font-serif text-xl mb-4">{card.heading}</h3>
                <p className="text-cool-gray font-sans text-sm leading-relaxed mb-8">
                  {card.body}
                </p>
                <Link href={card.href} className="btn-text text-sm">
                  {card.cta} <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SECTION 7 — IRB ANALOGY
      ───────────────────────────────────────────── */}
      <section className="bg-navy py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Conceptual Framework</p>
            <h2 className="text-white mb-8">
              The Institutional Review Board — for business.
            </h2>

            <div className="space-y-6 text-lg text-cool-gray font-sans leading-relaxed">
              <p>
                In healthcare and research, no consequential decision about
                human subjects proceeds without an Institutional Review Board.
                Independent reviewers deliberate. Dissenting opinions are
                preserved. The methodology is published. The record is
                immutable.
              </p>

              <p>
                There is no equivalent in corporate governance.
              </p>

              {/* Pull Quote */}
              <blockquote className="border-l-4 border-teal pl-8 py-2 my-10">
                <p className="text-2xl font-serif text-white">
                  Until now.
                </p>
              </blockquote>

              <p>
                decision.forum applies the IRB model to institutional
                decision-making:
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {[
                "Multiple independent reviewers — AI models from different providers, with no shared training",
                "Structured deliberation rounds with measured convergence, not simple majority vote",
                "Mandatory Adversarial Review — the built-in challenge to every emerging consensus",
                "Preserved Minority Reports — documented dissent, not suppressed dissent",
                "Published methodology — 40+ AI-SDLC Institute SOPs, auditable by any party",
                "Immutable record — EXOCHAIN Evidence Bundles with deterministic finality",
              ].map((item, i) => (
                <div key={i} className="flex gap-4 py-3 border-b border-white/5">
                  <span className="text-xs font-mono text-teal flex-shrink-0 pt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-cool-gray font-sans text-sm leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <p className="text-lg text-cool-gray font-sans leading-relaxed">
                Every element that makes an IRB defensible — independence,
                rigor, transparency, documentation — is architecturally
                enforced in every Decision Forum session.
              </p>
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm font-sans font-medium text-gold tracking-wider">
                The IRB for business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SECTION 8 — PRICING PREVIEW
      ───────────────────────────────────────────── */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-16">
            <p className="label-text mb-6">Investment</p>
            <h2 className="text-white mb-4">
              Less than your outside counsel charges for a single memo.
            </h2>
            <p className="text-cool-gray font-sans leading-relaxed">
              A single D&O defense costs $150,000 to $1,000,000 or more.
              decision.forum costs less per year than 16 hours of outside
              counsel at standard rates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            {/* Counsel */}
            <div className="border border-white/10 bg-navy/40 p-8">
              <p className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-4">
                Counsel
              </p>
              <div className="mb-6">
                <span className="text-4xl font-serif text-white">$6,000</span>
                <span className="text-cool-gray font-sans text-sm">/year</span>
                <p className="text-warm-gray font-sans text-xs mt-1">$500/month</p>
              </div>
              <p className="text-cool-gray font-sans text-sm mb-6">
                For individual executives and advisory professionals.
              </p>
              <ul className="space-y-2 mb-8">
                {["3 seats", "50 Decision Forum sessions/month", "Full Decision Records with Adversarial Review", "Decision Archive", "Email support"].map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-cool-gray font-sans">
                    <CheckCircle className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-secondary w-full text-center text-sm">
                Request Demo
              </Link>
            </div>

            {/* Board — Recommended */}
            <div className="border border-teal bg-slate relative p-8">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-teal text-white text-xs font-sans font-semibold px-4 py-1 tracking-wider uppercase">
                  Recommended
                </span>
              </div>
              <p className="text-xs font-sans font-semibold tracking-widest uppercase text-teal mb-4">
                Board
              </p>
              <div className="mb-6">
                <span className="text-4xl font-serif text-white">$24,000</span>
                <span className="text-cool-gray font-sans text-sm">/year</span>
                <p className="text-warm-gray font-sans text-xs mt-1">$2,000/month</p>
              </div>
              <p className="text-cool-gray font-sans text-sm mb-6">
                For operating boards and C-suite governance teams.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  "15 seats with role-based access",
                  "250 Decision Forum sessions/month",
                  "Premium AI model panel (all frontier models)",
                  "Board Brief Generator",
                  "Minority Reports + Panel Confidence Index analytics",
                  "Evidence Bundle export",
                  "API access for GRC integration",
                  "Priority support",
                ].map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-cool-gray font-sans">
                    <CheckCircle className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary w-full text-center text-sm">
                Request Demo
              </Link>
            </div>

            {/* Enterprise */}
            <div className="border border-white/10 bg-navy/40 p-8">
              <p className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-4">
                Enterprise
              </p>
              <div className="mb-6">
                <span className="text-4xl font-serif text-white">Custom</span>
                <p className="text-warm-gray font-sans text-xs mt-1">$36,000–$96,000+/year</p>
              </div>
              <p className="text-cool-gray font-sans text-sm mb-6">
                For public companies, regulated industries, and multi-entity
                governance.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  "Unlimited seats and sessions",
                  "SSO / SAML authentication",
                  "Dedicated EXOCHAIN environment",
                  "SLA with uptime guarantees",
                  "GRC system integrations",
                  "White-glove onboarding",
                  "Dedicated account contact",
                ].map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-cool-gray font-sans">
                    <CheckCircle className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-secondary w-full text-center text-sm">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="max-w-prose mx-auto text-center">
            <p className="text-sm text-warm-gray font-sans italic">
              Category of one. No free tier. This is not a chatbot.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SECTION 9 — TRUST SIGNALS
      ───────────────────────────────────────────── */}
      <section className="bg-navy py-24 lg:py-32 border-y border-white/10">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center md:text-left">
                <div className="w-8 h-0.5 bg-teal mb-4 mx-auto md:mx-0" />
                <h4 className="text-white font-serif text-lg mb-2">
                  Open Source Trust Substrate
                </h4>
                <p className="text-sm text-cool-gray font-sans leading-relaxed">
                  EXOCHAIN is externally audited and architecturally incapable
                  of administrative override.
                </p>
                <a
                  href="https://exochain.foundation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-text text-sm mt-3"
                >
                  exochain.foundation <ArrowRight className="w-3 h-3" />
                </a>
              </div>

              <div className="text-center md:text-left">
                <div className="w-8 h-0.5 bg-gold mb-4 mx-auto md:mx-0" />
                <h4 className="text-white font-serif text-lg mb-2">
                  Published Governance Methodology
                </h4>
                <p className="text-sm text-cool-gray font-sans leading-relaxed">
                  40+ SOPs published by the AI-SDLC Institute. The
                  methodology is auditable by any party.
                </p>
                <a
                  href="https://ai-sdlc.institute"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-text text-sm mt-3"
                >
                  ai-sdlc.institute <ArrowRight className="w-3 h-3" />
                </a>
              </div>

              <div className="text-center md:text-left">
                <div className="w-8 h-0.5 bg-cool-gray mb-4 mx-auto md:mx-0" />
                <h4 className="text-white font-serif text-lg mb-2">
                  Legal Instruments, Not Logs
                </h4>
                <p className="text-sm text-cool-gray font-sans leading-relaxed">
                  Every transaction wrapped in a bailment.ai legal contract.
                  Signed by all parties. Contractual standing from the start.
                </p>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-white/10">
              <div className="flex flex-wrap justify-center gap-8 text-xs font-mono text-warm-gray tracking-widest">
                <span>FRE 901</span>
                <span className="text-white/20">|</span>
                <span>FRE 803(6)</span>
                <span className="text-white/20">|</span>
                <span>FRE 902(13/14)</span>
                <span className="text-white/20">|</span>
                <span>Caremark Standard</span>
                <span className="text-white/20">|</span>
                <span>Business Judgment Rule</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SECTION 10 — FINAL CTA
      ───────────────────────────────────────────── */}
      <section className="bg-navy py-32 lg:py-40">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-white mb-6 leading-tight">
              The directors who build the evidence trail today
              <br />
              are not preparing for a crisis.
            </h2>
            <p className="text-2xl font-serif text-cool-gray mb-16">
              They are proving they never needed one.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">
                Request a Demo
              </Link>
              <Link href="/how-it-works" className="btn-text">
                Download the White Paper <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}