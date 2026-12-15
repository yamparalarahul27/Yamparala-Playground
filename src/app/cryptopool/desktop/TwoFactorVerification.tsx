/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
import Dashboard from "./Dashboard";
export default function TwoFactorVerification() {
  return (
    <div className="bg-[#f2f5f9] overflow-clip relative rounded-[2px] size-full">
      <Dashboard />
      <div className="absolute backdrop-blur-[7px] bg-[#ffffff33] h-[837px] left-[215px] top-[74px] w-[1228px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white border border-solid border-white content-stretch flex flex-col gap-[30px] items-start justify-center left-1/2 p-[20px] rounded-[10px] top-[calc(50%-0.5px)] w-[440px]">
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
        <div className="content-stretch flex flex-col gap-[20px] items-start justify-center relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
            <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#111927] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Withdraw Details</p>
            </div>
          </div>
          <div className="[word-break:break-word] bg-white border border-[#d1d1d1] border-solid content-stretch flex flex-col cp-Roboto font-normal gap-[20px] items-start leading-[0] p-[10px] relative rounded-[10px] shrink-0 text-[#111927] text-[14px] text-center w-full whitespace-nowrap">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Asset:</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Tether USD (USDT)</p>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Network:</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Etherum-ERC20</p>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Source account:</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Consolidated Assets</p>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Destination address:</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">DEMO-WALLET-ONLY</p>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Amount</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">103.990934987 USDT = 104,01 USD</p>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Network fee</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Medium (18.824 GWEI)</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#f9f9f9] content-stretch flex flex-col gap-[20px] items-center justify-center p-[10px] relative rounded-[10px] shrink-0 w-full">
          <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#111927] text-[22px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">Two-factor verification</p>
          </div>
          <div className="[word-break:break-word] flex flex-col cp-Roboto font-normal justify-center leading-[0] relative shrink-0 text-[#111927] text-[16px] text-center w-[385px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">Enter the verification code generated by your authenticator app</p>
          </div>
          <div className="content-stretch flex gap-[20px] items-center justify-center relative shrink-0">
            <div className="bg-white border border-[#d1d1d1] border-solid relative rounded-[10px] shrink-0 size-[50px]" />
            <div className="bg-white border border-[#d1d1d1] border-solid relative rounded-[10px] shrink-0 size-[50px]" />
            <div className="bg-white border border-[#d1d1d1] border-solid relative rounded-[10px] shrink-0 size-[50px]" />
            <div className="bg-white border border-[#d1d1d1] border-solid relative rounded-[10px] shrink-0 size-[50px]" />
          </div>
        </div>
        <p className="[word-break:break-word] cp-IBM_Plex_Sans font-normal leading-[24px] relative shrink-0 text-[#5e5e5e] text-[16px] tracking-[-0.08px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          Time: 00:30
        </p>
        <div className="bg-[#6d80f3] content-stretch flex flex-col items-center justify-center py-[10px] relative rounded-[100px] shrink-0 w-full">
          <p className="[word-break:break-word] cp-Roboto font-medium h-[25px] leading-[1.37] relative shrink-0 text-[20px] text-center text-white w-[287px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            Confirm Transfer
          </p>
        </div>
        <div className="content-stretch flex items-center justify-center px-[14px] py-[12px] relative rounded-[100px] shrink-0 w-[400px]">
          <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid cp-IBM_Plex_Sans font-normal leading-[24px] relative shrink-0 text-[20px] text-black tracking-[-0.1px] underline whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            Resend OTP
          </p>
        </div>
      </div>
    </div>
  );
}
