import "../Mac.css";

import {
  RightOutlined,
} from "@ant-design/icons";

import KeyValue from "./KeyValue"
import TerminalGreet from "./TerminalGreet"
import Retest from "./Retest"
import Lever from "./MacLever"

import useNewStyle from "../hooks/useStyle";
import useStyleMacRepeat from "../hooks/useStyleMacRepeat";
import RetestLever  from "../hooks/useReTest";
import Blink from "../hooks/useTerminalBlink";


export default function Cards() {

  useNewStyle() ;
  RetestLever() ;
  Blink();
  useStyleMacRepeat();
 
  return (
    <>
      <div className="container-animation 2xl:mb-2 xl:mb-3 lg:mb-2 md:mb-1 sm:mb-[1px] mb-[6px] h-[30px] w-[260px] xl:h-[90px] xl:w-[622px] 2xl:h-[100px] 2xl:w-[625px] lg:h-[75px] lg:w-[528px] md:h-[50px] md:w-[355px] sm:h-[52px] sm:w-[380px] 2xl:flex 2xl:flex-row 2xl:flex-wrap 2xl:justify-start 2xl:items-center xl:flex xl:flex-row xl:flex-wrap xl:justify-start xl:items-center lg:flex lg:flex-row lg:flex-wrap lg:justify-start lg:items-center md:flex md:flex-row md:flex-wrap md:justify-start md:items-center sm:flex sm:flex-row sm:flex-wrap sm:justify-start sm:items-center flex flex-row flex-wrap justify-start items-center 2xl:rounded-xl xl:rounded-md lg:rounded-sm md:rounded-sm sm:rounded-sm 2xl:mr-8 xl:mr-10 lg:mr-11 md:mr-6 sm:mr-5 mr-4 ml-0 p-2 md:shrink-1 sm:shrink-2 overflow-hidden text-black bg-[#212529] rounded-xs mr-2 2xl:text-[#3dda09] xl:text-[#3dda09] lg:text-[#3dda09] md:text-[#3dda09] sm:text-[#3dda09] text-[#3dda09]" id="display-box-mac">
      <RightOutlined /><TerminalGreet /><KeyValue /><div className="blink 2xl:bg-white xl:bg-white lg:bg-white md:bg-white sm:bg-white bg-white 2xl:h-[35px] 2xl:w-[20px] 2xl:self-center xl:h-[30px] xl:w-[18px] xl:self-center lg:h-[28px] lg:w-[16px] lg:self-center md:h-[26px] md:w-[14px] md:self-center sm:h-[24px] sm:w-[12px] sm:self-center h-[22px] w-[10px] self-center"></div>
      </div><Retest /><Lever />
    </>
  );
}
