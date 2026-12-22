import {
  RightOutlined 
} from "@ant-design/icons";

import KeyValue from "./KeyValue"
import TerminalGreet from "./TerminalGreet"
import WindowsLever from "./WindowsLever"
import Retest from "./Retest"

import useNewStyle from "../hooks/useStyle";
import useStyleRepeat from "../hooks/useStyleRepeat";
import RetestLever from "../hooks/useReTest";
import Blink  from "../hooks/useTerminalBlink";

const Cards = () => {

  useNewStyle();
  RetestLever();
  Blink();
  useStyleRepeat() ;

  return (
    <>
      <div className="container-animation 2xl:mb-4 xl:mb-2 lg:mb-3 md:mb-1 sm:mb-0 mb-2 h-[30px] w-[270px] xl:h-[95px] xl:w-[866px] 2xl:h-[110px] 2xl:w-[906px] lg:h-[90px] lg:w-[705px] md:h-[55px] md:w-[385px] sm:h-[52px] sm:w-[380px] 2xl:flex 2xl:flex-row 2xl:flex-wrap 2xl:justify-start 2xl:items-center xl:flex xl:flex-row xl:flex-wrap xl:justify-start xl:items-center lg:flex lg:flex-row lg:flex-wrap lg:justify-start lg:items-center md:flex md:flex-row md:flex-wrap md:justify-start md:items-center sm:flex sm:flex-row sm:flex-wrap sm:justify-start sm:items-center flex flex-row justify-start items-center 2xl:rounded-xl xl:rounded-md lg:rounded-sm md:rounded-sm sm:rounded-sm 2xl:mr-16 xl:mr-10 lg:mr-11 md:mr-5 sm:mr-5 mr-4 ml-0 pt-4 pb-4 md:shrink-1 sm:shrink-2 overflow-hidden bg-[#212529] rounded-xs mr-2 2xl:text-white xl:text-white lg:text-white md:text-white sm:text-white text-white" id="display-box">
      <RightOutlined /><TerminalGreet /><KeyValue /><div id="blink" className="blink 2xl:bg-white xl:bg-white lg:bg-white md:bg-white sm:bg-white bg-white 2xl:h-[35px] 2xl:w-[15px] 2xl:self-center xl:h-[30px] xl:w-[14px] xl:self-center lg:h-[26px] lg:w-[12px] lg:self-center md:h-[22px] md:w-[10px] md:self-center sm:h-[20px] sm:w-[8px] sm:self-center h-[18px] w-[6px] self-center"></div>
      </div><Retest />
      <WindowsLever />   
    </>
  )
}

export default Cards;