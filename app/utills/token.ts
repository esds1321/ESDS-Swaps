import {
  TokenInfo,
} from "@/app/types/token";









/**
 * Check native coin
 *
 * ETH
 * BNB
 * MATIC
 * AVAX
 */
export function isNativeToken(
  token?: TokenInfo
): boolean {


  if(!token){

    return false;

  }



  const address =

    token.address
    ?.toLowerCase();



  return (

    token.isNative === true

    ||

    address ===
    "0x0000000000000000000000000000000000000000"

    ||

    address === ""

  );

}













/**
 * Compare token
 */
export function isSameToken(
  a?: TokenInfo,
  b?: TokenInfo
): boolean {


  if(!a || !b){

    return false;

  }



  return (


    a.chainId === b.chainId


    &&


    a.address.toLowerCase()

    ===

    b.address.toLowerCase()


  );

}












/**
 * Short wallet/token address
 */
export function shortAddress(
  address?: string
){


  if(!address){

    return "";

  }



  if(address.length < 10){

    return address;

  }



  return (

    address.slice(0,6)

    +

    "..."

    +

    address.slice(-4)

  );

}













/**
 * Find token
 *
 * lebih aman:
 * symbol + chainId
 */
export function findToken(

  tokens: TokenInfo[],

  symbol?: string,

  chainId?: number

): TokenInfo | undefined {


  if(

    !symbol

  ){

    return undefined;

  }



  return tokens.find(


    (token)=>

      token.symbol.toLowerCase()

      ===

      symbol.toLowerCase()


      &&


      (

        !chainId

        ||

        token.chainId === chainId

      )


  );

}













/**
 * Backward compatible
 *
 * dipakai kalau hanya butuh symbol
 */
export function findTokenBySymbol(

  tokens: TokenInfo[],

  symbol?: string

): TokenInfo | undefined {


  if(!symbol){

    return undefined;

  }



  return tokens.find(

    (token)=>

      token.symbol.toLowerCase()

      ===

      symbol.toLowerCase()

  );

}













/**
 * Default token ketika chain berubah
 *
 * Prioritas:
 * 1 native token
 * 2 token pertama
 */
export function getDefaultToken(

  tokens: TokenInfo[]

): TokenInfo | undefined {



  return (

    tokens.find(

      (token)=>

        token.isNative === true

    )

    ??

    tokens[0]

  );

}













/**
 * Validate token address
 */
export function isValidTokenAddress(

  token?:TokenInfo

):boolean {


  if(!token){

    return false;

  }



  if(isNativeToken(token)){

    return true;

  }



  return (

    token.address.startsWith("0x")

    &&

    token.address.length === 42

  );

}