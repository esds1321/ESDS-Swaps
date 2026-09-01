"use client";

import {
  useAccount,
  useSendTransaction,
} from "wagmi";

import {
  toast,
} from "sonner";

import { concatHex } from "viem";

import {
  useSwapStore,
} from "@/app/store/swap-store";

import { BUILDER_DATA_SUFFIX } from "@/app/configs/builderCode";

export function useSwapExecution(){

const {
 address,
}=useAccount();

const {
 quote,
 setStatus,
 setSwapHash,
 setError,
}=useSwapStore();

const {
 sendTransactionAsync,
}=useSendTransaction();

async function executeSwap(){

try{

setError(null);

if(!address){
throw new Error(
"Wallet not connected"
);
}

if(!quote.calldata){
throw new Error(
"Swap calldata missing"
);
}

setStatus(
"signing"
);

toast.loading(
"Waiting wallet confirmation...",
{
 id:"swap"
}
);

const finalData = concatHex([
  quote.calldata.data as `0x${string}`,
  BUILDER_DATA_SUFFIX,
]);

const hash =

await sendTransactionAsync({

to:
quote.calldata.to,

data:
finalData,

value:
BigInt(
 quote.calldata.value ?? "0"
),

});

setSwapHash(hash);

setStatus(
"pending"
);

toast.success(
"Transaction submitted",
{
 id:"swap"
}
);

return hash;

}
catch(error){

const message =
error instanceof Error
?
error.message
:
"Swap failed";

setError(
message
);

setStatus(
"failed"
);

toast.error(
message,
{
 id:"swap"
}
);

throw error;

}

}

return {
executeSwap,
};

}