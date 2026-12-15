/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function DriverSplash() {
  return (
    <div className="bg-black relative size-full">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[178px] top-1/2">
        <img draggable={false} data-zoom="off" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/uber/b8aa9d150246a71fa0b0dd0d530d949b92c4788b.png" />
      </div>
    </div>
  );
}
