/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function TripUpdates() {
  return (
    <div className="bg-white relative size-full">
      <div className="-translate-x-1/2 absolute bg-white bottom-0 content-stretch flex flex-col gap-[120px] h-[844px] items-center justify-end left-1/2 px-[16px] py-[40px] w-[390px]">
        <div className="content-stretch flex flex-col gap-[120px] items-center relative shrink-0 w-full">
          <div className="relative shrink-0 size-[190px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img draggable={false} data-zoom="off" alt="" className="absolute h-[465.26%] left-[-52.29%] max-w-none top-[-106.93%] w-[204.78%]" src="/uber/2511eef2a220293a00be8c9f87637cf4eca7a604.png" />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0 text-black w-full">
            <p className="font-medium leading-[24px] relative shrink-0 text-[18px] w-[259px]">
              Ride easy with real-time trip updates
            </p>
            <p className="font-normal leading-[20px] min-w-full relative shrink-0 text-[14px] w-[min-content]">
              Allow Uber push notifications to receive trip status, driver updates, and promotional offers. You can change this in settings at any time.
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center relative shrink-0 w-full">
          <div className="flex-none rotate-180 w-full">
            <div className="bg-[#111827] content-stretch flex gap-[10px] items-center justify-center px-[16px] py-[14px] relative rounded-[1px] w-full">
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none rotate-180">
                  <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative text-[#f9fafb] text-[18px] whitespace-nowrap">Next</p>
                </div>
              </div>
              <div className="-translate-y-1/2 absolute flex items-center justify-center left-[15px] size-[24px] top-1/2">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="relative size-[24px]">
                    <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/8540095954dba70715905141a2b5d13c07863180.svg" />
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
