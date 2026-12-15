/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function Welcome() {
  return (
    <div className="bg-white relative size-full">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-center left-1/2 top-[calc(50%-111.12px)]">
        <p className="[word-break:break-word] font-medium leading-[48px] not-italic relative shrink-0 text-[#111827] text-[40px] whitespace-nowrap">
          Welcome to
        </p>
        <div className="h-[93.755px] relative shrink-0 w-[154.583px]">
          <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/bf9ee7a5f0e6f7e11614bad83d76fd460e6edf67.svg" />
        </div>
        <p className="[word-break:break-word] font-normal leading-[24px] not-italic relative shrink-0 text-[#111827] text-[16px] whitespace-nowrap">
          Customising your experience...
        </p>
      </div>
      <div className="-translate-x-1/2 absolute h-[111px] left-[calc(50%+0.25px)] top-[457px] w-[110.5px]">
        <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/97673a2bfb69ee0762473d8d2bcc2f38c88b0fbb.svg" />
      </div>
    </div>
  );
}
