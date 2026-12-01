"use client";

import { Orbitron } from "next/font/google";
import {
  useAccount,
  useDisconnect,
} from "wagmi";


import {
  ConnectButton,
} from "@rainbow-me/rainbowkit";


import {
  useWallet,
} from "@/app/features/Component/hooks/useWallet";

const orbitron = Orbitron({
  subsets: ["latin"],
});








function shortenAddress(
  address?: string
){


if(!address){

return "-";

}



return (

address.slice(0,6)

+

"..."

+

address.slice(-4)

);


}









function formatBalance(
  balance?: string | number
){


if(balance === undefined){

return "0";

}



const value =

Number(balance);



if(Number.isNaN(value)){

return "0";

}



return value.toFixed(4);


}









export default function WalletButton(){



const {

address,

isConnected,

balance,

}=useWallet();





const {

disconnect,

}=useDisconnect();





const {

chain,

}=useAccount();









if(!isConnected){


return (

<div

className={`
${orbitron.className}
mt-4
flex
w-full
justify-center
`}

>


<ConnectButton />


</div>

);


}









return (


<div

className={`
${orbitron.className}
mt-4
rounded-2xl
border
border-white/10
bg-slate-800
p-4
`}

>


<div

className="
flex
items-center
justify-between
"

>


<div>


<p

className="
text-xs
text-slate-400
"

>

Connected Wallet

</p>




<p

className="
font-semibold
"

>

{shortenAddress(address)}

</p>



</div>







<button


type="button"


onClick={()=>disconnect()}


className="
rounded-xl
bg-red-500/20
px-4
py-2
text-sm
text-red-400
transition
hover:bg-red-500/30
"

>


Disconnect


</button>



</div>









<div

className="
mt-4
grid
grid-cols-2
gap-3
"

>


<div

className="
rounded-xl
bg-slate-900
p-3
"

>


<p

className="
text-xs
text-slate-400
"

>

Network

</p>



<p

className="
text-sm
font-medium
"

>


{chain?.name ?? "-"}


</p>


</div>







<div

className="
rounded-xl
bg-slate-900
p-3
"

>


<p

className="
text-xs
text-slate-400
"

>

Balance

</p>



<p

className="
text-sm
font-medium
"

>


{formatBalance(balance)}


</p>


</div>



</div>






</div>


);


}