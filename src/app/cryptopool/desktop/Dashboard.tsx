/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
export default function Dashboard() {
  return (
    <div className="bg-[#f2f5f9] overflow-clip relative rounded-[2px] size-full">
      <div className="absolute bg-white bottom-0 h-[51px] left-[212px] overflow-clip right-0">
        <div className="absolute content-stretch flex items-start left-[28px] top-[18px]">
          <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#00000066] text-[12px] whitespace-nowrap">
            <p className="leading-[18px]">© 2024 . All rights are reserved by CryptoPool</p>
          </div>
        </div>
        <div className="absolute content-stretch flex gap-[16px] items-start justify-end right-[34px] top-[18px]">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
            <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#00000066] text-[12px] whitespace-nowrap">
              <p className="leading-[18px]">About</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
            <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#00000066] text-[12px] whitespace-nowrap">
              <p className="leading-[18px]">Support</p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
            <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#00000066] text-[12px] whitespace-nowrap">
              <p className="leading-[18px]">Contact Us</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[229px] top-[92px]">
        <div className="-translate-x-1/2 [word-break:break-word] absolute contents left-[calc(50%+96px)] top-[92px]">
          <div className="-translate-y-1/2 absolute flex flex-col cp-Poppins justify-center leading-[0] left-[calc(50%-483px)] not-italic text-[#202f56] text-[30px] top-[114.5px] whitespace-nowrap">
            <p className="leading-[normal]">Good Evening</p>
          </div>
          <p className="absolute cp-Roboto font-medium leading-[normal] left-[calc(50%+483px)] text-[#707070] text-[14px] top-[109px] whitespace-pre" style={{ fontVariationSettings: '"wdth" 100' }}>{`17 Nov 2022   |   07: 00 PM IST`}</p>
        </div>
        <div className="absolute bg-white content-stretch flex flex-col gap-[6px] items-start left-[229px] px-[10px] rounded-[10px] top-[366px] w-[1205px]">
          <div className="bg-white content-stretch flex gap-[40px] items-center px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full">
            <div className="absolute bg-[#ffffffcc] border border-[#b3b3b387] border-solid content-stretch flex gap-[4px] h-[28px] items-center px-[7px] py-[11px] right-[32px] rounded-[8px] top-[8px] w-[160px]">
              <div className="relative shrink-0 size-[16px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/fd8ec3d9fa0dbcbbef92e70340c2214de2ec9e52.svg" />
              </div>
              <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#00000087] text-[14px] whitespace-nowrap">
                <p className="leading-[20px]">Search for orders</p>
              </div>
            </div>
            <p className="[word-break:break-word] cp-Poppins leading-[normal] not-italic relative shrink-0 text-[#202f56] text-[20px] whitespace-nowrap">
              Recent Orders
            </p>
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="bg-white border border-[#e0e0e0] border-solid col-1 h-[29px] ml-0 mt-0 relative rounded-[14.5px] row-1 w-[76px]" />
              <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-normal h-[11px] justify-center ml-[13px] mt-[8px] relative row-1 text-[#223158] text-[12px] w-[27px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Filter</p>
              </div>
              <div className="col-1 ml-[52px] mt-[9px] relative row-1 size-[11px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/9d17d3569093e69e2d75ba8ebfa54dd4886aec21.png" />
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full">
            <div className="border border-[#00000033] border-solid content-stretch flex gap-[120px] h-[40px] items-center px-[20px] relative rounded-[4px] shrink-0 w-full">
              <div className="content-stretch flex h-[40px] items-center pr-[16px] py-[8px] relative shrink-0 w-[80px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#00000066] text-[12px] w-[56px]">
                  <p className="leading-[18px]">Order ID</p>
                </div>
              </div>
              <div className="border-[#eaeaea] border-l border-solid content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[121px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Inter font-normal justify-center leading-[0] min-w-px not-italic relative text-[#00000066] text-[12px]">
                  <p className="leading-[18px]">Coin Received</p>
                </div>
              </div>
              <div className="border-[#eaeaea] border-l border-solid content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[123px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Inter font-normal justify-center leading-[0] min-w-px not-italic relative text-[#00000066] text-[12px]">
                  <p className="leading-[18px]">Amount(in USD</p>
                </div>
              </div>
              <div className="border-[#eaeaea] border-l border-solid content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[141px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Inter font-normal justify-center leading-[0] min-w-px not-italic relative text-[#00000066] text-[12px]">
                  <p className="leading-[18px]">Date/Time of Orde</p>
                </div>
              </div>
              <div className="border-[#eaeaea] border-l border-solid content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[138px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Inter font-normal justify-center leading-[0] min-w-px not-italic relative text-[#00000066] text-[12px]">
                  <p className="leading-[18px]">Order Status</p>
                </div>
              </div>
            </div>
            <div className="border-[#0000000d] border-b border-solid content-stretch flex h-[40px] items-center relative shrink-0 w-full">
              <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[24px]" />
              <div className="content-stretch flex items-center pr-[16px] py-[8px] relative shrink-0 w-[196px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">#CQ2301</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">Bitcoin</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[238px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">$24.56</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[261px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] whitespace-nowrap">
                  <p className="leading-[18px]">11/11,22, 19:40 IST</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center pl-[20px] pr-[16px] py-[8px] relative shrink-0 w-[166px]">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#079e48] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Done</p>
                </div>
              </div>
            </div>
            <div className="border-[#0000000d] border-b border-solid content-stretch flex h-[40px] items-center relative shrink-0 w-full">
              <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[24px]" />
              <div className="content-stretch flex items-center pr-[16px] py-[8px] relative shrink-0 w-[196px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">#CT8807</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">USD</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">$14.78</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[261px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] whitespace-nowrap">
                  <p className="leading-[18px]">10/11,22, 19:40 IST</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center pl-[20px] pr-[16px] py-[8px] relative shrink-0 w-[96px]">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#dfa95f] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Pending</p>
                </div>
              </div>
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none rotate-180">
                  <div className="relative size-[19px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/fdc70e9e9dbfe31dd62dab1555d553022f5463f0.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-[#0000000d] border-b border-solid content-stretch flex h-[40px] items-center relative shrink-0 w-full">
              <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[24px]" />
              <div className="content-stretch flex items-center pr-[16px] py-[8px] relative shrink-0 w-[196px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">#CH9713</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">Etherium</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">$25.33</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[261px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] whitespace-nowrap">
                  <p className="leading-[18px]">08/11/22, 17:20 IST</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center pl-[20px] pr-[16px] py-[8px] relative shrink-0 w-[96px]">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#ea3357] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Failed</p>
                </div>
              </div>
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none rotate-180">
                  <div className="relative size-[19px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/fdc70e9e9dbfe31dd62dab1555d553022f5463f0.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-[#0000000d] border-b border-solid content-stretch flex h-[40px] items-center relative shrink-0 w-full">
              <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[24px]" />
              <div className="content-stretch flex items-center pr-[16px] py-[8px] relative shrink-0 w-[196px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">#SI2711</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">Litecoin</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">$27.9</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[261px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] whitespace-nowrap">
                  <p className="leading-[18px]">23/10/22, 10:40 IST</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center pl-[20px] pr-[16px] py-[8px] relative shrink-0 w-[97px]">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#dfa95f] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Pending</p>
                </div>
              </div>
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none rotate-180">
                  <div className="relative size-[19px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/fdc70e9e9dbfe31dd62dab1555d553022f5463f0.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-[#0000000d] border-b border-solid content-stretch flex h-[40px] items-center relative shrink-0 w-full">
              <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[24px]" />
              <div className="content-stretch flex items-center pr-[16px] py-[8px] relative shrink-0 w-[196px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">#CQ2301</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">Bitcoin</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[238px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">$24.56</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[261px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] whitespace-nowrap">
                  <p className="leading-[18px]">11/11,22, 19:40 IST</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center pl-[20px] pr-[16px] py-[8px] relative shrink-0 w-[166px]">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#079e48] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Done</p>
                </div>
              </div>
            </div>
            <div className="border-[#0000000d] border-b border-solid content-stretch flex h-[40px] items-center relative shrink-0 w-full">
              <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[24px]" />
              <div className="content-stretch flex items-center pr-[16px] py-[8px] relative shrink-0 w-[196px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">#CT8807</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">USD</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">$14.78</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[261px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] whitespace-nowrap">
                  <p className="leading-[18px]">10/11,22, 19:40 IST</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center pl-[20px] pr-[16px] py-[8px] relative shrink-0 w-[96px]">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#dfa95f] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Pending</p>
                </div>
              </div>
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none rotate-180">
                  <div className="relative size-[19px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/fdc70e9e9dbfe31dd62dab1555d553022f5463f0.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-[#0000000d] border-b border-solid content-stretch flex h-[40px] items-center relative shrink-0 w-full">
              <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[24px]" />
              <div className="content-stretch flex items-center pr-[16px] py-[8px] relative shrink-0 w-[196px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">#CH9713</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">Etherium</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">$25.33</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[261px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] whitespace-nowrap">
                  <p className="leading-[18px]">08/11/22, 17:20 IST</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center pl-[20px] pr-[16px] py-[8px] relative shrink-0 w-[96px]">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#ea3357] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Failed</p>
                </div>
              </div>
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none rotate-180">
                  <div className="relative size-[19px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/fdc70e9e9dbfe31dd62dab1555d553022f5463f0.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div className="border-[#0000000d] border-b border-solid content-stretch flex h-[40px] items-center relative shrink-0 w-full">
              <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[24px]" />
              <div className="content-stretch flex items-center pr-[16px] py-[8px] relative shrink-0 w-[196px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">#SI2711</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">Litecoin</p>
                </div>
              </div>
              <div className="content-stretch flex items-center px-[16px] py-[8px] relative shrink-0 w-[242px]">
                <div className="[word-break:break-word] flex flex-[1_0_0] flex-col cp-Roboto font-normal justify-center leading-[0] min-w-px relative text-[#202f56] text-[14px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[18px]">$27.9</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center px-[16px] py-[8px] relative shrink-0 w-[261px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] whitespace-nowrap">
                  <p className="leading-[18px]">23/10/22, 10:40 IST</p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center pl-[20px] pr-[16px] py-[8px] relative shrink-0 w-[97px]">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#dfa95f] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Pending</p>
                </div>
              </div>
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none rotate-180">
                  <div className="relative size-[19px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/fdc70e9e9dbfe31dd62dab1555d553022f5463f0.svg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex items-center justify-end px-[24px] py-[8px] relative rounded-[8px] shrink-0 w-full">
            <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0 w-[244px]">
              <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[8px] shrink-0 size-[28px]">
                <div className="flex-[1_0_0] h-full min-w-px relative">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/851851f45f9a77ecc8a0511ad7ff4307a3389f42.svg" />
                </div>
              </div>
              <div className="bg-[#0000000d] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[8px] shrink-0 size-[28px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] text-center whitespace-nowrap">
                  <p className="leading-[18px]">1</p>
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[8px] shrink-0 size-[28px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] text-center whitespace-nowrap">
                  <p className="leading-[18px]">2</p>
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[8px] shrink-0 size-[28px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] text-center whitespace-nowrap">
                  <p className="leading-[18px]">3</p>
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[8px] shrink-0 size-[28px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] text-center whitespace-nowrap">
                  <p className="leading-[18px]">4</p>
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[8px] shrink-0 size-[28px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#202f56] text-[12px] text-center whitespace-nowrap">
                  <p className="leading-[18px]">5</p>
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center p-[4px] relative rounded-[8px] shrink-0 size-[28px]">
                <div className="flex-[1_0_0] h-full min-w-px relative">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/26b79f7db47c02ab5d53c69f321ebe0cc2436e38.svg" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[200px] top-[40px]">
            <div className="absolute contents left-[200px] top-[40px]">
              <div className="absolute h-[296px] left-0 top-0 w-[260px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/a0b1ffdce0245bf7d926d7036b846d8bbb9cbda7.svg" />
              </div>
              <div className="absolute content-stretch flex h-[26.376px] items-center left-[16px] rounded-[20px] top-[13.68px] w-[128px]">
                <div className="[word-break:break-word] flex flex-col cp-Inter font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#000000b3] text-[16px] tracking-[-0.3px] whitespace-nowrap">
                  <p className="leading-[20px]">Filter</p>
                </div>
                <div className="relative shrink-0 size-[24px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/605479107292e94529abda7e2a8308f647ecb9b8.svg" />
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] absolute cp-Inter font-normal inset-[17.53%_62.16%_78.57%_17.84%] leading-[18px] not-italic text-[14px] text-black">
              Choose dates of order/transactions
            </p>
            <div className="-translate-x-1/2 absolute flex h-[24px] items-center justify-center left-[calc(50%-183.77px)] top-[55px] w-[23.703px]">
              <div className="flex-none rotate-180">
                <button className="block cursor-pointer h-[24px] relative w-[23.703px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/4bac4d47d7ed4ab2ed6d83c14dc25fa6ebe67cc4.svg" />
                </button>
              </div>
            </div>
            <div className="absolute bg-white content-stretch flex flex-col gap-[1.274px] items-start left-[213px] overflow-clip pb-[1.274px] pt-[3.185px] rounded-[8.282px] shadow-[0px_2.548px_6.371px_0px_#0000001a] top-[111px] w-[237px]">
              <div className="[word-break:break-word] bg-white h-[28.032px] relative shrink-0 w-full">
                <div className="-translate-y-1/2 absolute content-stretch flex cp-SF_Pro font-[510] gap-[17.839px] items-center leading-[normal] right-[10.19px] text-[#17181f] text-[12.742px] text-center top-[calc(50%-0.65px)]">
                  <p className="h-[15.29px] relative shrink-0 w-[9.556px]" style={{ fontVariationSettings: '"wdth" 100' }}>{`\u{100189}`}</p>
                  <p className="h-[15.29px] relative shrink-0 w-[9.556px]" style={{ fontVariationSettings: '"wdth" 100' }}>{`\u{10018A}`}</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[2.548px] items-center left-[10.19px] text-[#343434] top-[calc(50%-0.65px)] whitespace-nowrap">
                  <p className="cp-Inter font-semibold leading-[15.29px] not-italic relative shrink-0 text-[11.468px] tracking-[-0.1147px]">
                    October 2023
                  </p>
                  <p className="cp-SF_Pro font-[590] leading-[14.016px] relative shrink-0 text-[10.831px] tracking-[-0.3185px]" style={{ fontVariationSettings: '"wdth" 100', fontFeatureSettings: '"ss15" 1' }}>{`\u{10018A}`}</p>
                </div>
              </div>
              <div className="[word-break:break-word] bg-white content-stretch flex cp-Inter font-normal h-[12.742px] items-center justify-between leading-[0] not-italic px-[10.194px] relative shrink-0 text-[#a1a1a1] text-[8.919px] text-center tracking-[0.1115px] uppercase w-full whitespace-nowrap">
                <div className="flex flex-col justify-center relative shrink-0">
                  <p className="leading-[14.016px]">sun</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0">
                  <p className="leading-[14.016px]">mon</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0">
                  <p className="leading-[14.016px]">tue</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0">
                  <p className="leading-[14.016px]">wed</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0">
                  <p className="leading-[14.016px]">thu</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0">
                  <p className="leading-[14.016px]">fri</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0">
                  <p className="leading-[14.016px]">sat</p>
                </div>
              </div>
              <div className="bg-white content-stretch flex flex-col gap-[4.46px] items-start pt-[1.911px] relative shrink-0 w-full">
                <div className="content-stretch flex h-[28.032px] items-start justify-between px-[10.194px] relative shrink-0 w-full">
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]" />
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]" />
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]" />
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]" />
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">1</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">2</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">3</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex h-[28.032px] items-start justify-between px-[10.194px] relative shrink-0 w-full">
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">4</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">5</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">6</p>
                    </div>
                  </div>
                  <div className="bg-[#eee] content-stretch flex flex-col h-[28.032px] items-start justify-center relative rounded-[63.71px] shrink-0">
                    <div className="[word-break:break-word] flex flex-col cp-Inter font-normal justify-center leading-[0] not-italic relative shrink-0 size-[28.032px] text-[#17181f] text-[10.194px] text-center tracking-[-0.051px]">
                      <p className="leading-[15.29px]">7</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">8</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">9</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">10</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex h-[28.032px] items-start justify-between px-[10.194px] relative shrink-0 w-full">
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">11</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">12</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">13</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">14</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">15</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">16</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">17</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex h-[28.032px] items-start justify-between px-[10.194px] relative shrink-0 w-full">
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">18</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">19</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">20</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">21</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">22</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+1.53px)] size-[28.032px] top-[calc(50%-0.02px)]">
                      <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/47a53643dc308f711f162ed21cfe2651e087c4fc.svg" />
                    </div>
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[10.194px] text-center text-white top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">23</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">24</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex h-[28.032px] items-start justify-between px-[10.194px] relative shrink-0 w-full">
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">25</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">26</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">27</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">28</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">29</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]">
                    <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Inter font-normal justify-center leading-[0] left-[calc(50%+1.53px)] not-italic size-[28.032px] text-[#17181f] text-[10.194px] text-center top-[calc(50%-0.02px)] tracking-[-0.051px]">
                      <p className="leading-[15.29px]">30</p>
                    </div>
                  </div>
                  <div className="h-[28.032px] relative shrink-0 w-[25.484px]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex gap-[10px] items-center left-[230px] top-[167px]">
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
            <div className="bg-white col-1 h-[184px] ml-0 mt-0 relative rounded-[12px] row-1 w-[380px]" />
            <p className="[word-break:break-word] col-1 cp-Roboto font-normal leading-[normal] ml-[17px] mt-[14px] relative row-1 text-[#202f56] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              Your Balance
            </p>
            <p className="[word-break:break-word] col-1 cp-Poppins leading-[normal] ml-[251px] mt-[29px] not-italic relative row-1 text-[#202f56] text-[12px] tracking-[0.24px] whitespace-nowrap">
              Conversion
            </p>
            <p className="[word-break:break-word] col-1 cp-Roboto font-medium leading-[normal] ml-[17px] mt-[87px] relative row-1 text-[#707070] text-[10px] tracking-[0.2px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              Last updated Oct 23, 2 pm
            </p>
            <p className="[word-break:break-word] col-1 cp-Roboto font-medium leading-[normal] ml-[153px] mt-[85px] relative row-1 text-[#4a7dff] text-[12px] tracking-[0.24px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              Refresh
            </p>
            <div className="col-1 ml-[251px] mt-[52px] relative row-1 size-[35px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/f2bdde340b888b21b40d0f8867ac849d2487a41e.svg" />
            </div>
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[292px] mt-[52px] place-items-start relative row-1">
              <div className="bg-gradient-to-b col-1 from-[#e086e5] ml-0 mt-0 relative rounded-[12px] row-1 size-[35px] to-[#b585eb]" />
              <p className="[word-break:break-word] col-1 cp-Roboto font-medium h-[16px] leading-[normal] ml-[12px] mt-[6px] relative row-1 text-[20px] text-white w-[9px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                $
              </p>
            </div>
            <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-semibold h-[29px] justify-center ml-[17px] mt-[44px] relative row-1 text-[#202f56] text-[35px] w-[132px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">$742.50</p>
            </div>
            <div className="col-1 h-[12px] ml-[163px] mt-[50px] relative row-1 w-[6px]">
              <div className="absolute inset-[-12.5%_-25%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/1146c833b10837b73316209d42fe5eaa02143c85.svg" />
              </div>
            </div>
            <div className="bg-gradient-to-r col-1 content-stretch drop-shadow-[0px_4px_4.5px_#00000012] flex from-[#e286e4] gap-[10px] items-center justify-center ml-[17px] mt-[125.5px] px-[20px] py-[10px] relative rounded-[100px] row-1 to-[#b284eb] w-[350px]">
              <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Available Wallets</p>
              </div>
              <div className="relative shrink-0 size-[21px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/127fc3b8cea1ce4fad8c2abeef799e495b4505d0.png" />
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col gap-[15px] items-start justify-center px-[20px] py-[10px] relative rounded-[12px] shrink-0 w-[430px]">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
              <p className="[word-break:break-word] cp-Roboto font-semibold leading-[normal] relative shrink-0 text-[#292c31] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                Overview of Assets
              </p>
              <div className="h-[12px] relative shrink-0 w-[6px]">
                <div className="absolute inset-[-12.5%_-25%]">
                  <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/a94a17e9e86d3a733ca22077911bcfe3ee998c42.svg" />
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[10px] items-center justify-center leading-[0] relative shrink-0">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                <div className="col-1 ml-0 mt-0 relative row-1 size-[129px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/2c6cd64aa69cdd4086ea9e3031dad29a97a345d6.svg" />
                </div>
                <div className="col-1 content-stretch flex flex-col gap-[4.135px] h-[57.859px] items-center ml-[20.87px] mt-[36.55px] relative row-1 w-[85.173px]">
                  <p className="[word-break:break-word] cp-Roboto font-semibold leading-[normal] relative shrink-0 text-[9.804px] text-black text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Total Value
                  </p>
                  <p className="[word-break:break-word] cp-Roboto font-semibold leading-[normal] relative shrink-0 text-[16.667px] text-black text-center uppercase whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                    $17,779.32
                  </p>
                  <div className="h-[18.167px] relative shrink-0 w-[59.042px]">
                    <div className="absolute bg-[#bcf3d6] inset-0 rounded-[16.274px]" />
                    <div className="absolute flex inset-[28%_79.49%_32%_20.51%] items-center justify-center" style={{ containerType: "size" }}>
                      <div className="-rotate-90 flex-none h-[0px] w-[100cqh]">
                        <div className="relative size-full">
                          <div className="absolute inset-[-3.9px_-7.29%]">
                            <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/332d8de53be8a889b931645a54595d378cbd1727.svg" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="[word-break:break-word] absolute flex flex-col cp-Roboto font-bold inset-[20.17%_12.82%_15.83%_37.18%] justify-center leading-[0] text-[#079e48] text-[10.597px] text-center" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[normal]">0.18%</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0">
                <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                    <div className="bg-[#f2f5f9] col-1 h-[46px] ml-0 mt-0 relative rounded-[7px] row-1 w-[80px]" />
                    <p className="[word-break:break-word] col-1 cp-Roboto font-semibold leading-[normal] ml-[26px] mt-[20px] relative row-1 text-[#8247e5] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                      5%
                    </p>
                    <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-normal h-[17px] justify-center ml-[10px] mt-[4px] relative row-1 text-[#282828] text-[10px] text-center w-[60px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[28.275px]">Polygon</p>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                    <div className="bg-[#f2f5f9] col-1 h-[46px] ml-0 mt-0 relative rounded-[7px] row-1 w-[80px]" />
                    <p className="[word-break:break-word] col-1 cp-Roboto font-semibold leading-[normal] ml-[21px] mt-[20px] relative row-1 text-[#3468d1] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                      22%
                    </p>
                    <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-normal h-[17px] justify-center ml-[9px] mt-[4px] relative row-1 text-[#282828] text-[10px] text-center w-[62px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[28.275px]">Cardano</p>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                    <div className="bg-[#f2f5f9] col-1 h-[46px] ml-0 mt-0 relative rounded-[7px] row-1 w-[80px]" />
                    <p className="[word-break:break-word] col-1 cp-Roboto font-semibold leading-[normal] ml-[21px] mt-[20px] relative row-1 text-[#f3ba2f] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                      28%
                    </p>
                    <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-normal h-[17px] justify-center ml-[9px] mt-[4px] relative row-1 text-[#282828] text-[10px] text-center w-[62px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[28.275px]">BNB</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                    <div className="bg-[#f2f5f9] col-1 h-[46px] ml-0 mt-0 relative rounded-[7px] row-1 w-[80px]" />
                    <p className="[word-break:break-word] col-1 cp-Roboto font-semibold leading-[normal] ml-[21px] mt-[20px] relative row-1 text-[#454a75] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                      33%
                    </p>
                    <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-normal h-[17px] justify-center ml-[9px] mt-[4px] relative row-1 text-[#282828] text-[10px] text-center w-[62px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[28.275px]">Ethereum</p>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                    <div className="bg-[#f2f5f9] col-1 h-[46px] ml-0 mt-0 relative rounded-[7px] row-1 w-[80px]" />
                    <p className="[word-break:break-word] col-1 cp-Roboto font-semibold leading-[normal] ml-[21px] mt-[20px] relative row-1 text-[#f7931a] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                      54%
                    </p>
                    <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-normal h-[17px] justify-center ml-[9px] mt-[4px] relative row-1 text-[#282828] text-[10px] text-center w-[62px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[28.275px]">Bitcoin</p>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
                    <div className="bg-[#f2f5f9] col-1 h-[46px] ml-0 mt-0 relative rounded-[7px] row-1 w-[80px]" />
                    <p className="[word-break:break-word] col-1 cp-Roboto font-semibold leading-[normal] ml-[21px] mt-[20px] relative row-1 text-[#f71ab9] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                      23%
                    </p>
                    <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-normal h-[17px] justify-center ml-[9px] mt-[4px] relative row-1 text-[#282828] text-[10px] text-center w-[62px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[28.275px]">Solana</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="grid-cols-[max-content] grid-rows-[max-content] h-full inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="bg-white col-1 h-[187px] ml-0 mt-0 relative rounded-[12px] row-1 w-[374px]" />
              <p className="[word-break:break-word] col-1 cp-Poppins h-[30.489px] leading-[normal] ml-[20px] mt-[7.11px] not-italic relative row-1 text-[#202f56] text-[20px] w-[52px]">
                Stats
              </p>
              <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[200px] mt-[46.75px] place-items-start relative row-1">
                <div className="bg-white col-1 h-[125.005px] ml-0 mt-0 relative rounded-[12px] row-1 shadow-[0px_0px_4px_0px_#0000001a] w-[156px]" />
                <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-medium h-[16.261px] justify-center ml-[23px] mt-[57.93px] relative row-1 text-[#202f56] text-[14px] text-center w-[110px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Total Sales</p>
                </div>
                <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-semibold h-[35.571px] justify-center ml-[6px] mt-[78.26px] relative row-1 text-[#202f56] text-[30px] w-[73px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">2541</p>
                </div>
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[84px] mt-[84.35px] place-items-start relative row-1">
                  <div className="bg-white col-1 h-[24.391px] ml-0 mt-0 relative rounded-[12px] row-1 w-[66px]" />
                  <div className="col-1 flex h-[9.757px] items-center justify-center ml-[10px] mt-[6.83px] relative row-1 w-0">
                    <div className="flex-none rotate-90">
                      <div className="h-0 relative w-[9.757px]">
                        <div className="absolute inset-[-5.15px_-7.17%]">
                          <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/07b5f7ddee80b948680285eccb554214729b3fda.svg" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-bold h-[15.61px] justify-center ml-[20px] mt-[4.92px] relative row-1 text-[#d8494a] text-[14px] text-center w-[39px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    <p className="leading-[normal]">2.05%</p>
                  </div>
                </div>
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[59px] mt-[10.16px] place-items-start relative row-1">
                  <div className="col-1 h-[38.62px] ml-0 mt-0 relative row-1 w-[38px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/7d9c3ad215e0432db1a7fefeb9bd905c6888e469.svg" />
                  </div>
                  <div className="col-1 h-[23.448px] ml-[7.92px] mt-[8.28px] relative rounded-[12px] row-1 w-[23.071px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src="/cryptopool/cf13b3fb3c48379ac934f800c94ed79ef956f662.png" />
                  </div>
                </div>
              </div>
              <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[46.75px] place-items-start relative row-1">
                <div className="bg-white col-1 h-[125.005px] ml-0 mt-0 relative rounded-[12px] row-1 shadow-[0px_0px_4px_0px_#0000001a] w-[156px]" />
                <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-medium h-[16.261px] justify-center ml-[23px] mt-[57.93px] relative row-1 text-[#202f56] text-[14px] text-center w-[110px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Total Income</p>
                </div>
                <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-semibold h-[35.571px] justify-center ml-[6px] mt-[79.27px] relative row-1 text-[#202f56] text-[30px] w-[73px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">$23K</p>
                </div>
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[84px] mt-[85.37px] place-items-start relative row-1">
                  <div className="bg-white col-1 h-[24.391px] ml-0 mt-0 relative rounded-[12px] row-1 w-[66px]" />
                  <div className="col-1 flex h-[9.757px] items-center justify-center ml-[10px] mt-[6.83px] relative row-1 w-0">
                    <div className="-rotate-90 flex-none">
                      <div className="h-0 relative w-[9.757px]">
                        <div className="absolute inset-[-5.15px_-7.17%]">
                          <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/71ad571ef48cf242988fd6e4297fdc7127054927.svg" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] col-1 flex flex-col cp-Roboto font-bold h-[15.61px] justify-center ml-[20px] mt-[4.92px] relative row-1 text-[#079e48] text-[14px] text-center w-[39px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                    <p className="leading-[normal]">4.05%</p>
                  </div>
                </div>
                <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[59px] mt-[10.16px] place-items-start relative row-1">
                  <div className="col-1 h-[38.62px] ml-0 mt-0 relative row-1 w-[38px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/c44cd69d3cba7623cfbbd6ddc5288df7f5c0d316.svg" />
                  </div>
                  <div className="col-1 h-[23.448px] ml-[8.37px] mt-[8.28px] relative row-1 w-[23.071px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/b6f27909afacf2cfaf039c3283adb6c3388b47fd.png" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-white border-[#0000001a] border-r border-solid bottom-0 left-0 top-0 w-[212px]">
        <div className="absolute h-[60px] left-[24px] top-[14px] w-[157.975px]">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img data-zoom="off" draggable={false} alt="" className="absolute h-[263.29%] left-0 max-w-none top-[-55.7%] w-full" src="/cryptopool/43ef5be24a57c54c5b6dd22ff326aab5c4fbce64.png" />
          </div>
        </div>
        <div className="absolute contents left-[52px] top-[914px]">
          <p className="[word-break:break-word] absolute cp-Roboto font-normal leading-[1.4] left-[85px] text-[#7c7c7a] text-[16px] top-[914px] w-[77px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            Logout
          </p>
          <div className="absolute contents left-[52px] top-[916px]">
            <div className="absolute h-[16px] left-[52px] top-[916px] w-[5.333px]">
              <div className="absolute inset-[-5.56%_-16.67%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/b70fd032258561166e008a221d0e39550e6e898d.svg" />
              </div>
            </div>
            <div className="absolute h-[8.889px] left-[63.56px] top-[919.56px] w-[4.444px]">
              <div className="absolute inset-[-10%_-20%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/c95a106a5eda5c9eb742780309641245318a7e99.svg" />
              </div>
            </div>
            <div className="absolute h-0 left-[57.33px] top-[924px] w-[10.667px]">
              <div className="absolute inset-[-0.89px_-8.33%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/afe6afa031f6dc00217eb06c9b9c4afe9ee3cb5a.svg" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[53.37px] top-[370px]">
          <div className="absolute contents left-[53.37px] top-[370px]">
            <div className="absolute h-[9.903px] left-[56.61px] top-[370px] w-[10.524px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/f3aa8ec0e8b00d7a31cd62c6731bd41ae4b50fc7.svg" />
            </div>
            <div className="absolute h-[9.663px] left-[53.37px] top-[380.38px] w-[17px]">
              <div className="absolute inset-[-9.07%_-5.15%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/49fb7fa4a24cc17c1bae39c901b13307077fe67e.svg" />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] absolute cp-Roboto font-normal h-[20.998px] leading-[1.4] left-[87.99px] text-[#585858] text-[16px] top-[371px] w-[100.712px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            Profile
          </p>
        </div>
        <div className="absolute contents left-[52.33px] top-[206px]">
          <div className="absolute contents left-[52.33px] top-[206px]">
            <div className="absolute h-[5.17px] left-[57.08px] top-[208.2px] w-[9.5px]">
              <div className="absolute inset-[-17.25%_-9.39%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/e238f2650a79a916f43b13a399ef46142634c3a2.svg" />
              </div>
            </div>
            <div className="absolute h-[19.919px] left-[52.33px] top-[206px] w-[19px]">
              <div className="absolute inset-[-4.48%_-4.69%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/7d8f2e32943bae1e6192bc23572b35b40667a663.svg" />
              </div>
            </div>
            <div className="absolute h-[5.03px] left-[52.61px] top-[210.94px] w-[18.43px]">
              <div className="absolute inset-[-17.73%_-4.84%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/9218217761ced86aa407c26941ed98f767c66448.svg" />
              </div>
            </div>
            <div className="absolute h-[10.041px] left-[61.83px] top-[215.96px] w-0">
              <div className="absolute inset-[-8.88%_-0.89px]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/b74963cc8ac51e9d97e7bb45d9180f71f6dc5862.svg" />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] absolute cp-Roboto font-normal leading-[1.4] left-[87.99px] text-[#585858] text-[16px] top-[206px] w-[50.356px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            Orders
          </p>
        </div>
        <div className="absolute contents left-[24px] top-[102px]">
          <div className="absolute bg-white h-[50px] left-[24px] rounded-[8.393px] shadow-[0px_0px_8.393px_0px_#0000001a] top-[102px] w-[171px]" />
          <div className="absolute contents left-[52.33px] top-[116.58px]">
            <div className="absolute h-[20px] left-[52.33px] top-[116.58px] w-[19px]">
              <div className="absolute inset-[-4.46%_-4.69%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/27a3dba072bce32480a52e296527dd839f5e3390.svg" />
              </div>
            </div>
            <div className="absolute h-[10px] left-[58.66px] top-[126.58px] w-[6.333px]">
              <div className="absolute inset-[-8.92%_-14.08%]">
                <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/b252ea6403ef41b94d5a0e3b739fd0c1fa334a89.svg" />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] absolute cp-Roboto font-medium h-[20.852px] leading-[1.4] left-[87.99px] text-[#b284eb] text-[16px] top-[116.58px] w-[81.828px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            Dashboard
          </p>
        </div>
        <div className="absolute content-stretch flex gap-[16px] items-center left-[28px] pl-[24px] top-[289px]">
          <div className="relative shrink-0 size-[20.148px]">
            <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/3bc9c93c85ab90b2f52fec0d1a50f185cb229b96.svg" />
          </div>
          <p className="[word-break:break-word] cp-Roboto font-normal leading-[1.4] relative shrink-0 text-[#585858] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            Reports
          </p>
        </div>
      </div>
      <div className="absolute bg-white border-[#0000001a] border-b border-solid h-[72px] left-[212px] overflow-clip right-0 top-0">
        <div className="absolute bottom-[19px] content-stretch flex gap-[8px] h-[35px] items-center left-[1000px] px-[4px] py-[2px] right-[44px] rounded-[8px]">
          <div className="content-stretch flex gap-[8px] h-[24px] items-center pl-[4px] pr-[8px] py-[4px] relative rounded-[8px] shrink-0 w-[146px]">
            <div className="bg-[#c386ea] overflow-clip relative rounded-[4px] shrink-0 size-[29px]">
              <p className="[word-break:break-word] absolute cp-Open_Sans font-bold inset-[20.69%_0_27.59%_-3.45%] leading-[normal] text-[10.909px] text-center text-white" style={{ fontVariationSettings: '"wdth" 100' }}>
                YR
              </p>
            </div>
            <p className="[word-break:break-word] cp-Inter font-normal leading-[20px] not-italic relative shrink-0 text-[#202f56] text-[14px] whitespace-nowrap">
              Yamparala Rahul
            </p>
          </div>
          <div className="-translate-y-1/2 absolute flex items-center justify-center right-[5px] size-[20px] top-[calc(50%+0.5px)]">
            <div className="-rotate-90 flex-none">
              <div className="relative size-[20px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/0f3ca8af137a925bbebeda1bdd8b695a2cfa0486.svg" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[30px] top-[18px]">
          <div className="absolute left-[30px] size-[33px] top-[18px]">
            <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/4a852d57c72ccbd87275a660695ad11bf6c7cf08.svg" />
          </div>
          <div className="-translate-x-1/2 absolute flex h-[12px] items-center justify-center left-[calc(50%-569px)] top-[28px] w-[6px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[12px] relative w-[6px]">
                <div className="absolute inset-[-12.5%_-25%]">
                  <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/fe0bc9c255fa6e510cf71da7948dfce24177be38.svg" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents left-[80px] top-[18px]">
          <div className="absolute flex items-center justify-center left-[80px] size-[33px] top-[18px]">
            <div className="flex-none rotate-180">
              <div className="relative size-[33px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/4a852d57c72ccbd87275a660695ad11bf6c7cf08.svg" />
              </div>
            </div>
          </div>
          <div className="-translate-x-1/2 absolute flex h-[12px] items-center justify-center left-[calc(50%-516px)] top-[29px] w-[6px]">
            <div className="-scale-y-100 flex-none">
              <div className="h-[12px] relative w-[6px]">
                <div className="absolute inset-[-12.5%_-25%]">
                  <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/fe0bc9c255fa6e510cf71da7948dfce24177be38.svg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
