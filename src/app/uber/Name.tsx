/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function Name() {
  return (
    <div className="bg-white relative size-full">
      <div className="-translate-x-1/2 absolute bg-white bottom-0 content-stretch flex flex-col h-[844px] items-center justify-between left-1/2 px-[16px] py-[64px] w-[390px]">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start justify-center not-italic relative shrink-0 text-black w-full">
            <p className="font-medium leading-[28px] relative shrink-0 text-[20px] w-full">
              What’s your name?
            </p>
            <p className="font-normal leading-[20px] relative shrink-0 text-[14px] w-full">
              Let us know how to properly address you
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
            <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
              First name
            </p>
            <div className="bg-[#f3f4f6] content-stretch flex h-[50px] items-center px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
              <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[#6b7280] text-[18px] whitespace-nowrap">
                Enter first name
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
            <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
              Last name
            </p>
            <div className="bg-[#f3f4f6] content-stretch flex h-[50px] items-center px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
              <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[#6b7280] text-[18px] whitespace-nowrap">
                Enter last name
              </p>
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
  );
}
