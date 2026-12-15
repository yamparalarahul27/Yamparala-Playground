/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function VerificationCode() {
  return (
    <div className="bg-white relative size-full">
      <div className="-translate-x-1/2 absolute bg-white bottom-0 content-stretch flex flex-col h-[844px] items-center justify-between left-1/2 px-[16px] py-[64px] w-[390px]">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-full">
          <p className="[word-break:break-word] font-medium leading-[28px] min-w-full not-italic relative shrink-0 text-[20px] text-black w-[min-content]">
            Enter the 4-digit code sent to you at 0911-11111-1111.
          </p>
          <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
            <div className="relative shrink-0 size-[50px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/af04cb84a9b7dbcaceea0167560c51ee3c4ea309.svg" />
            </div>
            <div className="bg-[#e5e7eb] content-stretch flex items-center justify-center px-[24px] py-[12px] relative rounded-[2px] shrink-0 size-[50px]">
              <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-black whitespace-nowrap">
                7
              </p>
            </div>
            <div className="bg-[#e5e7eb] relative rounded-[2px] shrink-0 size-[50px]" />
            <div className="bg-[#e5e7eb] relative rounded-[2px] shrink-0 size-[50px]" />
          </div>
          <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center p-[12px] relative rounded-[48px] shrink-0 w-full">
            <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center whitespace-nowrap">
              I didn’t receive a code (0:08)
            </p>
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
              <div className="bg-[#f3f4f6] content-stretch flex gap-[10px] h-[54px] items-center justify-center px-[16px] py-[10px] relative rounded-[58px]">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="relative size-[24px]">
                      <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/d1de6638f77c379fd0e901da3f178c5bd7bc0fb8.svg" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="flex-none rotate-180">
                    <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative text-[#9ca3af] text-[18px] whitespace-nowrap">Next</p>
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
