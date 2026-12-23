import { useEffect } from "react";

export default function useStyleMacRepeat() {

  useEffect(() => {
    let card = document.querySelectorAll<HTMLButtonElement>(".card");
    const onMacRepeat = (e: KeyboardEvent) => {
        e.preventDefault();
      card.forEach((btn) => { 
        if (
          btn.getAttribute("data-key")?.toUpperCase() === e.code.toUpperCase()
        ){
          btn.style.background = "linear-gradient(120deg, #921199, #a220c9)";
          btn.style.color = "white";
          btn.style.border = "2px solid rgba(255, 255, 255, 0.4)";
          }
        })
        }
      
    
    window.addEventListener("keyup", onMacRepeat);
    return () => window.removeEventListener("keyup", onMacRepeat);
  }, []);
}