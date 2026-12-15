/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function Language() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute bg-white content-stretch flex flex-col gap-[20px] items-start left-0 pb-[40px] top-0 w-[390px]">
        <div className="bg-[#030712] content-stretch flex items-center justify-center pb-[12px] pt-[60px] relative shrink-0 w-full">
          <div className="content-stretch flex items-center justify-between px-[16px] relative shrink-0 w-[361px]">
            <div className="h-[17.287px] relative shrink-0 w-[50px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/316e114d5baa41c18a1c6514644b496fb0c9b715.svg" />
            </div>
            <div className="bg-white content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[8px] relative rounded-[32px] shrink-0">
              <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">
                Help
              </p>
              <div className="relative shrink-0 size-[16px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/ec90c6c0855ac56d09420e77cb9fa027845be6fd.svg" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[400px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[34px] items-start relative shrink-0 w-full">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic px-[16px] relative shrink-0 text-black">
              <p className="font-medium leading-[28px] relative shrink-0 text-[20px] w-[257px]">
                Select your language
              </p>
              <p className="font-normal leading-[24px] relative shrink-0 text-[16px] w-[341px]">
                You can change your language on this screen or anytime in Help.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] relative shrink-0 w-full">
              <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
                Language
              </p>
              <div className="bg-[#f3f4f6] content-stretch flex h-[50px] items-center justify-between px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
                <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[#6b7280] text-[18px] whitespace-nowrap">
                  Select...
                </p>
                <div className="relative shrink-0 size-[12px]">
                  <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/f8f72b4cb405f7e02297f8c4151661cfb7292dca.svg" />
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
                      <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative text-[#f9fafb] text-[18px] whitespace-nowrap">Continue</p>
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
