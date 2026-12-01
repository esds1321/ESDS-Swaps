"use client";

import { Orbitron } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
});

export default function PrivacyContent() {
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
      {/* Introduction */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
1. Introduction
        </h3>

        <p className="mt-4">
          ESDS Swap is a decentralized finance (DeFi) protocol that enables
          users to swap supported digital assets directly from their own
          non-custodial wallets. Because ESDS Swap operates entirely through
          blockchain smart contracts, users retain full ownership and control
          over their assets at all times.
        </p>

        <p className="mt-4">
          This Privacy Policy explains what information may be processed while
          using ESDS Swap, how such information is handled, and the limitations
          that naturally exist when interacting with public blockchain
          networks.
        </p>
      </section>

      {/* Information */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
2. Information We Collect
        </h3>

        <p className="mt-4">
          ESDS Swap is designed to minimize the collection of personal
          information. We do not require user accounts or identity verification
          to access the protocol.
        </p>

        <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-blue-600 dark:marker:text-blue-400">
          <li>Connected wallet address.</li>
          <li>Blockchain transaction hashes.</li>
          <li>Network and chain identifiers.</li>
          <li>Anonymous technical information required for security and performance.</li>
        </ul>

        <p className="mt-4">
          Wallet addresses are public blockchain identifiers and should not be
          considered private information.
        </p>
      </section>

      {/* Wallet */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
3. Wallet & Self-Custody
        </h3>

        <p className="mt-4">
          ESDS Swap never stores or has access to your private keys, recovery
          phrase, passwords, or wallet credentials.
        </p>

        <p className="mt-4">
          You remain solely responsible for protecting your wallet and securing
          access to your digital assets. Any loss of wallet credentials may
          result in permanent loss of funds.
        </p>
      </section>

      {/* Blockchain */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
4. Public Blockchain Data
        </h3>

        <p className="mt-4">
          Transactions executed through ESDS Swap are recorded on public
          blockchain networks. Such information may remain permanently visible
          through blockchain explorers and cannot generally be modified or
          removed.
        </p>

        <p className="mt-4">
          This includes wallet addresses, transferred assets, timestamps,
          transaction hashes, and other publicly available blockchain metadata.
        </p>
      </section>

      {/* Cookies */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
5. Cookies & Local Storage
        </h3>

        <p className="mt-4">
          ESDS Swap may use browser local storage or cookies solely to improve
          your user experience. Examples include saving interface preferences,
          selected networks, language settings, and your acknowledgement of
          legal documents.
        </p>

        <p className="mt-4">
          These technologies are not intended to identify individual users for
          advertising purposes.
        </p>
      </section>

      {/* Security */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
6. Security
        </h3>

        <p className="mt-4">
          We implement reasonable technical and organizational measures to help
          protect the integrity of the application. However, no software,
          website, or blockchain network can guarantee absolute security.
        </p>

        <p className="mt-4">
          Users should always verify wallet addresses, transaction details, and
          smart contract interactions before approving any transaction.
        </p>
      </section>

      {/* Third Parties */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
7. Third-Party Services
        </h3>

        <p className="mt-4">
          ESDS Swap may integrate third-party infrastructure providers,
          blockchain RPC services, analytics providers, wallet applications,
          and decentralized liquidity protocols.
        </p>

        <p className="mt-4">
          Your interactions with those services are governed by their own
          privacy policies and terms of service.
        </p>
      </section>

      {/* Changes */}
      <section>
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
8. Changes to this Privacy Policy
        </h3>

        <p className="mt-4">
          This Privacy Policy may be updated periodically to reflect changes in
          applicable regulations, security practices, or protocol features.
        </p>

        <p className="mt-4">
          Continued use of ESDS Swap following an update constitutes acceptance
          of the revised Privacy Policy.
        </p>
      </section>

      {/* Contact */}
      <section className="border-t border-slate-200 pt-8 transition-colors dark:border-slate-800/60">
        <h3 className="text-xl font-semibold text-slate-900 transition-colors dark:text-white">
9. Contact
        </h3>

        <p className="mt-4">
          If you have questions regarding this Privacy Policy, please contact
          the ESDS Swap development team through the project&apos;s official support
          channels.
        </p>
      </section>
    </article>
  );
}