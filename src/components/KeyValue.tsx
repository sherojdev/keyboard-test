import { useEffect, useState, useRef } from "react";

const KeyValue = () => {
  const [text, setText] = useState<string[]>([]);

  useEffect(() => {
    const logValue = (e: KeyboardEvent) => {
      if (e.code !== "") {
        setText((prevText) => [...prevText, `${e.code}`]);
      }
      const t = setTimeout(() => {
              setText([]);
            }, 5000);
              return () => clearTimeout(t);
          };
    window.addEventListener("keydown", logValue);
    return () => window.removeEventListener("keydown", logValue);
  }, [text]);

  return (
    <>
      {text.map((item: string) => (
        <div
          className="2xl:flex 2xl:flex-row 2xl:h-[35px] 2xl:w-[70px] xl:flex xl:flex-row xl:h-full xl:w-[40px] lg:flex lg:flex-row lg:h-full lg:w-[30px] md:flex md:flex-row md:h-full md:w-[25px] sm:flex sm:flex-row sm:h-full sm:w-[20px] flex flex-row h-full w-[20px] 2xl:mr-2 font-['VT323'] 2xl:text-[1.5rem]"
        >
          {item}
        </div>
      ))}
    </>
  );
};

export default KeyValue;
