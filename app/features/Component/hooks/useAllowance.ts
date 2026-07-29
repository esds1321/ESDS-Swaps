"use client";


import {
  useReadContract,
  useAccount,
} from "wagmi";


import {
  erc20Abi,
} from "viem";


import {
  useTokenStore,
} from "@/app/store/token-store";


import {
  isNativeToken,
} from "@/app/utills/token";









export function useAllowance(
  spender?: `0x${string}`
){



const {

address,

}=useAccount();








const {

fromToken,

}=useTokenStore();









const enabled =


Boolean(

address &&

fromToken &&

spender &&

!isNativeToken(fromToken)

);









const contractAddress =


fromToken?.address &&

!isNativeToken(fromToken)

?

fromToken.address as `0x${string}`

:

undefined;









const {

data,

refetch,

isPending,

isError,

error,

}=useReadContract({



address:

contractAddress,




abi:

erc20Abi,




functionName:

"allowance",





args:

address && spender

?

[

address,

spender,

]

:

undefined,






chainId:

fromToken?.chainId,





query:{


enabled,



staleTime:

5000,



refetchOnWindowFocus:

false,



},



});









return {



allowance:


typeof data === "bigint"

?

data

:

0n,






loading:


isPending,






refetch,






enabled,






error,



isError,



};



}