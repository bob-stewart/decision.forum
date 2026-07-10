// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import type { Metadata } from "next";

export const metadata: Metadata = { title: "Security & Compliance — decision.forum" };

export default function SecurityPage() {
  return (
    <div className="bg-navy pt-20">
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <div className="max-w-prose mx-auto">
            <p className="label-text mb-6">Security & Compliance</p>
            <h1 className="text-white mb-8">Security Architecture</h1>
            <div className="space-y-8 text-cool-gray font-sans leading-relaxed">
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Encryption</h2>
                <p>All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Cryptographic keys are managed using industry-standard key management services with hardware security module backing.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">EXOCHAIN Immutability</h2>
                <p>EXOCHAIN's architectural design provides no administrative override mechanism. Once a Decision Record achieves deterministic finality on EXOCHAIN, no party — including LegalDyne — can alter the record. This is not a policy commitment; it is an architectural constraint.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Access Controls</h2>
                <p>Role-based access controls at the organization, board, and session level. Enterprise tier includes SSO/SAML authentication. All access events are logged to the EXOCHAIN audit trail.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">SOC 2</h2>
                <p>SOC 2 Type II audit in progress. Status available to prospective Enterprise clients under NDA. Contact security@legaldyne.com.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Security Headers</h2>
                <p>The decision.forum platform enforces strict Content Security Policy, X-Frame-Options, Strict-Transport-Security, X-Content-Type-Options, and Referrer-Policy headers on all responses.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Incident Response</h2>
                <p>Enterprise clients receive a dedicated incident response SLA. Security incidents are disclosed to affected clients within 72 hours of confirmed identification.</p>
              </div>
              <div>
                <h2 className="text-white font-serif text-2xl mb-4">Contact</h2>
                <p>Security inquiries and vulnerability disclosures: security@legaldyne.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}