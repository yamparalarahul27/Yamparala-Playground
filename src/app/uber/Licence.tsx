/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function Licence() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute bg-white content-stretch flex flex-col gap-[20px] items-start left-0 top-0 w-[390px]">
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
        <div className="content-stretch flex flex-col gap-[94px] items-start pb-[40px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[8px] items-center justify-center px-[16px] relative shrink-0 w-full">
              <p className="[word-break:break-word] font-medium leading-[40px] min-w-full not-italic relative shrink-0 text-[24px] text-black w-[min-content]">
                Enter your licence number and date of birth
              </p>
              <div className="h-[179px] relative shrink-0 w-[279px]">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img draggable={false} data-zoom="off" alt="" className="absolute h-[471.51%] left-[-20.07%] max-w-none top-[-113.41%] w-[139.78%]" src="/uber/0e26498b0eb261b8b7b32cb16ff3b8659cc2900f.png" />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start pb-[24px] relative shrink-0 w-full">
              <div className="content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] relative shrink-0 w-full">
                <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
                  Licence number
                </p>
                <div className="bg-[#f3f4f6] content-stretch flex h-[50px] items-center px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
                  <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[#6b7280] text-[18px] whitespace-nowrap">
                    DL00000000000
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start justify-center px-[16px] relative shrink-0 w-full">
                <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
                  Date of birth
                </p>
                <div className="bg-[#f3f4f6] content-stretch flex h-[50px] items-center justify-center px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
                  <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[#4b5563] text-[18px] whitespace-nowrap">
                    06-Apr-2024
                  </p>
                </div>
              </div>
            </div>
            <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-medium leading-[16px] not-italic relative shrink-0 text-[16px] text-black text-center underline w-full">
              Upload document instead
            </p>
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
