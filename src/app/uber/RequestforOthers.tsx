/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function RequestforOthers() {
  return (
    <div className="bg-[#111827] relative size-full">
      <div className="-translate-x-1/2 absolute bg-white content-stretch flex flex-col gap-[20px] h-[816px] items-start left-1/2 overflow-clip rounded-tl-[12px] rounded-tr-[12px] top-[28px]">
        <div className="bg-[#3b6be8] content-stretch flex flex-col gap-[2px] items-start pt-[8px] relative shrink-0">
          <div className="h-[42.679px] relative shrink-0 w-[58.679px]">
            <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/095bd476d7727b33727339815f412fbf8d3e6d9d.svg" />
          </div>
          <div className="h-[223px] relative shrink-0 w-[389.525px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img draggable={false} data-zoom="off" alt="" className="absolute h-[396.86%] left-0 max-w-none top-[-47.09%] w-full" src="/uber/30a60066e7cf58a961e2176174275861b39e963f.png" />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start justify-center px-[18px] relative shrink-0 w-full">
          <p className="[word-break:break-word] font-medium leading-[52px] not-italic relative shrink-0 text-[44px] text-black w-[319px]">
            Request a ride for someone else
          </p>
          <div className="content-stretch flex gap-[17px] items-center relative shrink-0">
            <div className="relative shrink-0 size-[8px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/744cba3b40b4ba6d336ac22b985fbe1cdaf01b06.svg" />
            </div>
            <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-black w-[322px]">
              Help them get where they need to go
            </p>
          </div>
          <div className="content-stretch flex gap-[17px] items-start relative shrink-0">
            <div className="relative shrink-0 size-[8px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/744cba3b40b4ba6d336ac22b985fbe1cdaf01b06.svg" />
            </div>
            <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-black w-[322px]">
              They’ll see trip info in the Uber app or in a text
            </p>
          </div>
          <div className="content-stretch flex gap-[17px] items-start relative shrink-0">
            <div className="relative shrink-0 size-[8px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/744cba3b40b4ba6d336ac22b985fbe1cdaf01b06.svg" />
            </div>
            <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-black w-[322px]">
              You can pay for the trip in the app or they can pay the driver in cash
            </p>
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
                    <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative text-[#f9fafb] text-[18px] whitespace-nowrap">Start now</p>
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
