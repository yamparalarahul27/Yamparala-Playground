/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma artwork */
import { Greeting, Panel, Panel2, Panel3, Prompt, Sidebar3, TopBar } from "./Shared";
export default function AlarmReport() {
  return (
    <div className="bg-gradient-to-b from-[#000509] overflow-clip relative rounded-[10px] size-full to-[#010101]">
      <Panel />
      <div className="absolute bg-[#101010] border border-[#1984cc] border-solid content-stretch flex flex-col items-end justify-center left-[306px] pb-[24px] pt-[10px] px-[20px] rounded-[10px] top-[-75px]">
        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
          <div className="[word-break:break-word] flex flex-col font-medium h-[25px] justify-center leading-[0] relative shrink-0 text-[#4285f4] text-[14px] w-[77px]">
            <p className="leading-[33px]">01</p>
          </div>
          <div className="[word-break:break-word] font-semibold leading-[0] relative shrink-0 text-[#d3d3d3] text-[16px] w-[758px] whitespace-pre-wrap">
            <p className="leading-[33px] mb-0">{`Hey Chris -Let me give you Summary .  The network diagnostic were completed at 05:45 hours , `}</p>
            <p className="leading-[33px] mb-0">{`I observed  were 1 major alarm   and 3 minor alarms  in the network. `}</p>
            <p className="leading-[33px] mb-0">{`2 femtocells were reported down which I have restarted based on my  historical learnings , `}</p>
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
      <Greeting />
      <Prompt />
      <Panel2 />
      <Panel3 />
      <div className="absolute bg-[#101010] border border-[#4285f4] border-solid content-stretch flex flex-col items-end justify-center left-[319px] pb-[24px] pt-[10px] px-[20px] rounded-[10px] top-[327px]">
        <div className="[word-break:break-word] content-stretch flex flex-col items-start justify-center leading-[0] relative shrink-0 w-[733px]">
          <div className="flex flex-col font-medium h-[25px] justify-center relative shrink-0 text-[#4285f4] text-[14px] w-[77px]">
            <p className="leading-[33px]">02</p>
          </div>
          <div className="font-semibold relative shrink-0 text-[16px] text-shadow-[0px_4px_4px_#00000040] text-white w-[733px] whitespace-pre-wrap">
            <p className="mb-0">
              <span className="leading-[33px]">{`For the `}</span>
              <span className="leading-[33px] text-[#ffe3c7]">3 minor alarms</span>
              <span className="leading-[33px]">{` Trouble tickets have been also opened with `}</span>
              <span className="leading-[33px] text-[#f478ff]">Radio Vendor</span>
              <span className="leading-[33px]">{`   and  `}</span>
              <span className="leading-[33px] text-[#f478ff]">Core Vendor</span>
              <span className="leading-[33px]">{`  respectively `}</span>
            </p>
            <p className="mb-0">
              <span className="leading-[33px]">{`The ticket numbers are `}</span>
              <span className="leading-[33px] text-[#00e35b]">NOI 23456</span>
              <span className="leading-[33px]">{` and `}</span>
              <span className="leading-[33px] text-[#1984cc]">EIR34567</span>
            </p>
            <p className="leading-[33px]">{`Vendors have assigned priority as per our support contract and acknowledgment mail has been received `}</p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#101010] content-stretch flex items-center justify-center left-[1022px] p-[10px] rounded-[10px] top-[246px] w-[96px]">
        <p className="[word-break:break-word] font-bold leading-[14.338px] relative shrink-0 text-[#4285f4] text-[14px] whitespace-nowrap">
          Next
        </p>
      </div>
      <div className="absolute bg-[#101010] border border-[#4285f4] border-solid h-[35px] left-[369px] rounded-[100px] top-[649px] w-[200px]">
        <p className="[word-break:break-word] absolute font-medium leading-[14.338px] left-[21px] text-[#4285f4] text-[14px] top-[8px] whitespace-nowrap">
          Check for the Update
        </p>
      </div>
      <div className="absolute contents left-[319px] top-[649px]">
        <div className="absolute inset-[76.9%_76.52%_18.84%_21.1%]">
          <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/telecom-ai/393b2f9cceccf753d0ab0c3ec3e285b23c808b06.svg" />
        </div>
        <div className="absolute inset-[77.43%_76.72%_19.37%_21.3%]">
          <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/telecom-ai/a0ae10ecbf839567e9f91507ce5b707b1ec12f8c.svg" />
        </div>
        <p className="[word-break:break-word] absolute font-bold leading-[16.289px] left-[332.21px] text-[#4285f4] text-[15.905px] top-[657.81px] whitespace-nowrap">
          ?
        </p>
      </div>
      <div className="absolute bg-[#2b2b2b] content-stretch flex items-center justify-center left-[313px] overflow-clip p-[10px] rounded-[100px] size-[51px] top-[269px]">
        <div className="h-[61.5px] relative rounded-[30.75px] shrink-0 w-[82px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[30.75px] size-full" src="/telecom-ai/c878cc31159566273e7b10f697bcfb12fdd663d4.gif" />
        </div>
      </div>
      <Sidebar3 />
      <TopBar />
      <div className="absolute bg-[#2aa2d5] h-[33px] left-[225px] rounded-[5px] top-[152px] w-[8px]" />
    </div>
  );
}
