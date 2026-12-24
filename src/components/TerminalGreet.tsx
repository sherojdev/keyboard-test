import { useState ,useEffect, useRef } from "react"

import greetingData from "../types/greetingData.ts"

const TerminalGreet = () => {
    const [greet, setGreet] = useState<string[]>([])
    const [greeting, setGreeting] = useState<boolean>(false);
    let loadingGreet = useRef<HTMLDivElement>(null)
    let time: number = new Date().getHours();

    const greetings: greetingData  = {
      morning: [
        "Rise and type!",
        "Coffee in, keys out",
        "Good morning, keysmith",
        "Wake those keys up",
      ],
      afternoon: [
        "Lunch done? Type on",
        "Crumbs check: all keys ok?",
        "Beat the afternoon lag",
        "Ctrl + Alt + Focus",
      ],
      evening: [
        "One last keystroke?",
        "Shift into evening mode",
        "Esc the workday",
        "Golden hour, golden keys",
      ],
      night: [
        "Night owl detected",
        "Dark mode, loud keys",
        "Type softly, they're asleep",
        "Caps off, lights low",
      ],
      lateNight: [
        "Ctrl + S and sleep",
        "Bugs come out now",
        "Even Spacebar is tired",
        "sudo go to bed",
      ],
    };

    useEffect(()=>{
        setGreeting(true);
        const logGreet = () => { 
            if (loadingGreet.current !== null &&time > 5 && time <= 12){
               loadingGreet.current.innerText = `${greetings.morning[Math.floor(Math.random() * greetings.morning.length)]}`;
               setGreet([
                ...greet,
                loadingGreet.current.innerText 
               ])
            }else if (loadingGreet.current !== null && time > 12 && time <= 17){
               loadingGreet.current.innerText = `${greetings.afternoon[Math.floor(Math.random() * greetings.afternoon.length)]}`;
               setGreet([
                ...greet,
                loadingGreet.current.innerText 
               ])
            }else if (loadingGreet.current !== null&& time > 17 && time <= 21){
               loadingGreet.current.innerText = `${greetings.evening[Math.floor(Math.random() * greetings.evening.length)]}`;
               setGreet([
                ...greet,
                loadingGreet.current.innerText 
               ])
            }else if (loadingGreet.current !== null && time > 21 && time <= 24){
               loadingGreet.current.innerText = `${greetings.night[Math.floor(Math.random() * greetings.night.length)]}`;
               setGreet([
                ...greet,
                loadingGreet.current.innerText 
               ])
            }else if (loadingGreet.current !== null && time > 0 && time <= 5){
               loadingGreet.current.innerText = `${greetings.lateNight[Math.floor(Math.random() * greetings.lateNight.length)]}`;
               setGreet([
                ...greet,
                loadingGreet.current.innerText 
               ])
            }
            const t = setTimeout(() => {
               loadingGreet.current?.remove();
            }, 5000);
              return () => clearTimeout(t);
          };

    window.addEventListener("load", logGreet);
    return () => window.removeEventListener("load", logGreet);
    }, [ time ])
    
    return(
    <>
      {greeting &&  <div ref={loadingGreet} className="2xl:text-center xl:text-center lg:text-center md:text-center sm:text-center text-center bg-transparent 2xl:text-[1.5rem] 2xl:text-white xl:text-white lg:text-white md:text-white sm:text-white text-white font-['VT323'] 2xl:mr-2 xl:mr-2 lg:mr-2 md:mr-1 sm:mr-1 mr-1"></div>}
    </>
    )
}

export default TerminalGreet ;