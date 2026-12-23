import { Layout } from "antd";
import Cards from "./WindowsKeyboard";

const { Content } = Layout;

const WindowsContent = () => {
    return(
    <>
        <Content className="workspace 2xl:flex 2xl:flex-wrap 2xl:p-2 2xl:m-2 2xl:justify-center 2xl:content-center xl:flex xl:flex-wrap xl:p-2 xl:m-2 xl:justify-center xl:content-center lg:flex lg:flex-wrap lg:p-2 lg:m-2 lg:justify-center lg:content-center md:flex md:flex-wrap md:p-2 md:m-2 md:justify-center md:content-center sm:flex sm:flex-wrap sm:p-2 sm:m-2 sm:justify-center sm:content-center flex flex-wrap p-2 m-0 justify-center content-center">
             <div className="rounded-xl inner-workspace 2xl:mt-4 xl:mt-4 lg:mt-3 md:mt-3 sm:mt-3 mt-3 h-[180px] w-[340px] 2xl:h-[450px] 2xl:w-[1120px] xl:h-[400px] xl:w-[1020px] lg:h-[340px] lg:w-[838px] md:h-[210px] md:w-[468px] sm:h-[220px] sm:w-[450px] 2xl:flex 2xl:flex-wrap 2xl:flex-row xl:flex xl:flex-wrap xl:flex-row lg:flex lg:flex-wrap lg:flex-row md:flex md:flex-wrap md:flex-row sm:flex sm:flex-wrap sm:flex-row flex flex-wrap flex-row 2xl:shadow-xl 2xl:shadow-slate-900/50 xl:shadow-xl xl:shadow-slate-900/50 lg:shadow-xl lg:shadow-slate-900/50 md:shadow-xl md:shadow-slate-900/50 sm:shadow-xl sm:shadow-slate-900/50 shadow-xl shadow-slate-900/50"> 
                <Cards />
             </div>
        </Content>
    </>
    )
}

export default WindowsContent;

