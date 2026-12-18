import { useEffect } from "react";

export default function Greet() {

    useEffect(() => {
       let greet = document.querySelector<HTMLDivElement>(".greet");
       let time = new Date().getHours() ;

       const greetings = {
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

      
        const userGreet = () => {
           if(greet && (time>5 && time<=12)){
              greet.innerText = `${greetings.morning[Math.floor(Math.random() * greetings.morning.length)]}` ;
            }
            else if(greet && (time>12 && time<=17)){
              greet.innerText = `${greetings.afternoon[Math.floor(Math.random() * greetings.afternoon.length)]}` ;
            }
            if(greet && (time>17 && time<=21)){
              greet.innerText = `${greetings.evening[Math.floor(Math.random() * greetings.evening.length)]}` ;
            }
            if(greet && (time>21 && time<=24)){
              greet.innerText = `${greetings.night[Math.floor(Math.random() * greetings.night.length)]}` ;
            }
            if(greet && (time>0 && time<=5)){
              greet.innerText = `${greetings.lateNight[Math.floor(Math.random() * greetings.lateNight.length)]}` ;
            }
            
        }
        
         window.addEventListener("load", userGreet);
         return () => window.removeEventListener("load", userGreet);
        },[])
 }