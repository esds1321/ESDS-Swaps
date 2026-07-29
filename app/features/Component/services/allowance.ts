import {
  createPublicClient,
  http,
} from "viem";

import {
  erc20Abi,
} from "viem";

import {
  CHAINS,
} from "@/app/configs/chains";



interface AllowanceParams {

  token:
  `0x${string}`;

  owner:
  `0x${string}`;

  spender:
  `0x${string}`;

  chainId:number;

}







export async function getAllowance({

 token,

 owner,

 spender,

 chainId,

}:AllowanceParams){



const chain =

CHAINS.find(
 (item)=>
 item.id === chainId
);



if(!chain?.rpc){

 throw new Error(
  "RPC not found"
 );

}






const client =

createPublicClient({

 chain: {

   id: chain.id,

   name: chain.name,

   nativeCurrency:{
     name:chain.name,
     symbol:chain.symbol,
     decimals:18,
   },

   rpcUrls:{
     default:{
       http:[
        chain.rpc
       ],
     },
   },

 },


 transport:

 http(chain.rpc),


});








const allowance =

await client.readContract({



address:

token,



abi:

erc20Abi,



functionName:

"allowance",



args:[


 owner,


 spender,


],



});





return allowance;


}