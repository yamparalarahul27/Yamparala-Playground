/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function Loading() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute left-[174px] size-[41px] top-[346px]">
        <img draggable={false} data-zoom="off" alt="" className="motion-safe:animate-spin absolute block inset-0 max-w-none size-full" src="/uber/8116792f7125b180db57060c5bd1381d243aeb52.svg" />
      </div>
    </div>
  );
}
