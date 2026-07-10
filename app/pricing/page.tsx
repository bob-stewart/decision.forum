// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — decision.forum",
  description:
    "Counsel at $6,000/year, Board at $24,000/year, Enterprise custom. Less than your outside counsel charges for a single memo.",
};

export default function PricingPage() {
  return (
    <div className="bg-navy pt-20">
      {/* Hero */}
      <section className="py-24 lg:py-32 border-b border-white/10">
        <div className="section-container">
          <div className="max-w-prose mx-auto text-center">
            <p className="label-text mb-6">Investment</p>
            <h1 className="text-white mb-8">
              Less than one hour of outside counsel per week.
            </h1>
            <p className="text-xl text-cool-gray font-sans leading-relaxed">
              A single D&O defense costs $150,000 to $1,000,000 or more.
              decision.forum Board tier costs $24,000 per year — less than 16
              hours of outside counsel at standard billing rates.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
            {/* Counsel */}
            <div className="border border-white/10 bg-slate/30 p-8 lg:p-10 flex flex-col">
              <div className="flex-1">
                <p className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-6">
                  Counsel
                </p>
                <div className="mb-8">
                  <span className="text-5xl font-serif text-white">$6,000</span>
                  <span className="text-cool-gray font-sans text-base ml-2">/year</span>
                  <p className="text-warm-gray font-sans text-sm mt-2">$500 per month</p>
                </div>
                <p className="text-cool-gray font-sans leading-relaxed mb-8">
                  For individual executives, independent directors, and
                  advisory professionals who need forensic-grade decision
                  governance for their own practice.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    "3 seats",
                    "50 Decision Forum sessions per month",
                    "Full Decision Records with Adversarial Review",
                    "Minority Reports",
                    "Panel Confidence Index",
                    "Decision Archive (searchable history)",
                    "Standard AI model panel",
                    "Evidence Bundle export",
                    "Email support",
                  ].map((f) => (
                    <div key={f} className="flex gap-3">
                      <CheckCircle className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-cool-gray font-sans">{f}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Link href="/contact" className="btn-secondary text-center text-sm">
                Request Demo
              </Link>
            </div>

            {/* Board — Recommended */}
            <div className="border border-teal bg-slate relative p-8 lg:p-10 flex flex-col">
              <div className="absolute -top-px left-0 right-0 h-0.5 bg-teal" />
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-teal text-white text-xs font-sans font-semibold px-4 py-1.5 tracking-wider uppercase whitespace-nowrap">
                  Recommended
                </span>
              </div>
              <div className="flex-1">
                <p className="text-xs font-sans font-semibold tracking-widest uppercase text-teal mb-6">
                  Board
                </p>
                <div className="mb-8">
                  <span className="text-5xl font-serif text-white">$24,000</span>
                  <span className="text-cool-gray font-sans text-base ml-2">/year</span>
                  <p className="text-warm-gray font-sans text-sm mt-2">$2,000 per month</p>
                </div>
                <p className="text-cool-gray font-sans leading-relaxed mb-8">
                  For operating boards and C-suite governance teams that need
                  institutional-grade decision governance across their full
                  deliberation calendar.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    "15 seats with role-based access (Chair, Director, Counsel, Observer)",
                    "250 Decision Forum sessions per month",
                    "Premium AI model panel (all frontier models)",
                    "Board Brief Generator",
                    "Minority Reports + Panel Confidence Index analytics",
                    "Evidence Bundle export",
                    "BYOK option (bring your own API keys)",
                    "API access for GRC integration",
                    "Priority support",
                  ].map((f) => (
                    <div key={f} className="flex gap-3">
                      <CheckCircle className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-cool-gray font-sans">{f}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Link href="/contact" className="btn-primary text-center text-sm">
                Request Demo
              </Link>
            </div>

            {/* Enterprise */}
            <div className="border border-white/10 bg-slate/30 p-8 lg:p-10 flex flex-col">
              <div className="flex-1">
                <p className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-6">
                  Enterprise
                </p>
                <div className="mb-8">
                  <span className="text-5xl font-serif text-white">Custom</span>
                  <p className="text-warm-gray font-sans text-sm mt-2">
                    $36,000–$96,000+ per year
                  </p>
                </div>
                <p className="text-cool-gray font-sans leading-relaxed mb-8">
                  For public companies, regulated industries, private equity
                  portfolios, and multi-entity governance structures.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    "Unlimited seats and sessions",
                    "SSO / SAML authentication",
                    "Custom model configuration",
                    "Dedicated EXOCHAIN environment",
                    "SLA with uptime guarantees",
                    "Audit export to GRC systems (Diligent, OnBoard, etc.)",
                    "White-glove onboarding and training",
                    "Dedicated support with named account contact",
                  ].map((f) => (
                    <div key={f} className="flex gap-3">
                      <CheckCircle className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-cool-gray font-sans">{f}</p>
                    </div>
                  ))}
                </div>
              </div>
              <Link href="/contact" className="btn-secondary text-center text-sm">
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

      {/* Common Features */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-12">
            <h2 className="text-white mb-4">Included in every tier.</h2>
            <p className="text-cool-gray font-sans leading-relaxed">
              These are not optional add-ons. Every Decision Forum session,
              at every tier, is built on the same constitutional infrastructure.
            </p>
          </div>
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Cryptographically signed Decision Records",
              "EXOCHAIN immutable ledger recording",
              "bailment.ai legal contract wrapping",
              "0dentity cryptographic verification",
              "FRE 901/803(6)/902(13/14) architectural alignment",
              "AI-IRB governed session methodology",
              "Self-verifying Evidence Bundle export",
              "Adversarial Review on every session",
              "Minority Reports preserved permanently",
              "Panel Confidence Index measurement",
            ].map((f) => (
              <div key={f} className="flex gap-3 py-3 border-b border-white/5">
                <CheckCircle className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                <p className="text-cool-gray font-sans text-sm">{f}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Comparison */}
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <div className="max-w-prose mb-12">
              <p className="label-text mb-6">Cost Context</p>
              <h2 className="text-white mb-4">Put the investment in perspective.</h2>
            </div>

            <div className="space-y-0 border border-white/10">
              {[
                { label: "Average D&O defense cost (private company)", value: "$150,000 – $1,000,000+", highlight: false },
                { label: "Average securities class action settlement", value: "$10,000,000+", highlight: false },
                { label: "Outside counsel rate (standard)", value: "$500 – $1,500/hour", highlight: false },
                { label: "Annual cost: 16 hours of outside counsel", value: "$8,000 – $24,000", highlight: false },
                { label: "decision.forum Board tier", value: "$24,000/year", highlight: true },
                { label: "Cost per Decision Forum session (Board tier, full usage)", value: "$8.00", highlight: false },
              ].map((row, i) => (
                <div
                  key={i}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-b border-white/5 ${
                    row.highlight ? "bg-teal/10" : ""
                  }`}
                >
                  <p className={`font-sans text-sm ${row.highlight ? "text-white font-medium" : "text-cool-gray"}`}>
                    {row.label}
                  </p>
                  <p className={`font-mono text-sm flex-shrink-0 ${row.highlight ? "text-teal font-semibold" : "text-warm-gray"}`}>
                    {row.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 border border-white/10 p-6">
              <p className="text-cool-gray font-sans leading-relaxed text-sm italic">
                &ldquo;A single D&O defense costs $150,000 to $1,000,000 or more. A
                shareholder derivative suit costs millions. decision.forum costs
                less than preventing one.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto mb-12">
            <h2 className="text-white mb-4">Questions boards ask before subscribing.</h2>
          </div>
          <div className="max-w-prose mx-auto space-y-8">
            {[
              {
                q: "This is expensive. Justify it.",
                a: "A single D&O defense engagement typically costs $150,000 to $1,000,000 or more before reaching the merits. The Board tier costs $24,000 per year. The investment is not in the tool — it is in the evidence trail that determines whether a decision is defended successfully or settled under duress.",
              },
              {
                q: "We already have a board portal. Why do we need this?",
                a: "Board portals manage logistics — agendas, documents, votes. decision.forum governs the quality of the decision itself. It does not replace Diligent or OnBoard. It provides the decision intelligence layer they do not have: multi-model deliberation, adversarial stress-testing, and a forensic-grade audit trail.",
              },
              {
                q: "Could the AI-generated records be used against us in discovery?",
                a: "Decision Records are designed for discoverability. That is the point. When a decision is challenged, you want the record to exist — because the alternative is no record at all, which is far more damaging under Caremark and its progeny. An Evidence Bundle showing informed deliberation is your defense, not your vulnerability.",
              },
              {
                q: "How do we know the AI analysis is reliable?",
                a: "Single-AI tools give you one perspective. decision.forum convenes an independent panel of leading AI models that deliberate, challenge each other, and must converge before reaching consensus. A built-in Adversarial Review actively tries to break the consensus. The result is not one AI's opinion — it is the surviving consensus after independent, multi-source stress-testing.",
              },
              {
                q: "Can we trust that your system is secure?",
                a: "EXOCHAIN is open-source, externally audited, and architecturally incapable of administrative override. PII/PHI never touches the ledger. Constitutional rules are enforced cryptographically — not by policy, but by mathematics. No override mechanism exists.",
              },
            ].map((faq, i) => (
              <div key={i} className="border-b border-white/10 pb-8">
                <h3 className="text-white font-serif text-xl mb-4">{faq.q}</h3>
                <p className="text-cool-gray font-sans leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="section-container text-center">
          <h2 className="text-white mb-8 max-w-2xl mx-auto">
            Start with a conversation about your governance challenge.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Request a Demo
            </Link>
            <Link href="/contact" className="btn-text">
              Start a 30-Day Pilot <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}