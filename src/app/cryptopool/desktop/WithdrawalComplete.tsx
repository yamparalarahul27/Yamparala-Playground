/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
import Dashboard from "./Dashboard";
export default function WithdrawalComplete() {
  return (
    <div className="bg-[#f2f5f9] overflow-clip relative rounded-[2px] size-full">
      <Dashboard />
      <div className="absolute backdrop-blur-[7px] bg-[#ffffff33] h-[837px] left-[215px] top-[74px] w-[1228px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white border border-solid border-white content-stretch flex flex-col gap-[20px] items-center justify-center left-1/2 px-[16px] py-[12px] rounded-[10px] top-[calc(50%-0.21px)]">
        <div className="h-[195.582px] relative rounded-[97.791px] shrink-0 w-[200px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[97.791px] size-full" src="/cryptopool/99fdc0c6c3c8a9d5fcec6996905572f035b60a38.gif" />
        </div>
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
          <div className="[word-break:break-word] capitalize col-1 flex flex-col cp-Roboto font-medium justify-center ml-0 mt-px relative row-1 text-[#27365d] text-[25px] tracking-[1px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">Congratulations</p>
          </div>
          <img data-zoom="off" alt="" src="/cryptopool/e49e1f14dfed74ac057b3a23a45dc4aa0b11ab6e.png" className="col-1 ml-[203px] mt-0 relative row-1 size-[27px]" />
        </div>
        <p className="[word-break:break-word] cp-Roboto font-normal leading-[1.65] relative shrink-0 text-[#00000080] text-[14px] text-center w-[298px] whitespace-pre-wrap" style={{ fontVariationSettings: '"wdth" 100' }}>{`Your Transfer is  successful. We have sent a email confirmation to your given email id, please have a look. Have a great Day. `}</p>
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
          <div className="bg-[#6d80f3] col-1 h-[55px] ml-0 mt-0 relative rounded-[107px] row-1 w-[233px]" />
          <p className="[word-break:break-word] col-1 cp-Roboto font-medium h-[25px] leading-[1.37] ml-[50px] mt-[15px] relative row-1 text-[20px] text-center text-white w-[133px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            Close
          </p>
        </div>
      </div>
    </div>
  );
}
