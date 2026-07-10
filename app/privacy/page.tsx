// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — decision.forum",
};

export default function PrivacyPage() {
  return (
    <div className="bg-navy pt-20">
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Legal</p>
            <h1 className="text-white mb-8">Privacy Policy</h1>
            <p className="text-cool-gray font-sans text-sm mb-8">Last updated: March 2026</p>
            <div className="space-y-8 text-cool-gray font-sans leading-relaxed">
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Data Collection</h2>
                <p>decision.forum collects only the information necessary to provide the platform services: account credentials, session content submitted for Decision Forum sessions, and usage analytics. No personally identifiable information is recorded to the EXOCHAIN ledger. Identity attestation is handled through cryptographic proofs.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">AI Processing</h2>
                <p>Content submitted to Decision Forum sessions is processed by third-party AI model providers under applicable data processing agreements. Session content is not used to train third-party models. Clients with BYOK (Bring Your Own Keys) configurations maintain direct data governance over AI provider relationships.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Data Retention</h2>
                <p>Decision Records and Evidence Bundles are retained for the duration of the subscription and for the period specified in the applicable Service Agreement. Clients may export Evidence Bundles at any time. Upon termination, data is deleted according to the retention schedule in the Service Agreement.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">GDPR and CCPA</h2>
                <p>decision.forum complies with the General Data Protection Regulation (EU) and the California Consumer Privacy Act. Data subjects may request access, correction, or deletion of personal data by contacting privacy@legaldyne.com.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Third-Party Sharing</h2>
                <p>decision.forum does not sell personal data. Information is shared with third parties only as necessary to provide platform services (AI model providers, infrastructure services) and as required by law.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Contact</h2>
                <p>Privacy inquiries: privacy@legaldyne.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}