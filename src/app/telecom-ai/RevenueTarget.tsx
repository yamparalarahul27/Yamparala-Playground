/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma artwork */
import { Greeting, Message, Panel, Panel2, Panel3, Response, Sidebar2, TopBar } from "./Shared";
export default function RevenueTarget() {
  return (
    <div className="bg-gradient-to-b from-[#000509] overflow-clip relative rounded-[10px] size-full to-[#010101]">
      <Panel />
      <Panel2 />
      <Panel3 />
      <Message />
      <Greeting />
      <Response />
      <div data-prompt className="absolute bg-[#101010] border border-[#3265b8] border-solid content-stretch flex h-[55px] items-center justify-between left-[298px] px-[18px] py-[10px] rounded-[10px] top-[710px] w-[827px]">
        <div className="h-[20px] relative shrink-0 w-0">
          <div className="absolute inset-[-5%_-1px]">
            <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/telecom-ai/7d5d00c71dd1d0efd40083199be3cdf9ca7a5213.svg" />
          </div>
        </div>
        <div className="[word-break:break-word] flex flex-col font-medium h-[21px] justify-center leading-[0] relative shrink-0 text-[14px] text-white w-[698px]">
          <p className="leading-[20px]">2 Million USD</p>
        </div>
        <div className="bg-black border border-[#4285f4] border-solid h-[35px] relative rounded-[10px] shrink-0 w-[70px]">
          <p className="[word-break:break-word] absolute font-medium leading-[14.338px] left-[14px] text-[#4285f4] text-[14px] top-[9px] whitespace-nowrap">
            Send
          </p>
        </div>
      </div>
      <div className="absolute bg-black content-stretch flex flex-col items-start justify-center left-[319px] pb-[24px] pt-[10px] px-[20px] rounded-[10px] top-[357px]">
        <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0">
          <div className="[word-break:break-word] flex flex-col font-medium h-[25px] justify-center leading-[0] relative shrink-0 text-[#4285f4] text-[14px] w-[236px]">
            <p className="leading-[33px]">Creating New Youth Segment Plan</p>
          </div>
          <div className="bg-black content-stretch flex h-[43px] items-center justify-center p-[10px] relative rounded-[10px] shrink-0">
            <p className="[word-break:break-word] font-medium leading-[0] relative shrink-0 text-[16px] text-white w-[332px] whitespace-pre-wrap">
              <span className="leading-[33px]">{`Segment  : `}</span>
              <span className="font-bold leading-[33px]">18 to 26 Years Old people</span>
              <span className="leading-[33px]">{` `}</span>
            </p>
          </div>
          <div className="bg-[#1b1a1a] content-stretch flex items-start p-[10px] relative rounded-[10px] shrink-0 w-[609px]">
            <p className="[word-break:break-word] font-medium leading-[33px] relative shrink-0 text-[18px] text-white w-[905px] whitespace-pre-wrap">{`How much revenue and uptake you want to target  of the package ?`}</p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#2b2b2b] content-stretch flex items-center justify-center left-[325px] overflow-clip p-[10px] rounded-[100px] size-[51px] top-[312px]">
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
