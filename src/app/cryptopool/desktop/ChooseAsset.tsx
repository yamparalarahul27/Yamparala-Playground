/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
import Dashboard from "./Dashboard";
export default function ChooseAsset() {
  return (
    <div className="bg-[#f2f5f9] overflow-clip relative rounded-[2px] size-full">
      <Dashboard />
      <div className="absolute backdrop-blur-[7px] bg-[#ffffff33] h-[837px] left-[215px] top-[74px] w-[1228px]" />
      <div className="-translate-x-1/2 absolute bg-white border border-solid border-white content-stretch flex flex-col gap-[16px] items-start justify-center left-[calc(50%+109.5px)] p-[20px] rounded-[10px] top-[328px]">
        <div className="content-stretch flex flex-col gap-[10px] items-start justify-center relative shrink-0 w-[297px]">
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0">
              <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#111927] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Withdraw</p>
              </div>
              <div className="h-0 relative shrink-0 w-[70.5px]">
                <div className="absolute inset-[-1px_-1.42%]">
                  <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/45390258c75ab8b208492b9ebd6d6db25ed5c63a.svg" />
                </div>
              </div>
            </div>
            <div className="relative shrink-0 size-[22px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/6b9694a1710634205f7b5ea99ec8afe73ce835f8.svg" />
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-col cp-Roboto font-normal justify-center leading-[0] relative shrink-0 text-[#111927] text-[14px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">Select Asset</p>
          </div>
        </div>
        <div className="bg-[#f5f5f5] content-stretch flex gap-[6px] items-center p-[10px] relative rounded-[4px] shrink-0 w-full">
          <div className="relative rounded-[200000px] shrink-0 size-[42px]">
            <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[200000px] size-full" src="/cryptopool/d02fc9888197d5cbc4f113069555fc9a0052d4c4.png" />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col cp-Roboto font-normal items-start justify-center leading-[0] relative shrink-0">
            <div className="flex flex-col justify-center relative shrink-0 text-[#111926] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Ethereum</p>
            </div>
            <div className="flex flex-col justify-center relative shrink-0 text-[#11192699] text-[14px] w-[131px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">0.03805236 ETH</p>
            </div>
          </div>
        </div>
        <div className="bg-[#f5f5f5] content-stretch flex gap-[6px] items-center p-[10px] relative rounded-[4px] shrink-0 w-full">
          <div className="relative rounded-[200000px] shrink-0 size-[42px]">
            <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[200000px] size-full" src="/cryptopool/76d73d32146412891b9dfe8f41350cff1566cd9b.png" />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col cp-Roboto font-normal items-start justify-center leading-[0] relative shrink-0">
            <div className="flex flex-col justify-center relative shrink-0 text-[#111926] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">USD Coin ERC20</p>
            </div>
            <div className="flex flex-col justify-center relative shrink-0 text-[#11192699] text-[14px] w-[131px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">20.004 USDC</p>
            </div>
          </div>
        </div>
        <div className="bg-[#f5f5f5] content-stretch flex gap-[6px] items-center p-[10px] relative rounded-[4px] shrink-0 w-full">
          <div className="relative rounded-[200000px] shrink-0 size-[42px]">
            <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[200000px] size-full" src="/cryptopool/9f93519e28bbc50c196d3ee128fb5c1a5706a160.png" />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col cp-Roboto font-normal items-start justify-center leading-[0] relative shrink-0">
            <div className="flex flex-col justify-center relative shrink-0 text-[#111926] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Tether USD ERC20</p>
            </div>
            <div className="flex flex-col justify-center relative shrink-0 text-[#11192699] text-[14px] w-[131px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">103.9999 USDT</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
