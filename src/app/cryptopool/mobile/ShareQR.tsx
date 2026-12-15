/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
import { QRCodeSVG } from "qrcode.react";
export default function ShareQR() {
  return (
    <div className="bg-white drop-shadow-[0px_0px_2px_#0000001a] relative rounded-tl-[30px] rounded-tr-[30px] size-full">
      <div className="-translate-x-1/2 absolute h-0 left-[calc(50%-0.25px)] top-[12px] w-[70.5px]">
        <div className="absolute inset-[-1px_-1.42%]">
          <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/90d5e9303eded7be6c8d822aeb3948d9831ed6bc.svg" />
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Roboto font-medium justify-center leading-[0] left-[calc(50%-47.5px)] text-[25px] text-black top-[37.5px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal]">Scan QR</p>
      </div>
      <button className="absolute block cursor-pointer left-[334px] size-[22px] top-[18px]">
        <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/ef51b0de47b6f055a627ebbded5f18a95b93a9cc.svg" />
      </button>
      <div className="-translate-x-1/2 absolute contents left-[calc(50%-2px)] top-[360px]">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Roboto font-medium justify-center leading-[0] left-[calc(50%-156.5px)] text-[14px] text-black top-[368px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          <p className="leading-[normal]">QR link</p>
        </div>
        <div className="-translate-x-1/2 absolute bg-[#fdfcfc] border border-[#e6e6e6] border-solid h-[43px] left-[calc(50%-34px)] rounded-[4px] top-[379px] w-[247px]" />
        <div className="-translate-x-1/2 absolute contents left-[calc(50%+125px)] top-[379px]">
          <div className="-translate-x-1/2 absolute flex h-[43px] items-center justify-center left-[calc(50%+125px)] top-[379px] w-[57px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="border border-[#b183ea] border-solid h-[43px] relative rounded-[4px] w-[57px]" />
            </div>
          </div>
          <p className="[word-break:break-word] absolute cp-Poppins leading-[normal] left-[calc(50%+114.5px)] not-italic text-[#27365d] text-[8px] top-[407px] tracking-[0.16px] whitespace-nowrap">
            Copy
          </p>
          <div className="-translate-x-1/2 absolute left-[calc(50%+124px)] size-[21px] top-[384px]">
            <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/2da9bec81c3477afc03f24de951db0b7081ae147.png" />
          </div>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Roboto font-normal justify-center leading-[0] left-[calc(50%-152.5px)] text-[#8b8b8b] text-[14px] top-[400px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          <p className="leading-[normal]">{`https://www.cryptopool.app/paylinkw..`}</p>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute border border-black border-solid left-[calc(50%-1px)] rounded-[29.127px] size-[267px] top-[67px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[29.127px]">
          <QRCodeSVG value="CryptoPool demo only. No payment address." className="absolute inset-0 size-full" />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-gradient-to-r from-[#af82ea] h-[30px] left-1/2 to-[#e284e2] top-[539px] w-[375px]" />
      <div className="-translate-x-1/2 absolute contents left-1/2 top-[463px]">
        <div className="-translate-x-1/2 absolute bg-gradient-to-r from-[#b083eb] h-[48px] left-1/2 rounded-[24px] to-[#e184e3] top-[463px] w-[217px]" />
        <div className="-translate-x-1/2 absolute left-[calc(50%+82.5px)] size-[38px] top-[468px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/a8b3ea363d11098cadf6514ff5d4a6e3ee739678.svg" />
        </div>
        <div className="-translate-x-1/2 absolute h-0 left-[calc(50%+82.5px)] top-[487px] w-[20px]">
          <div className="absolute inset-[-7.36px_-5%]">
            <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/67f84c8d1cc021ae98fc9562c0acd86bb6908e26.svg" />
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Roboto font-medium justify-center leading-[0] left-[calc(50%-19.5px)] text-[18px] text-center text-white top-[486.5px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
          <p className="leading-[normal]">Generate New QR</p>
        </div>
      </div>
    </div>
  );
}
