import { useEffect } from "react";

export default function useStyleRepeat() {

  useEffect(() => {
     let card = document.querySelectorAll<HTMLButtonElement>(".card");
     const onRepeat = (e: KeyboardEvent) => {
      e.preventDefault();
      card.forEach((btn) => {   
        if (
          btn.getAttribute("data-key")?.toUpperCase() === e.code.toUpperCase()
        ){
           btn.style.background = "linear-gradient(145deg, #F472B6, #FB923C)"; 
           btn.style.color = "white";
           btn.style.border = "2px solid rgba(255, 255, 255, 0.4)";
          }
        })
      };
    
    window.addEventListener("keyup", onRepeat);
    return () => window.removeEventListener("keyup", onRepeat);
  }, []);
}

