import {
  create,
} from "zustand";









interface WalletState {


  address:
    `0x${string}` | null;



  chainId:
    number | null;



  balance:
    string;






  setWallet:

    (

      address:
        `0x${string}` | null,

      chainId:
        number | null,

      balance:
        string

    )=>void;






  clearWallet:

    ()=>void;



}









export const useWalletStore =

create<WalletState>((set)=>(


{


address:null,


chainId:null,


balance:"0",









setWallet:

(

address,

chainId,

balance

)=>

set({


address,

chainId,

balance,


}),










clearWallet:()=>


set({


address:null,


chainId:null,


balance:"0",


}),





}


));