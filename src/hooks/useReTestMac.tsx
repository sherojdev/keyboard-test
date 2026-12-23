import { useEffect } from "react";

export default function Retestmac() {

    useEffect(() => {
       let mbutton = document.querySelectorAll<HTMLButtonElement>(".button");
       let test = document.querySelector<HTMLButtonElement>(".test");
        const onClear = () => {
            mbutton.forEach((btn) => { 
                btn.style.background = "";
                btn.style.color = "";
                btn.style.border = "";
             });
            document.querySelectorAll("#return-text-mac").forEach((entry) => entry.remove());
        }

        test!.addEventListener("click", onClear);
        return () => test!.removeEventListener("click", onClear);
    }, [])
     
}