"use client";

import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function TermsContent() {
  return (
    <article
      className={`
        ${orbitron.className}
        mx-auto
        max-w-4xl
        space-y-10
        text-[15px]
        leading-8
        text-slate-600
        transition-colors
        dark:text-slate-300
      `}
    >
      {/* Acceptance */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
1. Acceptance of Terms
        </h3>

        <p className="mt-4">
          By accessing or using ESDS Swap, you acknowledge that you have
          carefully read, understood, and agreed to be legally bound by these
          Terms of Service. If you do not agree with any provision contained in
          these Terms, you must immediately discontinue use of the protocol.
        </p>

        <p className="mt-4">
          These Terms apply to all users who access the ESDS Swap website,
          smart contracts, APIs, or any related services.
        </p>
      </section>

      {/* Eligibility */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
2. Eligibility
        </h3>

        <p className="mt-4">
          You represent and warrant that you are legally permitted to access
          decentralized financial services within your jurisdiction and possess
          the legal capacity required to enter into these Terms.
        </p>

        <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-blue-600 dark:marker:text-blue-400">
          <li>You are at least the minimum legal age required by your jurisdiction.</li>
          <li>You are not subject to applicable sanctions or legal restrictions.</li>
          <li>You are responsible for complying with all local regulations.</li>
        </ul>
      </section>

      {/* Non-Custodial */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
3. Non-Custodial Protocol
        </h3>

        <p className="mt-4">
          ESDS Swap is a decentralized and non-custodial protocol. We never
          take possession of your digital assets, private keys, passwords,
          recovery phrases, or wallet credentials.
        </p>

        <p className="mt-4">
          All blockchain transactions are initiated directly by you through
          your connected wallet.
        </p>
      </section>

      {/* Responsibilities */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
4. User Responsibilities
        </h3>

        <p className="mt-4">
          You are solely responsible for all actions performed while using
          ESDS Swap, including reviewing transaction details before signing.
        </p>

        <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-blue-600 dark:marker:text-blue-400">
          <li>Verify wallet addresses carefully.</li>
          <li>Review token amounts before confirming.</li>
          <li>Maintain the security of your wallet.</li>
          <li>Pay all applicable blockchain network fees.</li>
          <li>Understand the risks associated with digital assets.</li>
        </ul>
      </section>

      {/* Prohibited */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
5. Prohibited Activities
        </h3>

        <p className="mt-4">
          You agree not to use ESDS Swap in connection with activities that
          violate applicable laws or regulations.
        </p>

        <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-blue-600 dark:marker:text-blue-400">
          <li>Money laundering.</li>
          <li>Fraud or deceptive activities.</li>
          <li>Financing illegal organizations.</li>
          <li>Sanctions evasion.</li>
          <li>Unauthorized exploitation of smart contracts.</li>
          <li>Any activity prohibited by applicable law.</li>
        </ul>
      </section>

      {/* Intellectual Property */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
6. Intellectual Property
        </h3>

        <p className="mt-4">
          The ESDS Swap website, branding, interface, documentation, and
          associated materials are protected by applicable intellectual
          property laws unless otherwise stated.
        </p>

        <p className="mt-4">
          Open-source smart contracts remain subject to their respective
          software licenses.
        </p>
      </section>

      {/* Disclaimer */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
7. Disclaimer of Warranties
        </h3>

        <p className="mt-4">
          ESDS Swap is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without
          warranties of any kind, whether express or implied.
        </p>

        <p className="mt-4">
          We do not guarantee uninterrupted availability, compatibility,
          security, profitability, or error-free operation of the protocol.
        </p>
      </section>

      {/* Liability */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
8. Limitation of Liability
        </h3>

        <p className="mt-4">
          To the fullest extent permitted by applicable law, ESDS Swap, its
          developers, contributors, partners, and service providers shall not
          be liable for any direct, indirect, incidental, consequential, or
          special damages arising from the use of the protocol.
        </p>

        <p className="mt-4">
          This includes, but is not limited to, losses resulting from market
          volatility, smart contract vulnerabilities, blockchain failures,
          wallet compromise, or user error.
        </p>
      </section>

      {/* Updates */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
9. Changes to These Terms
        </h3>

        <p className="mt-4">
          ESDS Swap reserves the right to modify these Terms of Service at any
          time. Updated versions become effective immediately upon publication
          unless otherwise stated.
        </p>

        <p className="mt-4">
          Continued use of ESDS Swap following any modification constitutes
          acceptance of the revised Terms.
        </p>
      </section>

      {/* Governing Law */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
10. Governing Law
        </h3>

        <p className="mt-4">
          These Terms shall be interpreted in accordance with the applicable
          laws governing decentralized software and any mandatory legal
          requirements that may apply within your jurisdiction.
        </p>
      </section>

      {/* Final Agreement */}
      <section className="rounded-2xl border border-blue-600/20 bg-blue-50/80 p-6 transition-colors dark:border-blue-400/20 dark:bg-blue-500/10">
        <h3 className="text-xl font-semibold text-blue-600 transition-colors dark:text-blue-400">
11. Final Acknowledgement
        </h3>

        <p className="mt-4 text-slate-700 transition-colors dark:text-slate-300">
          By selecting <strong className="font-semibold text-slate-900 dark:text-white">&quot;Accept &amp; Continue&quot;</strong>, you confirm that
          you have carefully reviewed the Privacy Policy, Risk Disclosure, and
          these Terms of Service.
        </p>

        <p className="mt-4 text-slate-700 transition-colors dark:text-slate-300">
          You acknowledge that ESDS Swap is a decentralized, non-custodial
          protocol, that blockchain transactions are irreversible, and that
          you assume full responsibility for all actions performed through your
          connected wallet.
        </p>
      </section>
    </article>
  );
}