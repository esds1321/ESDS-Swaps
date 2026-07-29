import { create } from "zustand";

import {
  persist,
  createJSONStorage,
} from "zustand/middleware";


import {
  TOKENS,
} from "@/app/configs/tokens";


import {
  TokenInfo,
} from "@/app/types/token";









const defaultFromToken =

TOKENS[0] as TokenInfo;





const defaultToToken =

(TOKENS[1] ?? TOKENS[0]) as TokenInfo;









interface TokenStore {



fromToken: TokenInfo;


toToken: TokenInfo;





fromAmount:string;


toAmount:string;






setFromToken:

(token:TokenInfo)=>void;




setToToken:

(token:TokenInfo)=>void;





setFromAmount:

(amount:string)=>void;




setToAmount:

(amount:string)=>void;





swapTokens:

()=>void;





resetTokens:

()=>void;





isSameToken:

(a:TokenInfo,b:TokenInfo)=>boolean;



}









export const useTokenStore =

create<TokenStore>()(

persist(


(set,get)=>(



{





fromToken:

defaultFromToken,





toToken:

defaultToToken,








fromAmount:"",





toAmount:"",











setFromToken:(token)=>{



const {

toToken,

}=get();






// cegah token sama

if(

token.chainId === toToken.chainId &&

token.address.toLowerCase()

===

toToken.address.toLowerCase()

){

return;

}







set({

fromToken:token,


// quote lama tidak berlaku

toAmount:"",

});



},










setToToken:(token)=>{



const {

fromToken,

}=get();






if(

token.chainId === fromToken.chainId &&

token.address.toLowerCase()

===

fromToken.address.toLowerCase()

){

return;

}







set({

toToken:token,

toAmount:"",

});



},











setFromAmount:(amount)=>{



set({

fromAmount:amount,


toAmount:"",


});



},










setToAmount:(amount)=>{



set({

toAmount:amount,

});



},











swapTokens:()=>{



const {

fromToken,

toToken,

}=get();






set({



fromToken:toToken,



toToken:fromToken,



fromAmount:"",



toAmount:"",



});



},











resetTokens:()=>{



set({



fromToken:

defaultFromToken,



toToken:

defaultToToken,



fromAmount:"",



toAmount:"",



});



},











isSameToken:(a,b)=>{



return (



a.chainId === b.chainId &&



a.address.toLowerCase()

===

b.address.toLowerCase()



);



},







}

),





{


name:

"token-store",





storage:

createJSONStorage(

()=>localStorage

),





partialize:(state)=>(

{

fromToken:

state.fromToken,



toToken:

state.toToken,

}

),



}

)

);