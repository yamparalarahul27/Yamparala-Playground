/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma artwork */
import { Greeting, Message, Panel, Panel2, Panel3, Prompt2, Response, Sidebar2, TopBar } from "./Shared";
export default function CalculatingPlan() {
  return (
    <div className="bg-gradient-to-b from-[#000509] overflow-clip relative rounded-[10px] size-full to-[#010101]">
      <Panel />
      <Panel2 />
      <Panel3 />
      <Message />
      <Greeting />
      <Response />
      <Prompt2 />
      <div className="absolute bg-black border border-[#4285f4] border-solid h-[35px] left-[370px] rounded-[100px] top-[559px] w-[259px]">
        <p className="[word-break:break-word] absolute font-medium leading-[14.338px] left-[41px] text-[#4285f4] text-[14px] top-[8px] whitespace-nowrap">
          I am Calculating The Best Plan
        </p>
        <div className="absolute bg-white content-stretch flex items-center justify-center left-[4px] p-[5.49px] rounded-[54.902px] size-[28px] top-[2px]">
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
            <div className="col-1 h-[15.735px] ml-[4.77px] mt-0 relative row-1 w-[13.59px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/telecom-ai/5433d1cfb6100335b0fe7745e41a6f678876205e.svg" />
            </div>
            <p className="[word-break:break-word] col-1 font-medium h-[9.333px] leading-[8.784px] ml-0 mt-[0.46px] relative row-1 text-[#1dc9ff] text-[10.98px] w-[10.431px]">
              ai
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-black border border-[#4285f4] border-solid content-stretch flex flex-col items-start justify-center left-[321px] pb-[24px] pt-[10px] px-[20px] rounded-[10px] top-[364px]">
        <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0">
          <div className="[word-break:break-word] flex flex-col font-medium h-[25px] justify-center leading-[0] relative shrink-0 text-[#4285f4] text-[14px] w-[236px]">
            <p className="leading-[33px]">Creating New Youth Segment Plan</p>
          </div>
          <div className="bg-black content-stretch flex h-[43px] items-center justify-center p-[10px] relative rounded-[10px] shrink-0">
            <p className="[word-break:break-word] font-medium leading-[0] relative shrink-0 text-[16px] text-white w-[332px] whitespace-pre-wrap">
              <span className="leading-[33px]">{`Segment  : `}</span>
              <span className="font-bold leading-[33px]">18 to 26 Years Old people</span>
            </p>
          </div>
          <div className="bg-[#151515] content-stretch flex items-start p-[10px] relative rounded-[10px] shrink-0 w-[531px]">
            <p className="[word-break:break-word] font-medium leading-[0] relative shrink-0 text-[#dedede] text-[16px] w-[393px] whitespace-pre-wrap">
              <span className="leading-[33px]">{`Revenue and uptake user package  : `}</span>
              <span className="font-normal leading-[33px]">{` `}</span>
              <span className="font-bold leading-[33px]">2 million USD</span>
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#2b2b2b] content-stretch flex items-center justify-center left-[312px] overflow-clip p-[10px] rounded-[100px] size-[51px] top-[307px]">
        <div className="h-[61.5px] relative rounded-[30.75px] shrink-0 w-[82px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30.75px] size-full" src="/telecom-ai/c878cc31159566273e7b10f697bcfb12fdd663d4.gif" />
        </div>
      </div>
      <div className="absolute bg-[#2b2b2b] content-stretch flex items-center justify-center left-[305px] overflow-clip p-[10px] rounded-[100px] size-[51px] top-[551px]">
        <div className="h-[61.5px] relative rounded-[30.75px] shrink-0 w-[82px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30.75px] size-full" src="/telecom-ai/c878cc31159566273e7b10f697bcfb12fdd663d4.gif" />
        </div>
      </div>
      <Sidebar2 />
      <TopBar />
      <div className="absolute bg-[#2aa2d5] h-[33px] left-[225px] rounded-[5px] top-[152px] w-[8px]" />
    </div>
  );
}
