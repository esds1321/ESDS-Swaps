import { create } from "zustand";
import {
  persist,
  createJSONStorage,
} from "zustand/middleware";

import {
  TokenInfo,
} from "@/app/types/token";


interface CustomTokenStore {


  tokens: TokenInfo[];


  addToken:
  (
    token: TokenInfo
  )=>void;


  removeToken:
  (
    address:string,
    chainId:number
  )=>void;


}



export const useCustomTokenStore =
create<CustomTokenStore>()(

persist(

(set)=>({


  tokens: [],



  addToken:(token)=>


    set((state)=>({


      tokens:[

        token,

        ...state.tokens.filter(

          (t)=>

          !(
            t.address.toLowerCase()
            ===
            token.address.toLowerCase()

            &&

            t.chainId === token.chainId
          )

        ),

      ],


    })),





  removeToken:(address,chainId)=>

    set((state)=>({


      tokens:

      state.tokens.filter(

        (token)=>

        !(
          token.address.toLowerCase()
          ===
          address.toLowerCase()

          &&

          token.chainId === chainId
        )

      )


    }))



}),

{

 name:"custom-tokens",

 storage:createJSONStorage(
  ()=>localStorage
 )

}


)

);