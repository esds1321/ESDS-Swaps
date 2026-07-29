"use client";


import {
  useEffect,
  useRef,
} from "react";


import {
  useWaitForTransactionReceipt,
} from "wagmi";


import {
  toast,
} from "sonner";


import {
  getExplorerTx,
} from "@/app/utills/explorer";


import {
  useSwapStore,
} from "@/app/store/swap-store";


import {
  useTokenStore,
} from "@/app/store/token-store";


import {
  useChainStore,
} from "@/app/store/chain-store";


import {
  useHistoryStore,
} from "@/app/store/history-store";







export function useTransaction(){



const processed =

useRef(false);







const {

 swapHash,

 setStatus,

 setError,

 setExplorerUrl,

 resetQuote,

}=useSwapStore();








const {

 fromToken,

 toToken,

 fromAmount,

 toAmount,

 setFromAmount,

 setToAmount,

}=useTokenStore();








const {

 fromChain,

}=useChainStore();








const {

 addHistory,

}=useHistoryStore();









const {

 data:receipt,

 isPending,

 isSuccess,

 isError,

 error,

}=useWaitForTransactionReceipt({



 hash:

 swapHash

 ?

 swapHash

 :

 undefined,



 query:{


 enabled:

 !!swapHash,


 },


});









useEffect(()=>{



if(!swapHash){


 processed.current=false;


 return;


}









if(isPending){


 setStatus(
  "pending"
 );


 return;


}









if(isSuccess){



 if(processed.current){

  return;

 }





 processed.current=true;








 const explorer =

 getExplorerTx(

 fromChain.id,

 swapHash

 );








 setStatus(
  "success"
 );








 setExplorerUrl(
  explorer
 );









 addHistory({



 hash:

 swapHash,



 date:

 Date.now(),



 fromToken:

 fromToken?.symbol ?? "-",



 toToken:

 toToken?.symbol ?? "-",



 fromAmount:

 fromAmount || "0",



 toAmount:

 toAmount || "0",



 chain:

 fromChain.name,



 explorer,



 });









 toast.success(

 "Swap completed successfully",

 {

  id:"swap-success"

 }

 );









 // reset input

 setTimeout(()=>{


  setFromAmount("");

  setToAmount("");

  resetQuote();


 },500);









 return;

}









if(isError){



 const message =

 error?.message ??

 "Transaction failed";








 setStatus(
  "failed"
 );








 setError(
  message
 );








 toast.error(

 message,

 {

  id:"swap-error"

 }

 );








}




},[



swapHash,


isPending,


isSuccess,


isError,


error,



fromChain.id,


fromChain.name,



fromToken?.symbol,


toToken?.symbol,



fromAmount,


toAmount,



setStatus,


setError,


setExplorerUrl,


addHistory,


setFromAmount,


setToAmount,


resetQuote,



]);









return {

 receipt,


 confirming:

 isPending,


 success:

 isSuccess,


 failed:

 isError,


};


}