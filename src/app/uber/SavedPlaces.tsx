/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function SavedPlaces() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute content-stretch flex flex-col gap-[14px] items-start left-0 top-[34px]">
        <div className="bg-white content-stretch drop-shadow-[0px_4px_4px_#00000024] flex gap-[18px] items-center px-[24px] py-[18px] relative shrink-0 w-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="relative size-[24px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/b7c3d5c8b4cc65ae86aa459be6439c76ee4f3621.svg" />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-medium leading-[28px] not-italic relative shrink-0 text-[#6b7280] text-[20px] whitespace-nowrap">
            Choose a Place
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-[390px]">
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
            <div className="relative shrink-0 size-[33px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/9055fb754e00c9a4b05d10333a843074f1063a45.svg" />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[3px] items-start not-italic relative shrink-0">
              <p className="leading-[20px] relative shrink-0 text-[#182b5e] text-[14px] w-[303px]">
                The Westin St. Francis San Francisco on Uni...
              </p>
              <p className="leading-[16px] relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">
                335 Powell St, San Francisco, California
              </p>
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full">
            <div className="absolute inset-[-0.5px_0]">
              <img draggable={false} data-zoom="off" alt="" className="block max-w-none size-full" src="/uber/2864afca799a350a64561ad93989ac93e78000f5.svg" />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0">
          <div className="content-stretch flex gap-[104px] items-center relative shrink-0">
            <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[3px] items-start not-italic relative shrink-0 whitespace-nowrap">
              <p className="leading-[20px] relative shrink-0 text-[#182b5e] text-[14px]">
                Add Saved Place
              </p>
              <p className="leading-[16px] relative shrink-0 text-[#6b7280] text-[12px]">
                Get to your favourite destination faster
              </p>
            </div>
            <div className="relative shrink-0 size-[24px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/a76a5ae7bb5bd0ab37cebc4172aac9abe969fcf7.svg" />
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-[389.5px]">
            <div className="absolute inset-[-0.5px_0]">
              <img draggable={false} data-zoom="off" alt="" className="block max-w-none size-full" src="/uber/9464620dc5b0bd81a610db039b6599d38d462e7f.svg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
