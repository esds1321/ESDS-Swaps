import {
  create,
} from "zustand";


import {
  persist,
  createJSONStorage,
} from "zustand/middleware";





interface TokenPreferenceStore {


  favorites:string[];


  recent:string[];



  toggleFavorite:

  (
    address:string,
    chainId:number
  )=>void;



  isFavorite:

  (
    address:string,
    chainId:number
  )=>boolean;




  addRecent:

  (
    address:string,
    chainId:number
  )=>void;



  clearRecent:

  ()=>void;



}







function makeKey(

 address:string,

 chainId:number

){


 return (

   `${chainId}:${address.toLowerCase()}`

 );


}







export const useTokenPreferenceStore =

create<TokenPreferenceStore>()(

persist(

(set,get)=>(


{


favorites:[],


recent:[],






toggleFavorite:(

 address,

 chainId

)=>{


 const key =

 makeKey(
  address,
  chainId
 );



 const exists =

 get()
 .favorites
 .includes(key);




 if(exists){


  set({

   favorites:

    get()
    .favorites
    .filter(
      item=>item!==key
    )

  });



 }

 else {


  set({

   favorites:[

    key,

    ...get()
    .favorites

   ]

  });



 }



},








isFavorite:(

 address,

 chainId

)=>{


 return get()
 .favorites
 .includes(

   makeKey(
    address,
    chainId
   )

 );


},









addRecent:(

 address,

 chainId

)=>{


 const key =

 makeKey(
  address,
  chainId
 );




 set({

  recent:[

   key,


   ...get()
   .recent
   .filter(
    item=>item!==key
   )


  ]

  .slice(0,10)


 });



},







clearRecent:()=>{


 set({

  recent:[]

 });


},





}

),

{


name:
"token-preferences",


storage:

createJSONStorage(

()=>localStorage

),


}

)

);