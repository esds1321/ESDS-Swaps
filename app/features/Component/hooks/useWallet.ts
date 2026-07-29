"use client";


import {
  useAccount,
  useBalance,
  useChainId,
} from "wagmi";


import {
  useEffect,
} from "react";


import {
  useWalletStore,
} from "@/app/store/wallet-store";









export function useWallet(){



const {

address,

isConnected,

}=useAccount();







const chainId =

useChainId();









const {

data:balanceData,

}=useBalance({


address,


chainId,



query:{


enabled:

Boolean(

address &&

isConnected

),



},


});









const {

setWallet,

clearWallet,

}=useWalletStore();











useEffect(()=>{



if(

isConnected &&

address

){



setWallet(


address,


chainId,


balanceData?.formatted ?? "0"


);



return;


}







clearWallet();






},[


isConnected,

address,

chainId,

balanceData?.formatted,

setWallet,

clearWallet,


]);











return {


address,


isConnected,



chainId,



balance:

balanceData?.formatted ?? "0",



};




}