import { CHAINS } from "@/app/configs/chains";



export function getExplorerTx(
  chainId:number,
  hash:string
):string {


  const chain =
    CHAINS.find(
      (item)=>
        item.id === chainId
    );



  if(!chain){

    return "";

  }



  if(!chain.explorer){

    return "";

  }



  return `${chain.explorer}/tx/${hash}`;

}