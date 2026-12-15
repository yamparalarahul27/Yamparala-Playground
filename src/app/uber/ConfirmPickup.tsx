/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function ConfirmPickup() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute h-[610.003px] left-0 top-0 w-[390px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img draggable={false} data-zoom="off" alt="" className="absolute h-[145.26%] left-0 max-w-none top-[-1.12%] w-full" src="/uber/1924bbe38f49fe0c57a8acc78ad706af2ea4ad95.png" />
        </div>
      </div>
      <div className="absolute bg-white content-stretch drop-shadow-[0px_4px_4px_#00000024] flex flex-col items-center justify-center left-[12px] p-[10px] rounded-[58px] size-[54px] top-[34px]">
        <div className="flex items-center justify-center relative shrink-0">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="relative size-[24px]">
              <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/b7c3d5c8b4cc65ae86aa459be6439c76ee4f3621.svg" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-white bottom-0 content-stretch flex flex-col gap-[14px] h-[234px] items-center left-0 pb-[32px] pt-[14px] w-[390px]">
        <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[18px] text-black whitespace-nowrap">
          Confirm your pickup spot
        </p>
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0]">
            <img draggable={false} data-zoom="off" alt="" className="block max-w-none size-full" src="/uber/c3d3ace5ab478cc07307e40c5dd1637499c82a9d.svg" />
          </div>
        </div>
        <div className="content-stretch flex items-center justify-between px-[16px] relative shrink-0 w-full">
          <div className="[word-break:break-word] font-medium leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
            <p className="leading-[24px] mb-0">Near The Westin St. Francis San</p>
            <p className="leading-[24px]">Francisco on Union Square</p>
          </div>
          <div className="bg-[#e5e7eb] content-stretch flex flex-col items-center justify-center px-[10px] py-[12px] relative rounded-[58px] shrink-0">
            <p className="[word-break:break-word] font-medium leading-[16px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
              Search
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-center justify-center px-[16px] relative shrink-0 w-full">
          <div className="flex items-center justify-center relative shrink-0 w-full">
            <div className="flex-none rotate-180 w-full">
              <div className="bg-[#111827] content-stretch flex h-[56px] items-center justify-center px-[64px] py-[14px] relative rounded-[1px] w-full">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="flex-none rotate-180">
                    <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative text-[#f9fafb] text-[18px] whitespace-nowrap">Confirm pickup</p>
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
