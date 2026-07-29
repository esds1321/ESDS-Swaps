"use client";

import {
  useAccount,
  useBalance,
  useReadContract,
} from "wagmi";

import {
  erc20Abi,
  formatUnits,
} from "viem";


import {
  TokenInfo,
} from "@/app/types/token";


import {
  isNativeToken,
} from "@/app/utills/token";



export function useTokenBalanceByToken(
  token?: TokenInfo
){

  const {
    address,
  } = useAccount();



  const native =
    token
      ? isNativeToken(token)
      : false;




  const nativeBalance =
    useBalance({

      address,

      chainId:
        token?.chainId,


      query: {

        enabled:
          !!address &&
          !!token &&
          native,

      },

    });







  const erc20Balance =
    useReadContract({

      address:
        token?.address as
        `0x${string}`,


      abi:
        erc20Abi,


      functionName:
        "balanceOf",


      args:
        address
        ?
        [
          address,
        ]
        :
        undefined,


      chainId:
        token?.chainId,


      query:{

        enabled:
          !!address &&
          !!token &&
          !native,

      },


    });






  let balance =
    "0";




  if(
    nativeBalance.data
  ){

    balance =
      formatUnits(

        nativeBalance.data.value,

        nativeBalance.data.decimals

      );

  }





  if(
    typeof erc20Balance.data
    ===
    "bigint"
    &&
    token
  ){

    balance =
      formatUnits(

        erc20Balance.data,

        token.decimals

      );

  }





  return {

    balance,

    loading:
      nativeBalance.isLoading ||
      erc20Balance.isLoading,

  };

}