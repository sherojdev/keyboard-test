import MacCard from "./MacCard"

const cardElements = <MacCard />

const MacLever = () => {
     return (
        <>
        <div className="container-mac 2xl:h-[230px] 2xl:w-[780px] xl:h-[210px] xl:w-[750px] lg:h-[170px] lg:w-[650px] md:h-[120px] md:w-[440px] sm:h-[150px] sm:w-[400px] h-[106px] w-[320px] 2xl:flex 2xl:flex-row 2xl:flex-wrap xl:flex xl:flex-row xl:flex-wrap lg:flex lg:flex-row lg:flex-wrap md:flex md:flex-row md:flex-wrap sm:flex sm:flex-row sm:flex-wrap flex flex-row flex-wrap 2xl:gap-x-[1px] xl:gap-x-[0px] lg:gap-x-[2px] md:gap-x-[0px] sm:gap-x-[0px] gap-x-[0px]">
         {cardElements}
        </div>
        </>
    )
}

export default MacLever ;