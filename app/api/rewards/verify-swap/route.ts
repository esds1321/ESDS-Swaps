import { NextRequest, NextResponse } from "next/server";

import {
  createPublicClient,
  http,
  keccak256,
  stringToHex,
  type Address,
  type Hex,
} from "viem";

import { base, bsc } from "viem/chains";

import { supabaseAdmin } from "@/lib/supabase/admin";

import {
  REWARDS_COOKIE_NAME,
  verifySession,
} from "@/lib/rewards/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUPPORTED_CHAINS = {
  8453: {
    chain: base,
    rpc:
      process.env.BASE_RPC_URL ??
      "https://mainnet.base.org",
  },
  56: {
    chain: bsc,
    rpc:
      process.env.BSC_RPC_URL ??
      "https://bsc-dataseed.bnbchain.org",
  },
} as const;

const TRANSFER_TOPIC = keccak256(
  stringToHex("Transfer(address,address,uint256)")
);

const SWAP_TOPICS = new Set([
  keccak256(
    stringToHex(
      "Swap(address,uint256,uint256,uint256,uint256,address)"
    )
  ),

  keccak256(
    stringToHex(
      "Swap(address,address,int256,int256,uint160,uint128,int24)"
    )
  ),
]);

function topicAddress(topic?: Hex): string | null {
  if (!topic || topic.length !== 66) {
    return null;
  }

  return `0x${topic.slice(-40)}`.toLowerCase();
}

function getTransferInfo(log: {
  address: Address;
  topics: readonly Hex[];
  data: Hex;
}) {
  if (
    log.topics[0]?.toLowerCase() !==
    TRANSFER_TOPIC.toLowerCase()
  ) {
    return null;
  }

  const from = topicAddress(log.topics[1]);
  const to = topicAddress(log.topics[2]);

  if (!from || !to) {
    return null;
  }

  let amount: bigint;

  try {
    amount = BigInt(log.data);
  } catch {
    return null;
  }

  if (amount <= 0n) {
    return null;
  }

  return {
    token: log.address.toLowerCase(),
    from,
    to,
    amount,
  };
}

export async function POST(request: NextRequest) {
  try {
    // 1. Origin validation
    const origin = request.headers.get("origin");

    if (!origin || origin !== request.nextUrl.origin) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid origin",
        },
        { status: 403 }
      );
    }

    // 2. Authenticate wallet
    const token = request.cookies.get(
      REWARDS_COOKIE_NAME
    )?.value;

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Wallet authentication required",
        },
        { status: 401 }
      );
    }

    const session = verifySession(token);

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired session",
        },
        { status: 401 }
      );
    }

    const wallet = session.address.toLowerCase();

    // 3. Validate request
    const body = await request.json();

    const transactionHash = body.transactionHash;
    const chainId = Number(body.chainId);

    if (
      typeof transactionHash !== "string" ||
      !/^0x[a-fA-F0-9]{64}$/.test(transactionHash)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid transaction hash",
        },
        { status: 400 }
      );
    }

    if (
      !Number.isInteger(chainId) ||
      !(chainId in SUPPORTED_CHAINS)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Unsupported chain",
        },
        { status: 400 }
      );
    }

    const config =
      SUPPORTED_CHAINS[
        chainId as keyof typeof SUPPORTED_CHAINS
      ];

    // 4. Connect to trusted RPC
    const client = createPublicClient({
      chain: config.chain,
      transport: http(config.rpc, {
        timeout: 15_000,
      }),
    });

    const hash = transactionHash as Hex;

    // 5. Get transaction and receipt
    const [transaction, receipt] = await Promise.all([
      client.getTransaction({ hash }),
      client.getTransactionReceipt({ hash }),
    ]);

    // 6. Verify transaction sender
    if (
      transaction.from.toLowerCase() !== wallet
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaction wallet does not match authenticated wallet",
        },
        { status: 403 }
      );
    }

    // 7. Verify transaction chain
    if (
      "chainId" in transaction &&
      transaction.chainId !== undefined &&
      transaction.chainId !== chainId
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaction chain mismatch",
        },
        { status: 400 }
      );
    }

    // 8. Reject failed transactions
    if (receipt.status !== "success") {
      return NextResponse.json(
        {
          success: false,
          message: "Transaction failed",
        },
        { status: 400 }
      );
    }

    // 9. Require recognized pool swap event
    const hasSwapEvent = receipt.logs.some((log) =>
      SWAP_TOPICS.has(
        log.topics[0]?.toLowerCase() as Hex
      )
    );

    if (!hasSwapEvent) {
      return NextResponse.json(
        {
          success: false,
          message: "No recognized DEX swap event found",
        },
        { status: 422 }
      );
    }

    // 10. Inspect ERC20 transfers
    const transfers = receipt.logs
      .map(getTransferInfo)
      .filter(
        (
          item
        ): item is NonNullable<typeof item> =>
          item !== null
      );

    const outgoing = transfers.filter(
      (item) => item.from === wallet
    );

    const incoming = transfers.filter(
      (item) => item.to === wallet
    );

    const hasDifferentTokenSwap = outgoing.some(
      (out) =>
        incoming.some(
          (input) => input.token !== out.token
        )
    );

    // Native coin -> ERC20 token
    const hasNativeInputSwap =
      transaction.value > 0n &&
      incoming.length > 0;

    // 11. Reject approvals and ordinary transfers
    if (
      !hasDifferentTokenSwap &&
      !hasNativeInputSwap
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Swap token movements could not be verified",
        },
        { status: 422 }
      );
    }

    // 12. Award XP through Supabase
    const { data, error } = await supabaseAdmin.rpc(
      "award_swap_xp",
      {
        p_wallet_address: wallet,
        p_transaction_hash: hash,
        p_chain_id: chainId,
      }
    );

    if (error) {
      console.error(
        "REWARDS DATABASE ERROR:",
        error
      );

      return NextResponse.json(
        {
          success: false,
          message: "Failed to process reward",
        },
        { status: 500 }
      );
    }

    if (data?.duplicate) {
      return NextResponse.json(
        {
          success: false,
          duplicate: true,
          message: "Transaction already rewarded",
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Swap verified and XP awarded",
      reward: data,
    });

  } catch (error) {
    console.error(
      "VERIFY SWAP ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify swap transaction",
      },
      { status: 500 }
    );
  }
}