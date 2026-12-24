import { useEffect } from "react";

export default function useNewStyle() {
  useEffect(() => {
    let card = document.querySelectorAll<HTMLButtonElement>(".card");
   
    const onChange = (e: KeyboardEvent) => {
      e.preventDefault();
      card.forEach((btn) => {   
        if (
          btn.getAttribute("data-key")?.toUpperCase() === e.code.toUpperCase()
        ){
          btn.style.background = "#ffffff";
          btn.style.color = "black";
          btn.style.border = "2px solid rgba(255, 255, 255, 0.4)";
          if(e.repeat === true){
           btn.style.background = "#ffffff";
           btn.style.color = "black";
           btn.style.border = "2px solid rgba(255, 255, 255, 0.4)";
          }
        }
      });
    };

    window.addEventListener("keydown", onChange);
    return () => window.removeEventListener("keydown", onChange);
  }, []);
}

