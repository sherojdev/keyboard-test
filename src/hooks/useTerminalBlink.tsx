import { useEffect } from "react";

export default function Blink() {
  useEffect(() => {
    let blink = document.querySelector<HTMLDivElement>(".blink");
    let timeout: any;
    const id = setInterval(() => {
      
      timeout = setTimeout(() => {
        blink!.style.visibility = "hidden";
      }, 600);

      blink!.style.visibility = "visible";
    }, 1200);

    return () => {clearInterval(id);
                 clearTimeout(timeout);}
  }, []);

  return null ;
}
