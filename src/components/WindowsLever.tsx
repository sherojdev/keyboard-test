import WindowCard from "./WindowCard"

const Windowslever = () => {

    const cardElements = <WindowCard />
    return (
        <>
        <div className="container 2xl:h-[290px] 2xl:w-[1100px] xl:h-[258px] xl:w-[1000px] lg:h-[230px] lg:w-[800px] md:h-[160px] md:w-[448px] sm:h-[150px] sm:w-[420px] h-[140px] w-[340px] 2xl:flex 2xl:flex-row 2xl:flex-wrap xl:flex xl:flex-row xl:flex-wrap lg:flex lg:flex-row lg:flex-wrap md:flex md:flex-row md:flex-wrap sm:flex sm:flex-row sm:flex-wrap flex flex-row flex-wrap 2xl:gap-x-[1px] xl:gap-x-[1px] lg:gap-x-[2px] md:gap-x-[0px] sm:gap-x-[0px] gap-x-[1px]">
          {cardElements}
        </div>
        </>
    )
}

export default Windowslever ;