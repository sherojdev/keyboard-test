import { Layout, Collapse } from "antd";
import type { CollapseProps} from "antd";

const { Footer } = Layout;

const faq1: string = `
  Keyboard-Test is a free online tool that lets you check whether every key on your keyboard works. Press a key and it lights up on the on-screen keyboard.
`;

const faq2: string = `
  Just press any key. The matching key on the screen changes color, so you can see it was registered. Go through all the keys one by one to find any that don’t respond.
`;

const faq3: string = `
No. It runs in your browser, with no download, no account and no sign-up.
`;

const faq4: string = `
No. Key presses are only detected in your browser to light up the keys. Nothing is sent to a server or saved.
`;

const faq5: string = `
Press it a few more times, then clean around the key with compressed air. Check for dust or debris, and try the keyboard on another computer. If it still fails, the switch may be faulty or the key may need replacing.
`;

const faq6: string = `
Yes. Use the Windows layout on the home page and the Apple layout from the Apple tab. Keys such as ⌘, option and control are included.
`;

const faq7: string = `
  Yes. Any keyboard that your browser can read will work, whether it is wired, wireless, mechanical or built into a laptop.
`;

const faq8: string = `
Some keys are handled by the operating system or by keyboard firmware before the browser sees them. Fn usually never reaches the browser, and shortcuts like Win or Print Screen may be intercepted by the OS.
`;

const faq9: string = `
Ghosting is when a keyboard fails to register some keys pressed at the same time. Hold several keys together, for example W + A + Space, and see whether all of them light up. If one doesn’t, your keyboard may have limited key rollover.
`;

const faq10: string = `
It is made for physical keyboards. On a phone or tablet you can use it with a connected Bluetooth or USB keyboard.
`;

const faq11: string = `
Chrome, Edge, Firefox, Safari and other modern browsers.
`;

const faq12: string = `
 Yes, it is completely free.
`;

const faqitems: CollapseProps["items"] = [
  {
    key: "1",
    label: "What is Keyboard-Test?",
    children: <p>{faq1}</p>,
  },
  {
    key: "2",
    label: "How do I test my keyboard?",
    children: <p>{faq2}</p>,
  },
  {
    key: "3",
    label: "Do I need to install anything or sign up?",
    children: <p>{faq3}</p>,
  },
  {
    key: "4",
    label: "Is my typing recorded or stored??",
    children: <p>{faq4}</p>,
  },
  {
    key: "5",
    label: "What should I do if a key doesn’t light up?",
    children: <p>{faq5}</p>,
  },
  {
    key: "6",
    label: "Does it work for both Windows and Mac keyboards?",
    children: <p>{faq6}</p>,
  },
  {
    key: "7",
    label:
      "Can I test laptop keyboards, mechanical keyboards and external keyboards?",
    children: <p>{faq7}</p>,
  },
  {
    key: "8",
    label:
      "Why does a key not show up, such as Fn, Print Screen or the Windows key?",
    children: <p>{faq8}</p>,
  },
  {
    key: "9",
    label: "What is ghosting, and can this tool detect it?",
    children: <p>{faq9}</p>,
  },
  {
    key: "10",
    label: "Does it work on mobile or tablets?",
    children: <p>{faq10}</p>,
  },
  {
    key: "11",
    label: "Which browsers are supported?",
    children: <p>{faq11}</p>,
  },
  {
    key: "12",
    label: "Is it free?",
    children: <p>{faq12}</p>,
  },
];

const MacFooter = () => {

     const currentYear = new Date().getFullYear();

     const onChange = (key: string | string[]) => {
         console.log(key);
     };

    return(
        <> 
          <div className="2xl:flex 2xl:flex-wrap 2xl:justify-center xl:flex xl:flex-wrap xl:justify-center lg:flex lg:flex-wrap lg:justify-center md:flex md:flex-wrap md:justify-center sm:flex sm:flex-wrap sm:justify-center flex flex-wrap flex-col justify-start 2xl:h-[1000px] 2xl:w-full 2xl:pr-0 xl:h-[900px] xl:w-full lg:h-[800px] lg:w-full md:h-[680px] md:w-full sm:h-[360px] sm:w-full h-[500px] w-full 2xl:p-2 xl:p-1 lg:p-2 md:p-0 sm:p-2 p-0 2xl:m-1 xl:m-1 lg:m-1 md:p-1 sm:m-1 m-1">
            <div className="2xl:h-[2px] 2xl:w-full xl:h-[2px] xl:w-full lg:h-[2px] lg:w-full md:h-[2px] md:w-full sm:h-[2px] sm:w-full h-[2px] w-full 2xl:mt-8 xl:m-4 lg:m-4 md:m-4 sm:m-4 m-4"><div className="2xl:h-[3px] 2xl:w-[90vw] 2xl:bg-[linear-gradient(135deg,#E3A8E1,#EDA1E4,#E697E6)] 2xl:place-self-center xl:h-[3px] xl:w-[84vw] xl:bg-[linear-gradient(135deg,#adc9d2,#aab8ca,#b5d3cf)] xl:place-self-center lg:h-[3px] lg:w-[70vw] lg:bg-[linear-gradient(135deg,#E3A8E1,#EDA1E4,#E697E6)] lg:place-self-center md:h-[3px] md:w-[66vw] md:bg-[linear-gradient(135deg,#E3A8E1,#EDA1E4,#E697E6)] md:place-self-center sm:h-[3px] sm:w-[50vw] sm:bg-[linear-gradient(135deg,#E3A8E1,#EDA1E4,#E697E6)] sm:place-self-center h-[3px] w-[90vw] bg-[linear-gradient(135deg,#E3A8E1,#EDA1E4,#E697E6)] place-self-center"></div></div>
              <Footer className="base 2xl:flex 2xl:flex-wrap 2xl:justify-center xl:content-center xl:flex xl:flex-wrap xl:justify-center xl:content-center lg:flex lg:flex-wrap lg:justify-center lg:content-center md:flex md:flex-wrap md:justify-center md:content-center sm:flex sm:flex-wrap sm:justify-center sm:content-center flex flex-wrap justify-center content-center 2xl:h-[800px] 2xl:w-[1500px] 2xl:pr-0 xl:h-[800px] xl:w-[1200px] lg:h-[700px] lg:w-[880px] md:h-[660px] md:w-[600px] sm:h-[360px] sm:w-[500px] h-[500px] w-[340px] 2xl:m-4 xl:m-4 lg:m-4 md:m-4 sm:m-4 m-4">
                <div className="flex 2xl:w-full xl:w-full lg:w-full md:w-full sm:w-full w-full 2xl:m-4 xl:m-3 lg:m-3 md:m-2 sm:m-2 m-1 2xl:p-1 xl:p-1 lg:p-1 md:p-1 sm:p-1 p-1 flex-row font-bold 2xl:flex 2xl:flex-row 2xl:font-bold xl:flex xl:flex-row xl:font-bold lg:flex lg:flex-row lg:font-bold md:flex md:flex-row md:flex-bold sm:flex sm:flex-row sm:flex-bold flex flex-row flex-bold">
                  <p className=" 2xl:text-[46px] xl:text-[38px] lg:text-[36px] md:text-[26px] sm:text-[20px] text-[18px] 2xl:text-[#0f0f0f] xl:text-[#0f0f0f] lg:text-[#0f0f0f] md:text-[#0f0f0f] sm:text-[#0f0f0f] text-[#0f0f0f] 2xl:subpixel-antialiased xl:subpixel-antialiased lg:subpixel-antialiased md:subpixel-antialiased sm:subpixel-antialiased antialiased 2xl:cursor-default xl:cursor-default lg:cursor-default md:cursor-default cursor-default 2xl:pl-4 xl:p-0 lg:p-0">Frequently Asked Questions</p>
                </div>
                <Collapse
                  className="faq rounded-md 2xl:h-[700px] 2xl:w-[1400px] h-[340px] w-[360px] sm:h-[360px] sm:w-[490px] sm:overflow-auto sm:scroll-smooth sm:scrollbar-thumb-transparent md:h-[480px] md:w-[650px] md:overflow-auto md:scroll-smooth md:scrollbar-thumb-transparent lg:h-[600px] lg:w-[1000px] lg:overflow-auto lg:scroll-smooth lg:scrollbar-thumb-transparent xl:h-[700px] xl:w-[1190px] xl:overflow-auto xl:scroll-smooth xl:scrollbar-thumb-transparent overflow-auto scroll-smooth scrollbar-thumb-transparent"
                  items={faqitems}
                  defaultActiveKey={["1"]}
                  onChange={onChange}
                />
              </Footer>
          </div>
          <p className="2xl:text-[18px] xl:text-[16px] lg:text-[14px] md:text-[12px] sm:text-[10px] text-[8px] 2xl:text-center xl:text-center lg:text-center md:text-center sm:text-center text-center 2xl:text-[#03104f] xl:text-[#03104f] lg:text-[#03104f] md:text-[#03104f] sm:text-[#03104f] text-[#101013] 2xl:mt-2 2xl:mb-0 xl:mt-2 xl:mb-0 lg:mt-1 lg:mb-0 md:mt-1 md:mb-0 sm:mt-2 sm:mb-01 mb-0 mt-1 2xl:p-1 xl:p-1 lg:p-1 md:p-1 sm:p-1 p-1 2xl:subpixel-antialiased xl:subpixel-antialiased lg:subpixel-antialiased md:subpixel-antialiased sm:subpixel-antialiased antialiased 2xl:cursor-default xl:cursor-default 2xl:cursor-default xl:cursor-default lg:cursor-default md-cursor-default sm:cursor-default cursor-default 2xl:shadow-[0_0_0_3px_#c383bd] xl:shadow-[0_0_0_3px_#c383bd] lg:shadow-[0_0_0_3px_#c383bd] md:shadow-[0_0_0_3px_#c383bd] sm:shadow-[0_0_0_3px_#c383bd] shadow-[0_0_0_3px_#c383bd] 2xl:bg-[linear-gradient(90deg,rgba(255, 227, 242, 1) 6%, rgba(255, 224, 243, 1) 50%, rgba(255, 230, 242, 1) 100%);] xl:bg-[linear-gradient(90deg,rgba(255, 227, 242, 1) 6%, rgba(255, 224, 243, 1) 50%, rgba(255, 230, 242, 1) 100%)] lg:bg-[linear-gradient(90deg,rgba(255, 227, 242, 1) 6%, rgba(255, 224, 243, 1) 50%, rgba(255, 230, 242, 1) 100%)] md:bg-[linear-gradient(90deg,rgba(255, 227, 242, 1) 6%, rgba(255, 224, 243, 1) 50%, rgba(255, 230, 242, 1) 100%)] sm:bg-[linear-gradient(90deg,rgba(255, 227, 242, 1) 6%, rgba(255, 224, 243, 1) 50%, rgba(255, 230, 242, 1) 100%)] bg-[linear-gradient(90deg,rgba(255, 227, 242, 1) 6%, rgba(255, 224, 243, 1) 50%, rgba(255, 230, 242, 1) 100%)] 2xl:font-[JetBrains-Mono] xl:font-[JetBrains-Mono] lg:font-[JetBrains-Mono] md:font-[JetBrains-Mono] sm:font-[JetBrains-Mono] font-[JetBrains-Mono] 2xl:font-extrabold 2xl:font-extrabold xl:font-extrabold lg:font-extrabold md:font-extrabold sm:font-extrabold font-extrabold">Keyboard-Test ©{currentYear}</p>
        </>
    )
}

export default MacFooter ;

