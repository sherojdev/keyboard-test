import { useEffect } from "react";

export default function useNewStyleMac() {
    
    useEffect(() => {
        let mbutton = document.querySelectorAll<HTMLButtonElement>(".button");
        let animation = document.querySelector<HTMLDivElement>(".container-animation");
        const onChange = (e: KeyboardEvent) =>  {
                mbutton.forEach((btn) => {
                   e.preventDefault();
                if(btn.getAttribute("data-key")?.toUpperCase() === e.code.toUpperCase()){ 
                        btn.style.background = "linear-gradient(120deg, #921199, #a220c9)";
                        btn.style.color = "white";
                        btn.style.border = "2px solid rgba(255, 255, 255, 0.4)";
                         if (animation && e.code!=="") {
                             animation.innerHTML += `<div id="return-text-mac" class="m-2 rounded-xl h-[30px] w-[10vw] bg-[#ff0000] text-black  text-base border border-solid border-[#d3ea07] border-[3px]">${e.code}</div>`
                        }
                        setTimeout(() => {
                         document.getElementById("return-text-mac")!.remove();
                         }, 800);
                }
                })}
                
            
               window.addEventListener("keydown", onChange);
    return () => window.removeEventListener("keydown", onChange);
        }, [])
}  
      

