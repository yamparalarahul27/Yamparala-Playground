/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function RateRider() {
  return (
    <div className="bg-white relative size-full">
      <div className="-translate-x-1/2 absolute h-[844px] left-[calc(50%-0.37px)] top-0 w-[469.257px]">
        <img draggable={false} data-zoom="off" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/uber/3a862ec08c99d1aaf8c55292bb0a69de4a967f3e.png" />
      </div>
      <div className="absolute bg-[#00000066] h-[844px] left-0 top-0 w-[390px]" />
      <div className="absolute bottom-0 content-stretch flex flex-col items-center left-0 p-[16px] w-[390px]">
        <div className="bg-white content-stretch flex flex-col gap-[16px] items-center justify-center py-[16px] relative rounded-[12px] shrink-0 w-full">
          <p className="[word-break:break-word] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">
            How was your rider?
          </p>
          <div className="content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0">
            <p className="[word-break:break-word] font-medium leading-[40px] not-italic relative shrink-0 text-[32px] text-black whitespace-nowrap">
              Shareena
            </p>
            <div className="h-[28px] relative shrink-0 w-[188px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/7ce9d50eca95dbae7cc5ddd0da12933b8ab827fd.svg" />
            </div>
          </div>
          <p className="[word-break:break-word] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">
            Was your rider wearing a seatbelt?
          </p>
          <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0">
            <div className="flex items-center justify-center relative shrink-0">
              <div className="flex-none rotate-180">
                <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center px-[16px] py-[6px] relative rounded-[58px]">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="flex-none rotate-180">
                      <p className="[word-break:break-word] font-medium leading-[16px] not-italic relative text-[#6b7280] text-[16px] whitespace-nowrap">Yes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center relative shrink-0">
              <div className="flex-none rotate-180">
                <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center px-[16px] py-[6px] relative rounded-[58px] w-[60px]">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="flex-none rotate-180">
                      <p className="[word-break:break-word] font-medium leading-[16px] not-italic relative text-[#6b7280] text-[16px] whitespace-nowrap">No</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-end justify-center px-[16px] py-[12px] relative shrink-0 w-full">
            <div className="flex items-center justify-center relative shrink-0 w-full">
              <div className="flex-none rotate-180 w-full">
                <div className="bg-[#111827] content-stretch flex items-center justify-center px-[16px] py-[14px] relative rounded-[1px] w-full">
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="flex-none rotate-180">
                      <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative text-[#f9fafb] text-[18px] whitespace-nowrap">Rate Rider</p>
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
