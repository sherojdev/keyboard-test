import { useEffect, useState } from "react";
import { nanoid } from "nanoid" ;

const KeyValue = () => {
  const [text, setText] = useState<string[]>([]);
  
  useEffect(() => {
    const logValue = (e: KeyboardEvent) => {
      if (e.code !== "") {
        setText((prevText) => [...prevText, `${e.code}`]);
      }
      const t = setTimeout(() => {
              setText([]);
            }, 4000);
              return () => clearTimeout(t);
          };

    window.addEventListener("keydown", logValue);
    return () => window.removeEventListener("keydown", logValue);
  }, [text]);

  return (
    <>
      {text.map((item: string) => (
        <div
          key={ nanoid() } className="2xl:flex 2xl:flex-row 2xl:justify-center 2xl:items-center 2xl:h-[25px] 2xl:w-[110px] xl:flex xl:flex-row xl:justify-center xl:items-center xl:h-[20px] xl:w-[100px] lg:flex lg:flex-row lg:justify-center lg:items-center lg:h-[15px] lg:w-[90px] md:flex md:flex-row md:justify-center md:items-center md:h-12px] md:w-[85px] sm:flex sm:flex-row sm:justify-center sm:items-center sm:h-[10px] sm:w-[80px] flex flex-row justify-center items-center h-[8px] w-[70px] 2xl:mr-4 xl:mr-1 lg:mr-1 md:mr-1 sm:mr-1 mr-1 font-['VT323'] 2xl:text-[1.4rem] xl:text-[1.2rem] lg:text-[1rem] md:text-[1rem] sm:text-[0.8rem] text-[0.6rem] 2xl:text-center xl:text-center lg:text-center md:text-center sm:text-center text-center"
        >
          {item}
        </div>
      ))}
    </>
  );
};

export default KeyValue;
