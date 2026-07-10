// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Request a Demo — decision.forum",
  description:
    "Request a decision.forum demonstration. See a live Decision Forum session in the context of a governance challenge you are currently facing.",
};

export default function ContactPage() {
  return (
    <div className="bg-navy pt-20">
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Context */}
            <div>
              <p className="label-text mb-6">Request a Demo</p>
              <h1 className="text-white mb-8">
                Start with a conversation.
              </h1>
              <div className="space-y-6 text-cool-gray font-sans leading-relaxed">
                <p>
                  The most effective way to evaluate decision.forum is to
                  observe a live Decision Forum session using a governance
                  challenge you are actually facing.
                </p>
                <p>
                  The demonstration takes approximately 45 minutes. You will
                  see the full process: question intake, independent panel
                  analysis, deliberation rounds, Adversarial Review, Minority
                  Report, and Evidence Bundle generation.
                </p>
                <p>
                  No sales pitch. No product tour. A live session on a real
                  governance question — yours, if you choose to bring one.
                </p>
              </div>

              <div className="mt-12 space-y-6">
                <div className="border-t border-white/10 pt-6">
                  <p className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-4">
                    What to expect
                  </p>
                  <div className="space-y-3">
                    {[
                      "Response within one business day",
                      "45-minute live demonstration session",
                      "Option to bring a real governance question",
                      "Full Evidence Bundle delivered after the session",
                    ].map((item) => (
                      <div key={item} className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0 mt-2" />
                        <p className="text-sm text-cool-gray font-sans">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-xs font-sans font-semibold tracking-widest uppercase text-warm-gray mb-2">
                    Powered by
                  </p>
                  <p className="text-sm text-cool-gray font-sans">
                    EXOCHAIN &bull; AI-SDLC Institute Standards &bull; A LegalDyne Product
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}