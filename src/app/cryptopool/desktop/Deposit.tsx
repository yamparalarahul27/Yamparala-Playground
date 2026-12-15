/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
import Dashboard from "./Dashboard";
import { QRCodeSVG } from "qrcode.react";
export default function Deposit() {
  return (
    <div className="bg-[#f2f5f9] overflow-clip relative rounded-[2px] size-full">
      <Dashboard />
      <div className="absolute backdrop-blur-[7px] bg-[#ffffff33] h-[837px] left-[216px] top-[72px] w-[1228px]" />
      <div className="-translate-x-1/2 absolute bg-white border border-solid border-white content-stretch flex flex-col items-start justify-center left-[calc(50%+110.5px)] px-[16px] py-[12px] rounded-[10px] top-[225px]">
        <div className="bg-white border-[#e7e7e7] border-b border-solid content-stretch flex flex-col gap-[30px] items-center pb-[6px] pt-[2px] px-[20px] relative shrink-0">
          <div className="content-stretch flex flex-col gap-[6px] items-center justify-center relative shrink-0">
            <div className="relative rounded-[200000px] shrink-0 size-[42px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[200000px] size-full" src="/cryptopool/a3f42e1df3c9f394b40635ec8ac42a46a5cd15ad.png" />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col cp-Roboto font-normal items-center justify-center leading-[0] relative shrink-0 text-center">
              <div className="flex flex-col justify-center relative shrink-0 text-[#111926] text-[18px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Permanent Address</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0 text-[#11192699] text-[14px] w-[131px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Polygon Wallet</p>
              </div>
            </div>
          </div>
          <div className="border border-[#e9e9e9] border-solid relative rounded-[24px] shrink-0 size-[220px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]">
              <QRCodeSVG value="CryptoPool demo only. No payment address." className="absolute inset-0 size-full" />
            </div>
          </div>
          <div className="content-stretch flex gap-[20px] items-start leading-[0] relative shrink-0">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
              <div className="border border-[#c2c2c2] border-solid col-1 h-[43px] ml-0 mt-0 relative rounded-[4px] row-1 w-[216px]" />
              <p className="[word-break:break-word] col-1 cp-Poppins leading-[normal] ml-[51px] mt-[11px] not-italic relative row-1 text-[#27365d] text-[14px] tracking-[0.28px] w-[151px]">
                DEMO-WALLET-ONLY..
              </p>
              <div className="col-1 h-[22px] ml-[7.41px] mt-[11px] relative row-1 w-[27.154px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/80d74290b85cbd728320678b7b919e9f4901dc9c.png" />
              </div>
            </div>
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
              <div className="col-1 flex h-[43px] items-center justify-center ml-0 mt-0 relative row-1 w-[57px]">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="border border-[#b183ea] border-solid h-[43px] relative rounded-[4px] w-[57px]" />
                </div>
              </div>
              <p className="[word-break:break-word] col-1 cp-Poppins leading-[normal] ml-[18px] mt-[28px] not-italic relative row-1 text-[#27365d] text-[8px] tracking-[0.16px] whitespace-nowrap">
                Copy
              </p>
              <div className="col-1 ml-[17px] mt-[5px] relative row-1 size-[21px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/2da9bec81c3477afc03f24de951db0b7081ae147.png" />
              </div>
            </div>
          </div>
          <div className="bg-[#6d80f3] content-stretch drop-shadow-[0px_4px_4.5px_#00000012] flex items-center justify-center px-[20px] py-[10px] relative rounded-[100px] shrink-0 w-full">
            <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Close</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
