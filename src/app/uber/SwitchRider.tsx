/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function SwitchRider() {
  return (
    <div className="bg-[#d1d5db] relative size-full">
      <div className="-translate-x-1/2 absolute bg-white content-stretch drop-shadow-[0px_4px_4px_#00000024] flex flex-col gap-[18px] items-center justify-center left-1/2 px-[16px] py-[18px] top-[40px] w-[390px]">
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
          <div className="relative shrink-0 size-[25px]">
            <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/6d76463819381728dc6acf2c98016d5f66ed618c.svg" />
          </div>
          <p className="[word-break:break-word] font-medium leading-[22px] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap">
            Switch Rider
          </p>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]">
            <div className="-rotate-90 flex-none">
              <div className="relative size-[16px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/53f435aaf7051c19886f8b4e1a95e9f2f022e7da.svg" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex items-center justify-center left-[19.5px] size-[19px] top-[21px]">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[19px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/6ed549331bbff0212c0fc61d132d65e5804e164c.svg" />
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full">
          <div className="relative shrink-0 size-[25px]">
            <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/6d76463819381728dc6acf2c98016d5f66ed618c.svg" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[25px] items-start min-w-px relative">
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
              <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[#4b5563] text-[16px] whitespace-nowrap">
                Me
              </p>
              <div className="bg-white h-[24px] overflow-clip relative rounded-[400px] shrink-0 w-[26px]">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute border border-[#1f2937] border-solid left-1/2 rounded-[18px] size-[18px] top-1/2" />
                <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#1f2937] left-1/2 rounded-[18px] size-[12px] top-1/2" />
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-0.5px_0]">
                <img draggable={false} data-zoom="off" alt="" className="block max-w-none size-full" src="/uber/c9ebaf9b0437760fad88a0a892434dfc39d11810.svg" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full">
          <div className="overflow-clip relative shrink-0 size-[24px]">
            <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/a050fd4be70b2c61d36e985b4a854dbde3a7277c.svg" />
            <div className="absolute inset-[16.67%_4.17%]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/1b752204c2cb4979fe29b922dce2e699ee1626eb.svg" />
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative">
            <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[#4b5563] text-[16px] whitespace-nowrap">
              Add a rider
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
