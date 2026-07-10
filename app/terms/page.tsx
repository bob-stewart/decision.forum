// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service — decision.forum" };

export default function TermsPage() {
  return (
    <div className="bg-navy pt-20">
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Legal</p>
            <h1 className="text-white mb-8">Terms of Service</h1>
            <p className="text-cool-gray font-sans text-sm mb-8">Last updated: March 2026</p>
            <div className="space-y-8 text-cool-gray font-sans leading-relaxed">
              <p>These Terms of Service govern access to and use of decision.forum, operated by LegalDyne, Inc. By accessing the platform, you agree to these terms.</p>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Service Description</h2>
                <p>decision.forum provides decision governance tools including multi-model AI deliberation sessions, Decision Record generation, Evidence Bundle creation, and Decision Archive access. The platform does not provide legal advice.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Data Ownership</h2>
                <p>Client data remains the property of the client. LegalDyne does not claim ownership of content submitted to Decision Forum sessions. Clients retain all rights to their Decision Records and Evidence Bundles.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Limitation of Liability</h2>
                <p>decision.forum provides governance tooling and documentation. Admissibility of Evidence Bundles in legal proceedings is determined by courts on a case-by-case basis. LegalDyne is not responsible for outcomes in litigation, regulatory proceedings, or other legal matters.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Contact</h2>
                <p>Legal inquiries: legal@legaldyne.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}