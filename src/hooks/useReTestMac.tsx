import { useEffect } from "react";

export default function Retestmac() {

    useEffect(() => {
       let mbutton = document.querySelectorAll<HTMLButtonElement>(".button");
       let test = document.querySelector<HTMLButtonElement>(".test");
        const onClear = (e: MouseEvent) => {
            mbutton.forEach((btn) => { 
                 btn.style.background = "";
                 btn.style.color = "";
                 btn.style.border = "";      
        })
        }

        test!.addEventListener("click", onClear);
        return () => test!.removeEventListener("click", onClear);
    }, [])
     
}