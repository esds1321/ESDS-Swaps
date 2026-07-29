import { createPublicClient, createWalletClient, http } from "viem";
import { base } from "viem/chains";
import { privateKeyToAccount } from "viem/accounts";

const rpc =
    process.env.BASE_RPC_URL!;

export const publicClient =
    createPublicClient({
        chain: base,
        transport: http(rpc),
    });

const account =
    privateKeyToAccount(
        process.env.AI_SIGNER_PRIVATE_KEY as `0x${string}`
    );

export const walletClient =
    createWalletClient({
        account,
        chain: base,
        transport: http(rpc),
    });

export const signerAddress =
    account.address;