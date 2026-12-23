import { useEffect } from "react";

export default function Retest() {
   
    useEffect(() => {
        let card = document.querySelectorAll<HTMLButtonElement>(".card");
        let test = document.querySelector<HTMLButtonElement>(".test");
        const onClear = () => {
            
          card.forEach((btn) => {
                 btn.style.background = "";
                 btn.style.color = "";
                 btn.style.border = "";
             });
            document.querySelectorAll("#return-text").forEach((entry) => entry.remove());
    }
        test!.addEventListener("click", onClear);
        return () => test!.removeEventListener("click", onClear);
    }, [])
}



        