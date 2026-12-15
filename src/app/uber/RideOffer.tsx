/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function RideOffer() {
  return (
    <div className="bg-white relative size-full">
      <div className="-translate-x-1/2 absolute h-[844px] left-[calc(50%-0.37px)] top-0 w-[469.257px]">
        <img draggable={false} data-zoom="off" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/uber/3a862ec08c99d1aaf8c55292bb0a69de4a967f3e.png" />
      </div>
      <div className="absolute bottom-0 content-stretch flex flex-col items-center left-0 p-[16px] w-[390px]">
        <div className="bg-white content-stretch flex flex-col gap-[16px] items-center justify-center py-[16px] relative rounded-[12px] shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[12px] items-center justify-center px-[16px] relative shrink-0 w-full">
            <div className="bg-[#111827] content-stretch flex gap-[6px] items-center justify-center px-[12px] py-[8px] relative rounded-[32px] shrink-0">
              <div className="relative shrink-0 size-[16px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/4294baf8614673226d4dd1ab1dc9a6a92c4898c6.svg" />
              </div>
              <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
                UberX
              </p>
            </div>
            <p className="[word-break:break-word] font-medium leading-[44px] not-italic relative shrink-0 text-[36px] text-black whitespace-nowrap">
              $9.86
            </p>
            <div className="content-stretch flex gap-[2px] items-center relative shrink-0">
              <div className="relative shrink-0 size-[14px]">
                <div className="absolute inset-[0_2.45%_9.55%_2.45%]">
                  <img draggable={false} data-zoom="off" alt="" className="block max-w-none size-full" src="/uber/456cd5ab7588a99ab23c8cd488678cab0ca6d451.svg" />
                </div>
              </div>
              <p className="[word-break:break-word] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap">
                4.98
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-center px-[16px] relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0">
              <div className="relative shrink-0 size-[16px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/7cc96d437f01619501efba925c07c8ec638299c3.svg" />
              </div>
              <div className="h-[29.5px] relative shrink-0 w-0">
                <div className="absolute inset-[-1.69%_-0.5px]">
                  <img draggable={false} data-zoom="off" alt="" className="block max-w-none size-full" src="/uber/46be1ee7e7a73c5e1bd92e3461f054bb1b541299.svg" />
                </div>
              </div>
              <div className="bg-[#1f2937] content-stretch flex items-center justify-center p-[4px] relative rounded-[32px] shrink-0 size-[16px]">
                <div className="bg-white relative shrink-0 size-[4px]" />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[24px] items-start justify-center leading-[20px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">
              <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
                <p className="relative shrink-0">
                  6 mins (1.8 mi) away
                </p>
                <p className="relative shrink-0">{`Pascal Ave N&N Terrace Dr, Roseville`}</p>
              </div>
              <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
                <p className="relative shrink-0">
                  7 mins (1.85 mi) trip
                </p>
                <p className="relative shrink-0">
                  Country B Rd W, Roseville
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
