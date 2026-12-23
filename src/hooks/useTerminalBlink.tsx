import { useEffect } from "react";

export default function Blink() {

    useEffect(() => {
        let blink = document.querySelector<HTMLDivElement>(".blink");  
        const  id =  setInterval(()=>{
                 setTimeout(() => {
                         blink!.style.visibility = "hidden" ;
                         }, 700);   
                         blink!.style.visibility = "visible" ;
                    },1400)

        return () => clearInterval(id);
        }, []);
 }

         
