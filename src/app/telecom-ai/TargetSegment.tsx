/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma artwork */
import { Greeting, Panel, Panel2, Panel3, Sidebar2, TopBar } from "./Shared";
export default function TargetSegment() {
  return (
    <div className="bg-gradient-to-b from-[#000509] overflow-clip relative rounded-[10px] size-full to-[#010101]">
      <Panel />
      <Panel2 />
      <Panel3 />
      <div className="absolute bg-[#010304] border border-[#4285f4] border-solid content-stretch flex flex-col items-start justify-center left-[317px] pb-[24px] pt-[10px] px-[20px] rounded-[10px] top-[199px] w-[793px]">
        <div className="[word-break:break-word] content-stretch flex flex-col items-start justify-center relative shrink-0">
          <div className="flex flex-col font-medium h-[25px] justify-center leading-[0] relative shrink-0 text-[#4285f4] text-[14px] w-[77px]">
            <p className="leading-[33px]">04</p>
          </div>
          <p className="font-semibold leading-[33px] relative shrink-0 text-[#f1f1f1] text-[16px] w-[750px]">{`My Analysis shows that the youth segment is the one which is important and a new plan with higher data speeds would be a good starting point as most of the country is on a holiday spree with Schools and colleges on Summer breaks. `}</p>
        </div>
      </div>
      <Greeting />
      <div className="absolute bg-[#010305] content-stretch flex flex-col items-start justify-center left-[283px] pb-[24px] pt-[10px] px-[20px] rounded-[10px] top-[510px]">
        <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-[717px]">
          <div className="[word-break:break-word] flex flex-col font-medium h-[25px] justify-center leading-[0] relative shrink-0 text-[#4285f4] text-[14px] w-[236px]">
            <p className="leading-[33px]">Creating New Youth Segment Plan</p>
          </div>
          <div className="bg-[#131313] content-stretch flex items-start p-[10px] relative rounded-[10px] shrink-0 w-[717px]">
            <p className="[word-break:break-word] font-medium leading-[0] relative shrink-0 text-[16px] text-white w-[905px]">
              <span className="leading-[33px]">Just t double check again - We want to focus on the</span>
              <span className="leading-[33px] text-[#b2318e]">{` youth segement`}</span>
              <span className="leading-[33px]">{` ?`}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#010305] content-stretch flex items-center justify-center left-[1014px] p-[10px] rounded-[10px] top-[422px] w-[96px]">
        <p className="[word-break:break-word] font-bold leading-[14.338px] relative shrink-0 text-[#4285f4] text-[14px] whitespace-nowrap">
          Yes
        </p>
      </div>
      <div data-prompt className="absolute bg-[#101010] border border-[#3265b8] border-solid content-stretch flex h-[55px] items-center justify-between left-[298px] px-[18px] py-[10px] rounded-[10px] top-[710px] w-[827px]">
        <div className="h-[20px] relative shrink-0 w-0">
          <div className="absolute inset-[-5%_-1px]">
            <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/telecom-ai/7d5d00c71dd1d0efd40083199be3cdf9ca7a5213.svg" />
          </div>
        </div>
        <div className="[word-break:break-word] flex flex-col font-medium h-[21px] justify-center leading-[0] relative shrink-0 text-[14px] text-white w-[698px]">
          <p className="leading-[20px]">Focus on the youth segement</p>
        </div>
        <div className="bg-black border border-[#4285f4] border-solid h-[35px] relative rounded-[10px] shrink-0 w-[70px]">
          <p className="[word-break:break-word] absolute font-medium leading-[14.338px] left-[14px] text-[#4285f4] text-[14px] top-[9px] whitespace-nowrap">
            Send
          </p>
        </div>
      </div>
      <div className="absolute bg-[#2b2b2b] content-stretch flex items-center justify-center left-[311px] overflow-clip p-[10px] rounded-[100px] size-[51px] top-[145px]">
        <div className="h-[61.5px] relative rounded-[30.75px] shrink-0 w-[82px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30.75px] size-full" src="/telecom-ai/c878cc31159566273e7b10f697bcfb12fdd663d4.gif" />
        </div>
      </div>
      <div className="absolute bg-[#2b2b2b] content-stretch flex items-center justify-center left-[305px] overflow-clip p-[10px] rounded-[100px] size-[51px] top-[466px]">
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
