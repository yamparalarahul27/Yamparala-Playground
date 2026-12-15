/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
export default function PaymentForm() {
  return (
    <div className="bg-[#f2f5f9] overflow-clip relative rounded-[10px] size-full">
      <div className="absolute bg-gradient-to-r from-[#af82ea] h-[31px] left-0 to-[#e284e2] top-0 w-[375px]" />
      <div className="absolute bg-gradient-to-r from-[#af82ea] h-[31px] left-0 to-[#e284e2] top-[781px] w-[375px]" />
      <p className="[word-break:break-word] absolute cp-Roboto font-medium leading-[normal] left-[38px] text-[#b4b4b4] text-[10px] top-[758px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        Powered by CryptoPool
      </p>
      <p className="[word-break:break-word] absolute cp-Roboto font-medium leading-[normal] left-[267px] text-[#5ab2e3] text-[10px] top-[758px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>{`Help & Support`}</p>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col gap-[40px] items-center left-1/2 px-[10px] py-[21px] rounded-[20px] top-[calc(50%+0.04px)] w-[335px]">
        <div className="h-[55.072px] relative shrink-0 w-[145px]">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img data-zoom="off" draggable={false} alt="" className="absolute h-[263.29%] left-0 max-w-none top-[-55.7%] w-full" src="/cryptopool/43ef5be24a57c54c5b6dd22ff326aab5c4fbce64.png" />
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] h-[164px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
            <div className="[word-break:break-word] capitalize flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#797979] text-[15px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Email Id</p>
            </div>
            <div className="border border-[#797979] border-solid content-stretch flex items-start px-[12px] py-[13px] relative rounded-[10px] shrink-0 w-[309px]">
              <div className="[word-break:break-word] capitalize flex flex-col cp-Roboto font-normal justify-center leading-[0] relative shrink-0 text-[#797979] text-[10px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Your Email ID on which we should send invoice.</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[305px]">
            <div className="[word-break:break-word] capitalize flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#797979] text-[15px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Amount(in USD)</p>
            </div>
            <div className="border border-[#797979] border-solid content-stretch flex items-start px-[12px] py-[13px] relative rounded-[10px] shrink-0 w-[305px]">
              <div className="[word-break:break-word] capitalize flex flex-col cp-Roboto font-normal justify-center leading-[0] relative shrink-0 text-[#797979] text-[10px] w-[192px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Please enter the amount you want to pay in USD(only integers).</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r content-stretch flex from-[#ad83e9] from-[0.309%] h-[40px] items-center justify-center px-[12px] py-[11px] relative rounded-[100px] shrink-0 to-[#e285e3] to-[99.691%] w-[162px]">
          <div className="[word-break:break-word] capitalize flex flex-col cp-Roboto font-semibold justify-center leading-[0] relative shrink-0 text-[18px] text-white whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">Submit</p>
          </div>
        </div>
      </div>
    </div>
  );
}
