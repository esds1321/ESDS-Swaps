"use client";

export default function RiskContent() {
  return (
    <article
      className="
        mx-auto
        max-w-4xl
        space-y-10
        text-[15px]
        leading-8
        text-zinc-300
      "
    >
      {/* Introduction */}

      <section>
        <h3 className="text-xl font-semibold text-white">
          1. General Risk Notice
        </h3>

        <p className="mt-4">
          Digital assets, decentralized finance ("DeFi"), blockchain
          technology, and smart contracts involve substantial financial,
          operational, and technical risks. By accessing ESDS Swap, you
          acknowledge that you understand these risks and voluntarily choose
          to interact with the protocol.
        </p>

        <p className="mt-4">
          You should only use ESDS Swap if you fully understand how blockchain
          transactions work and are capable of bearing the complete loss of
          your digital assets.
        </p>
      </section>

      {/* Market */}

      <section>
        <h3 className="text-xl font-semibold text-white">
          2. Market Volatility
        </h3>

        <p className="mt-4">
          Cryptocurrency markets are highly volatile. The value of digital
          assets may increase or decrease significantly within a short period
          of time due to market conditions, liquidity, regulatory changes, or
          unexpected events.
        </p>

        <ul className="mt-5 list-disc space-y-2 pl-6">
          <li>Token prices may fluctuate rapidly.</li>
          <li>Liquidity may become unavailable.</li>
          <li>Trading losses may occur without warning.</li>
          <li>Past performance does not guarantee future results.</li>
        </ul>
      </section>

      {/* Wallet */}

      <section>
        <h3 className="text-xl font-semibold text-white">
          3. Self-Custody Responsibility
        </h3>

        <p className="mt-4">
          ESDS Swap is a non-custodial protocol. You retain full ownership and
          control of your wallet and digital assets at all times.
        </p>

        <p className="mt-4">
          ESDS Swap cannot recover lost wallets, private keys, recovery
          phrases, passwords, or mistakenly transferred assets.
        </p>
      </section>

      {/* Smart Contracts */}

      <section>
        <h3 className="text-xl font-semibold text-white">
          4. Smart Contract Risks
        </h3>

        <p className="mt-4">
          Smart contracts are software programs that execute automatically on
          blockchain networks. While ESDS Swap follows industry best practices,
          no smart contract can be guaranteed to be completely free from bugs,
          vulnerabilities, exploits, or unforeseen behavior.
        </p>

        <p className="mt-4">
          Security audits reduce risk but cannot eliminate it entirely.
        </p>
      </section>

      {/* Blockchain */}

      <section>
        <h3 className="text-xl font-semibold text-white">
          5. Blockchain Transactions
        </h3>

        <p className="mt-4">
          Blockchain transactions are generally irreversible. Once confirmed by
          the network, transactions cannot normally be cancelled, modified, or
          refunded.
        </p>

        <ul className="mt-5 list-disc space-y-2 pl-6">
          <li>Verify recipient addresses carefully.</li>
          <li>Review token amounts before signing.</li>
          <li>Confirm network selection before submitting.</li>
          <li>Incorrect transactions may permanently result in loss of funds.</li>
        </ul>
      </section>

      {/* Security */}

      <section>
        <h3 className="text-xl font-semibold text-white">
          6. Wallet Security
        </h3>

        <p className="mt-4">
          You are solely responsible for protecting your wallet credentials,
          including your private key and recovery phrase.
        </p>

        <p className="mt-4">
          Anyone who gains access to your wallet credentials may permanently
          control your assets without your authorization.
        </p>
      </section>

      {/* Third Party */}

      <section>
        <h3 className="text-xl font-semibold text-white">
          7. Third-Party Services
        </h3>

        <p className="mt-4">
          ESDS Swap may rely on blockchain networks, RPC providers, wallet
          software, liquidity protocols, price oracles, and other third-party
          infrastructure that is not operated by ESDS Swap.
        </p>

        <p className="mt-4">
          Interruptions, failures, or security incidents affecting these
          services may impact your ability to use the protocol.
        </p>
      </section>

      {/* Regulatory */}

      <section>
        <h3 className="text-xl font-semibold text-white">
          8. Regulatory Risks
        </h3>

        <p className="mt-4">
          Laws and regulations relating to cryptocurrencies and decentralized
          finance continue to evolve across different jurisdictions.
        </p>

        <p className="mt-4">
          It is your responsibility to determine whether your use of ESDS Swap
          complies with all applicable laws and regulations in your country or
          region.
        </p>
      </section>

      {/* Disclaimer */}

      <section className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
        <h3 className="text-xl font-semibold text-amber-300">
          9. Important Disclaimer
        </h3>

        <p className="mt-4 text-zinc-300">
          ESDS Swap does not provide investment, legal, accounting, financial,
          or tax advice. Nothing contained within the protocol should be
          interpreted as a recommendation to buy, sell, or hold any digital
          asset.
        </p>

        <p className="mt-4 text-zinc-300">
          By continuing to use ESDS Swap, you acknowledge that all blockchain
          transactions and investment decisions are made solely at your own
          risk, and you accept full responsibility for any resulting gains,
          losses, or damages.
        </p>
      </section>
    </article>
  );
}