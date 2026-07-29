"use client";

import { useEffect, useState } from "react";

import ConsentModal from "./ConsentModal";

import {
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
} from "./consent";

export default function ConsentProvider({

    children,

}:{

    children:React.ReactNode;

}){

    const [ready,setReady]=useState(false);

    const [open,setOpen]=useState(false);

    useEffect(()=>{

        const data=
            localStorage.getItem(CONSENT_STORAGE_KEY);

        if(!data){

            setOpen(true);

        }else{

            const parsed=JSON.parse(data);

            if(parsed.version!==CONSENT_VERSION){

                setOpen(true);

            }

        }

        setReady(true);

    },[]);

    const accept=()=>{

        localStorage.setItem(

            CONSENT_STORAGE_KEY,

            JSON.stringify({

                version:CONSENT_VERSION,

                acceptedAt:Date.now(),

            })

        );

        setOpen(false);

    }

    if(!ready) return null;

    return(
        <>
            {children}

            <ConsentModal
                open={open}
                onAccept={accept}
            />
        </>
    )

}