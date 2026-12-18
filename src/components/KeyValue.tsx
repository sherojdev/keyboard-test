import { useEffect, useState } from "react"

const KeyValue = () => {
    const [text, setText] = useState<string[]>([])

    useEffect(()=>{
    const logValue = (e: KeyboardEvent) =>{
        console.log("key:", e.code);
          if(e.code !== ""){
            setText(prevText => [
                        ...prevText,
                        `${e.code}`
                        ])
                    }
  }
    
         window.addEventListener("keydown", logValue) ;
         return () => window.removeEventListener("keydown", logValue) ;
    },[]) 

 return(
        <>
         {text.map((item) => (
            <div className="2xl:flex 2xl:flex-row 2xl:h-[35px] 2xl:w-[20px] xl:flex xl:flex-row xl:h-full xl:w-[40px] lg:flex lg:flex-row lg:h-full lg:w-[30px] md:flex md:flex-row md:h-full md:w-[25px] sm:flex sm:flex-row sm:h-full sm:w-[20px] flex flex-row h-full w-[20px]">{item}</div>
         ))}
        </>
    )
}

export default KeyValue;