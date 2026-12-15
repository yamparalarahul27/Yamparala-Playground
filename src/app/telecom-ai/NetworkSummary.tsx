/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma artwork */
import { Panel, Panel2, Panel3, Prompt, Sidebar2, TopBar } from "./Shared";
export default function NetworkSummary() {
  return (
    <div className="bg-gradient-to-b from-[#000509] overflow-clip relative rounded-[10px] size-full to-[#010101]">
      <Panel />
      <div className="absolute bg-black content-stretch flex items-center justify-between left-[242px] px-[60px] py-[24px] top-[117px] w-[891px]">
        <div className="content-stretch flex gap-[20px] items-center relative shrink-0">
          <div className="bg-[#2b2b2b] content-stretch flex items-center justify-center overflow-clip p-[10px] relative rounded-[100px] shrink-0 size-[51px]">
            <div className="h-[61.5px] relative rounded-[30.75px] shrink-0 w-[82px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30.75px] size-full" src="/telecom-ai/c878cc31159566273e7b10f697bcfb12fdd663d4.gif" />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 text-white">
            <p className="font-semibold leading-[normal] relative shrink-0 text-[24px] whitespace-nowrap">{`Hi Chris, `}</p>
            <div className="flex flex-col font-normal h-[14px] justify-center leading-[0] relative shrink-0 text-[14px] w-[508px]">
              <p className="leading-[normal] whitespace-pre-wrap">{`I have gathered some useful info for you.  from the last time you logged in`}</p>
            </div>
          </div>
        </div>
        <div className="border border-[#0098ff] border-solid content-stretch flex items-center justify-center p-[10px] relative rounded-[10px] shrink-0 w-[96px]">
          <p className="[word-break:break-word] font-bold leading-[14.338px] relative shrink-0 text-[#4285f4] text-[14px] whitespace-nowrap">
            Feedback
          </p>
        </div>
      </div>
      <div className="absolute bg-[#101010] border border-[#1984cc] border-solid content-stretch flex flex-col items-end justify-center left-[306px] pb-[24px] pt-[10px] px-[20px] rounded-[10px] top-[235px]">
        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
          <div className="[word-break:break-word] flex flex-col font-medium h-[25px] justify-center leading-[0] relative shrink-0 text-[#4285f4] text-[14px] w-[77px]">
            <p className="leading-[33px]">01</p>
          </div>
          <div className="[word-break:break-word] font-semibold leading-[0] relative shrink-0 text-[#d3d3d3] text-[16px] text-shadow-[0px_4px_4px_#00000040] w-[758px] whitespace-pre-wrap">
            <p className="mb-0">
              <span className="leading-[33px]">{` Let us start with a  Summary .  The network diagnostic were completed at `}</span>
              <span className="[word-break:break-word] font-[774] leading-[33px] text-[#f478ff]">05:45 hours</span>
              <span className="leading-[33px]">{` , `}</span>
            </p>
            <p className="mb-0">
              <span className="leading-[33px]">{`I observed  were `}</span>
              <span className="leading-[33px] text-[#e52f2f]">1 major alarm</span>
              <span className="leading-[33px]">{`   and `}</span>
              <span className="leading-[33px] text-[#ffe3c7]">3 minor alarms</span>
              <span className="leading-[33px]">{`  in the network. `}</span>
            </p>
            <p className="mb-0">
              <span className="leading-[33px] text-[#c0ffd9]">Two (02) Femtocells</span>
              <span className="leading-[33px]">{` were reported down which I have restarted based on my  historical learnings , `}</span>
            </p>
            <p className="leading-[33px] mb-0">​</p>
            <p className="leading-[33px]">{`Want to `}</p>
          </div>
          <div className="bg-[#101010] border border-[#4285f4] border-solid content-stretch flex items-center justify-center p-[10px] relative rounded-[100px] shrink-0 w-[195px]">
            <p className="[word-break:break-word] font-medium leading-[14.338px] relative shrink-0 text-[#4285f4] text-[14px] whitespace-nowrap">
              See Detailed Report
            </p>
          </div>
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
            <div className="col-1 ml-0 mt-0 relative row-1 size-[36px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/telecom-ai/393b2f9cceccf753d0ab0c3ec3e285b23c808b06.svg" />
            </div>
            <div className="col-1 h-[27px] ml-[3px] mt-[4.5px] relative row-1 w-[30px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/telecom-ai/a0ae10ecbf839567e9f91507ce5b707b1ec12f8c.svg" />
            </div>
            <p className="[word-break:break-word] col-1 font-bold leading-[16.289px] ml-[13.21px] mt-[8.81px] relative row-1 text-[#4285f4] text-[15.905px] whitespace-nowrap">
              ?
            </p>
          </div>
        </div>
      </div>
      <Prompt />
      <div className="absolute bg-[#101010] content-stretch flex items-center justify-center left-[1008px] p-[10px] rounded-[10px] top-[590px] w-[96px]">
        <p className="[word-break:break-word] font-bold leading-[14.338px] relative shrink-0 text-[#4285f4] text-[14px] whitespace-nowrap">
          Next
        </p>
      </div>
      <Panel2 />
      <Panel3 />
      <Sidebar2 />
      <TopBar />
      <div className="absolute bg-[#2aa2d5] h-[33px] left-[225px] rounded-[5px] top-[152px] w-[8px]" />
    </div>
  );
}
