/* eslint-disable @next/next/no-img-element -- Fixed-size Figma artwork */
export default function AppInfo() {
  return (
    <div className="bg-white overflow-clip relative rounded-[10px] shadow-[0px_0px_4px_0px_#00000040] size-full">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-medium h-[16px] justify-center leading-[0] left-[84px] text-[#202f56] text-[16px] top-[32px] w-[76px]">
        <p className="leading-[normal]">About App</p>
      </div>
      <div className="absolute contents left-[10px] top-[154px]">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-normal h-[15px] justify-center leading-[0] left-[41px] text-[#202f56] text-[12px] top-[164.5px] w-[194px]">
          <p className="leading-[normal]">Email - alex@example.com</p>
        </div>
        <div className="absolute left-[10px] size-[22px] top-[154px]">
          <img draggable={false} data-zoom="off" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/inveso/65ac70a3336dc3804716cef73a1493d8727a0aa9.png" />
        </div>
      </div>
      <div className="absolute left-[12px] size-[19px] top-[189px]">
        <img draggable={false} data-zoom="off" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/inveso/d4cc1d488fa15c151d1cad4fede3c84fae5715ad.png" />
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-normal h-[15px] justify-center leading-[0] left-[41px] text-[#202f56] text-[12px] top-[196.5px] w-[115px]">
        <p className="leading-[normal]">Phone - 0000000000</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-normal h-[38px] justify-center leading-[0] left-[10px] text-[#202f56] text-[12px] top-[81px] w-[225px]">
        <p className="leading-[118.77333068847656%]">Hi people, this para will be about the app and will include the contact details of the developer</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-normal h-[17px] justify-center leading-[0] left-[10px] text-[#202f56] text-[12px] top-[124.5px] w-[219px]">
        <p className="leading-[normal]">Version - 1.2</p>
      </div>
    </div>
  );
}
