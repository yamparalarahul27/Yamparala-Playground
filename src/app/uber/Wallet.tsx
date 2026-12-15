/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function Wallet() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-0 top-[20px]">
        <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0">
          <div className="content-stretch flex items-center px-[16px] py-[12px] relative shrink-0 w-[390px]">
            <div className="relative shrink-0 size-[24px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/4bf94b6022ca428baf4c43b44152d01e88a08aef.svg" />
            </div>
            <p className="[word-break:break-word] absolute font-medium leading-[24px] left-[calc(50%-27px)] not-italic text-[18px] text-black top-[calc(50%-12px)] whitespace-nowrap">
              Wallet
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start p-[16px] relative shrink-0 w-[390px]">
            <div className="bg-[#f3f4f6] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative rounded-[12px] shrink-0 w-full">
              <div className="content-stretch flex items-end justify-between relative shrink-0 w-full">
                <div className="[word-break:break-word] content-stretch flex flex-col font-medium items-start not-italic relative shrink-0 text-black whitespace-nowrap">
                  <p className="leading-[20px] relative shrink-0 text-[14px]">
                    Balance
                  </p>
                  <p className="leading-[40px] relative shrink-0 text-[24px]">
                    $533.87
                  </p>
                </div>
                <div className="relative shrink-0 size-[24px]">
                  <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/a76a5ae7bb5bd0ab37cebc4172aac9abe969fcf7.svg" />
                </div>
              </div>
              <p className="[word-break:break-word] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">
                Payout scheduled: February 6
              </p>
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none rotate-180">
                  <div className="bg-[#f9fafb] content-stretch flex gap-[10px] items-center justify-center pl-[20px] pr-[14px] py-[12px] relative rounded-[58px]">
                    <div className="flex items-center justify-center relative shrink-0">
                      <div className="flex-none rotate-180">
                        <p className="[word-break:break-word] font-bold leading-[16px] not-italic relative text-[#d1d5db] text-[16px] whitespace-nowrap">Cash out</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center relative shrink-0">
                      <div className="flex-none rotate-180">
                        <div className="relative size-[24px]">
                          <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/c0b840244bd27a43a2a260b8659abd4dad5ba6ad.svg" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start px-[16px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start py-[4px] relative shrink-0">
            <div className="bg-[#1f2937] h-[4px] relative shrink-0 w-[20px]" />
            <div className="bg-[#1f2937] h-[10px] relative shrink-0 w-[20px]" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative self-stretch">
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
              <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
                Payment Method
              </p>
              <div className="relative shrink-0 size-[24px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/a76a5ae7bb5bd0ab37cebc4172aac9abe969fcf7.svg" />
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-0.5px_0]">
                <img draggable={false} data-zoom="off" alt="" className="block max-w-none size-full" src="/uber/a581480de924a36e9f31bb5a7ec2e0147960d069.svg" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start px-[16px] relative shrink-0 w-full">
          <div className="relative shrink-0 size-[24px]">
            <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/a224180a0a84ecbaad82cf0d651c5158e241aef1.svg" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px relative self-stretch">
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
              <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
                Help
              </p>
              <div className="relative shrink-0 size-[24px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/a76a5ae7bb5bd0ab37cebc4172aac9abe969fcf7.svg" />
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-0.5px_0]">
                <img draggable={false} data-zoom="off" alt="" className="block max-w-none size-full" src="/uber/f6b67f3a5e125261fc5752e7a9e0ed10154bdf64.svg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
