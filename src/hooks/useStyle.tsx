import { useEffect } from "react";

export default function useNewStyle() {
   
    useEffect(() => {
        let card = document.querySelectorAll<HTMLButtonElement>(".card");
        let animation = document.querySelector<HTMLDivElement>(".container-animation");
        let greet = document.querySelector<HTMLDivElement>(".greet");
        const onChange = (e: KeyboardEvent) => {
            if(greet){
               greet.remove();
            }
            e.preventDefault();
                 if (animation && e.code === "NumLock") {
                     animation.innerHTML += `<div id="return-text" class="m-2 rounded-xl h-[30px] w-[10vw]">Numlock</div>`
                        setTimeout(() => {
                        document.getElementById("return-text")!.remove();
                         }, 800);
                        } 
            card.forEach((btn) => {
                if (btn.getAttribute("data-key")?.toUpperCase() === e.code.toUpperCase()) {
                    btn.style.background = "linear-gradient(145deg, #F472B6, #FB923C)";
                    btn.style.color = "white";
                    btn.style.border = "2px solid rgba(255, 255, 255, 0.4)";
                     setTimeout(() => {
                        document.getElementById("return-text")!.remove();
                        }, 800);
                }
            })
        }


        window.addEventListener("keydown", onChange);
        return () => window.removeEventListener("keydown", onChange);
    },[])
}


