import {
  create,
} from "zustand";


import {
  persist,
  createJSONStorage,
} from "zustand/middleware";









export interface SwapHistoryItem {


  hash:
    `0x${string}`;



  date:number;



  fromToken:string;


  toToken:string;



  fromAmount:string;



  toAmount:string;



  chain:string;



  explorer:string;



}









interface HistoryStore {


  history:
    SwapHistoryItem[];



  addHistory:

    (
      item:SwapHistoryItem
    )=>void;




  clearHistory:

    ()=>void;



  resetHistory:

    ()=>void;



}









export const useHistoryStore =

create<HistoryStore>()(


persist(


(set,get)=>(



{


history:[],









addHistory:(item)=>{


const exists =

get()

.history

.some(

(history)=>

history.hash === item.hash

);




if(exists){

return;

}





set((state)=>({


history:

[

item,

...state.history,

]

.slice(0,20),


}));



},










clearHistory:()=>{


set({

history:[],

});


},










resetHistory:()=>{


set({

history:[],

});


},




}


),





{


name:"swap-history",




storage:

createJSONStorage(

()=>localStorage

),



}

)




);