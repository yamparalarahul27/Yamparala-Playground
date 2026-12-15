/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function Terms() {
  return (
    <div className="bg-white relative size-full">
      <div className="-translate-x-1/2 absolute bg-white bottom-0 content-stretch flex flex-col h-[844px] items-center justify-between left-1/2 px-[16px] py-[64px] w-[390px]">
        <div className="content-stretch flex flex-col gap-[12px] items-start justify-center relative shrink-0 w-full">
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
            <div className="mr-[-5px] relative shrink-0 size-[104px]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img draggable={false} data-zoom="off" alt="" className="absolute h-[850%] left-[-0.73%] max-w-none top-[-87.58%] w-[374.12%]" src="/uber/c7d433b337b5427558a087153603e03f0272ed81.png" />
              </div>
            </div>
            <p className="[word-break:break-word] font-medium leading-[40px] not-italic relative shrink-0 text-[24px] text-black w-[259px]">{`Accept Uber’s Terms & Review Privacy Notice`}</p>
          </div>
          <p className="[word-break:break-word] font-normal leading-[0] not-italic relative shrink-0 text-[14px] text-black w-full">
            <span className="leading-[20px]">{`By selecting “I Agree” below, I have reviewed and agree to the `}</span>
            <span className="leading-[20px] text-[#1d7afc]">Terms of Use</span>
            <span className="leading-[20px]">{` and acknowledge the `}</span>
            <span className="leading-[20px] text-[#1d7afc]">Privacy Notice.</span>
            <span className="leading-[20px]">{` I am at least 18 years of age.`}</span>
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-center justify-end relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0 w-full">
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-0.5px_0]">
                <img draggable={false} data-zoom="off" alt="" className="block max-w-none size-full" src="/uber/c20bf50f00806f30a8117b8beb41454f2b878a75.svg" />
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <p className="[word-break:break-word] flex-[1_0_0] font-medium leading-[22px] min-w-px not-italic relative text-[14px] text-black">
                I Agree
              </p>
              <div className="relative shrink-0 size-[40px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/6f0ebdf3f5ff6dab8e17d975f4b8b3cc9d892479.svg" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
            <div className="bg-[#f3f4f6] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[58px] shrink-0 size-[54px]">
              <div className="flex items-center justify-center relative shrink-0">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="relative size-[24px]">
                    <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/b7c3d5c8b4cc65ae86aa459be6439c76ee4f3621.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center relative shrink-0">
              <div className="flex-none rotate-180">
                <div className="bg-[#111827] content-stretch flex gap-[10px] items-center justify-center px-[16px] py-[14px] relative rounded-[58px]">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="relative size-[24px]">
                        <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/32878a642eec2b04a9151fad123724201cfc9b15.svg" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="flex-none rotate-180">
                      <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative text-[#f9fafb] text-[18px] whitespace-nowrap">Next</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
