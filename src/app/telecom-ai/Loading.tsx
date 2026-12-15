/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma artwork */
import { Panel, Sidebar, TopBar } from "./Shared";
export default function Loading() {
  return (
    <div className="bg-gradient-to-b from-[#000509] overflow-clip relative rounded-[10px] size-full to-[#010101]">
      <Panel />
      <div className="absolute bg-black border border-[#12cefc] border-solid h-[662px] left-[281px] overflow-clip rounded-[10px] shadow-[0px_0px_4px_0px_#00000040] top-[127px] w-[1159px]">
        <div className="-translate-x-1/2 absolute h-[728px] left-[calc(50%-0.17px)] top-[-67px] w-[970.667px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/telecom-ai/c878cc31159566273e7b10f697bcfb12fdd663d4.gif" />
        </div>
        <div className="absolute h-[33px] left-[19px] top-[219px] w-[355px]" />
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-semibold h-[76px] leading-[33px] left-[calc(50%+33px)] text-[20px] text-center text-white top-[584px] w-[575px]">
          Your Telco AI assistant is Loading and Setting Up things.......
        </p>
      </div>
      <div className="absolute bg-[#12cefc] border border-[#4285f4] border-solid content-stretch flex items-center justify-center left-[1440px] p-[10px] rounded-[100px] size-[47px] top-[771px]">
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
          <div className="col-1 h-[28.661px] ml-[8.69px] mt-0 relative row-1 w-[24.753px]">
            <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/telecom-ai/c0fe06bfe23fa80175a697a992106bfebe6c8883.svg" />
          </div>
          <p className="[word-break:break-word] col-1 font-medium h-[17px] leading-[16px] ml-0 mt-[0.83px] relative row-1 text-[20px] text-black w-[19px]">
            ai
          </p>
        </div>
      </div>
      <Sidebar />
      <TopBar />
      <div className="absolute bg-[#2aa2d5] h-[33px] left-[225px] rounded-[5px] top-[111px] w-[8px]" />
    </div>
  );
}
