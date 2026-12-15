/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
import Dashboard from "./Dashboard";
export default function WithdrawFunds() {
  return (
    <div className="bg-[#f2f5f9] overflow-clip relative rounded-[2px] size-full">
      <Dashboard />
      <div className="absolute backdrop-blur-[7px] bg-[#ffffff33] h-[837px] left-[215px] top-[74px] w-[1228px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white border border-solid border-white content-stretch flex flex-col gap-[30px] items-start justify-center left-[calc(50%+69.5px)] p-[20px] rounded-[10px] top-[calc(50%-0.5px)]">
        <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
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
        </div>
        <div className="content-stretch flex gap-[40px] items-center relative shrink-0">
          <div className="content-stretch flex flex-col gap-[10px] items-start justify-center relative shrink-0 w-[307px]">
            <div className="[word-break:break-word] flex flex-col cp-Roboto font-normal justify-center leading-[0] relative shrink-0 text-[#111927] text-[14px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Selected Asset</p>
            </div>
            <div className="bg-[#f9f9f9] border-[#e7e7e7] border-b border-solid content-stretch flex gap-[60px] h-[50px] items-center p-[10px] relative shrink-0 w-full">
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
                <div className="relative rounded-[200000px] shrink-0 size-[42px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[200000px] size-full" src="/cryptopool/d02fc9888197d5cbc4f113069555fc9a0052d4c4.png" />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col cp-Roboto font-normal items-start justify-center leading-[0] relative shrink-0">
                  <div className="flex flex-col justify-center relative shrink-0 text-[#111926] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                    <p className="leading-[normal]">Ethereum Wallet</p>
                  </div>
                  <div className="flex flex-col justify-center relative shrink-0 text-[#11192699] text-[14px] w-[131px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    <p className="leading-[normal]">0.03805236 ETH</p>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col cp-Roboto font-semibold justify-center leading-[0] relative shrink-0 text-[#5a7ff2] text-[14px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Change</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[10px] items-start justify-center relative shrink-0">
            <div className="[word-break:break-word] flex flex-col cp-Roboto font-normal justify-center leading-[0] relative shrink-0 text-[#111927] text-[14px] text-center w-[52px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Account</p>
            </div>
            <div className="bg-[#f9f9f9] border-[#e7e7e7] border-b border-solid content-stretch flex gap-[60px] items-center pb-[6px] pt-[2px] px-[10px] relative shrink-0 w-[307px]">
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
                <div className="relative rounded-[200000px] shrink-0 size-[42px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[200000px] size-full" src="/cryptopool/d02fc9888197d5cbc4f113069555fc9a0052d4c4.png" />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col cp-Roboto font-normal items-start justify-center leading-[0] relative shrink-0">
                  <div className="flex flex-col justify-center relative shrink-0 text-[#111926] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                    <p className="leading-[normal]">Ethereum Wallet</p>
                  </div>
                  <div className="flex flex-col justify-center relative shrink-0 text-[#11192699] text-[14px] w-[131px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    <p className="leading-[normal]">ERC-20 Wallet</p>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col cp-Roboto font-semibold justify-center leading-[0] relative shrink-0 text-[#5a7ff2] text-[14px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Change</p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[30px] items-start justify-center relative shrink-0">
          <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
            <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#111927] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Withdraw Details</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[10px] items-start justify-center leading-[0] relative shrink-0">
            <div className="content-stretch flex gap-[30px] items-start relative shrink-0">
              <div className="content-stretch flex flex-col gap-[7px] items-start justify-center relative shrink-0">
                <div className="[word-break:break-word] flex flex-col cp-Poppins justify-center not-italic relative shrink-0 text-[#111927] text-[14px] text-center whitespace-nowrap">
                  <p className="leading-[normal]">Destination Address</p>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                  <div className="border border-[#c2c2c2] border-solid col-1 h-[43px] ml-0 mt-0 relative rounded-[4px] row-1 w-[295px]" />
                  <p className="[word-break:break-word] col-1 cp-Poppins leading-[normal] ml-[51px] mt-[11px] not-italic overflow-hidden relative row-1 text-[#27365d] text-[14px] text-ellipsis tracking-[0.28px] w-[236px] whitespace-nowrap">
                    DEMO-WALLET-ONLY
                  </p>
                  <div className="col-1 h-[22px] ml-[7.41px] mt-[11px] relative row-1 w-[27.154px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/80d74290b85cbd728320678b7b919e9f4901dc9c.png" />
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                <p className="[word-break:break-word] col-1 cp-Poppins leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#27365d] text-[14px] tracking-[0.28px] whitespace-nowrap">
                  Amount in Bitcoin
                </p>
                <p className="[word-break:break-word] col-1 cp-Poppins leading-[normal] ml-[215px] mt-0 not-italic relative row-1 text-[#27365d] text-[14px] tracking-[0.28px] whitespace-nowrap">
                  Value in USD
                </p>
                <div className="border border-[#797979] border-solid col-1 content-stretch flex h-[46px] items-center ml-0 mt-[28px] px-[12px] py-[13px] relative rounded-[4px] row-1 w-[162px]">
                  <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[20.468px] text-black text-center whitespace-nowrap">
                    <p className="leading-[normal]">0.01 BTC</p>
                  </div>
                </div>
                <div className="border border-[#797979] border-solid col-1 content-stretch flex h-[46px] items-center justify-end ml-[162px] mt-[28px] px-[12px] py-[13px] relative rounded-[4px] row-1 w-[147px]">
                  <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[20.468px] text-black text-center whitespace-nowrap">
                    <p className="leading-[normal]">740 USD</p>
                  </div>
                </div>
                <div className="bg-[#6d80f3] col-1 content-stretch flex h-[20px] items-center justify-center ml-0 mt-[80px] px-[11.489px] relative rounded-[5.106px] row-1 w-[61px]">
                  <p className="[word-break:break-word] cp-Poppins leading-[normal] not-italic relative shrink-0 text-[12px] text-white tracking-[0.24px] whitespace-nowrap">
                    Max
                  </p>
                </div>
                <div className="col-1 flex items-center justify-center ml-[148px] mt-[36px] relative row-1 size-[28px]">
                  <div className="-rotate-90 flex-none">
                    <div className="relative size-[28px]">
                      <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/b8d6e6ed930805ffb36944753f2e5c6222fd9e2a.svg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
              <p className="[word-break:break-word] col-1 cp-Poppins leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[#27365d] text-[14px] tracking-[0.28px] whitespace-nowrap">
                Fee
              </p>
              <div className="border border-[#797979] border-solid col-1 content-stretch flex h-[46px] items-center justify-between ml-[0.5px] mt-[28px] px-[12px] py-[13px] relative rounded-[4px] row-1 w-[634px]">
                <div className="[word-break:break-word] content-stretch flex cp-Inter font-normal gap-[10px] items-center leading-[0] not-italic relative shrink-0 text-[20.468px] text-center whitespace-nowrap">
                  <div className="flex flex-col justify-center relative shrink-0 text-black">
                    <p className="leading-[normal]">18.824</p>
                  </div>
                  <div className="flex flex-col justify-center relative shrink-0 text-[#adadad]">
                    <p className="leading-[normal]">GWEI</p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0">
                  <div className="bg-[#6d80f3] content-stretch flex h-[20px] items-center justify-center px-[11.489px] relative rounded-[5.106px] shrink-0 w-[61px]">
                    <p className="[word-break:break-word] cp-Poppins leading-[normal] not-italic relative shrink-0 text-[12px] text-white tracking-[0.24px] whitespace-nowrap">
                      Medium
                    </p>
                  </div>
                  <div className="bg-[#f9f9f9] content-stretch flex h-[20px] items-center justify-center px-[11.489px] relative rounded-[5.106px] shrink-0 w-[61px]">
                    <p className="[word-break:break-word] cp-Poppins leading-[normal] not-italic relative shrink-0 text-[#727272] text-[12px] tracking-[0.24px] whitespace-nowrap">
                      High
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#6d80f3] content-stretch flex flex-col items-center justify-center py-[10px] relative rounded-[100px] shrink-0 w-full">
          <p className="[word-break:break-word] cp-Roboto font-medium h-[25px] leading-[1.37] relative shrink-0 text-[20px] text-center text-white w-[287px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            Go to authentication
          </p>
        </div>
      </div>
    </div>
  );
}
