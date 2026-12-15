/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
import Dashboard from "./Dashboard";
export default function Wallets() {
  return (
    <div className="bg-[#f2f5f9] overflow-clip relative rounded-[2px] size-full">
      <Dashboard />
      <div className="absolute backdrop-blur-[7px] bg-[#ffffff33] h-[837px] left-[216px] top-[74px] w-[1228px]" />
      <div className="-translate-x-1/2 absolute bg-white border border-solid border-white content-stretch flex flex-col gap-[16px] items-start justify-center left-[calc(50%+94.5px)] p-[20px] rounded-[10px] top-[258px] w-[941px]">
        <div className="content-stretch flex flex-col gap-[10px] items-start justify-center relative shrink-0 w-full">
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0">
              <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#111927] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">Wallets</p>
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
          <div className="[word-break:break-word] flex flex-col cp-Roboto font-normal justify-center leading-[0] relative shrink-0 text-[#111927] text-[14px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            <p className="leading-[normal]">Select your desired crypto wallet that you want to deposit/withdraw</p>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[16px] h-[313px] items-center overflow-clip p-[4px] relative rounded-[4px] shrink-0 w-full">
          <div className="[word-break:break-word] bg-[#f9f9f9] content-stretch flex cp-Roboto font-normal items-center justify-between leading-[0] px-[20px] py-[10px] relative rounded-[4px] shrink-0 text-[#808080] text-[14px] w-full">
            <div className="flex flex-col justify-center relative shrink-0 w-[191px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Wallet</p>
            </div>
            <div className="flex flex-col justify-center relative shrink-0 text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Available</p>
            </div>
            <div className="flex flex-col justify-center relative shrink-0 text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Pending</p>
            </div>
            <div className="flex flex-col justify-center relative shrink-0 text-center w-[252px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Action</p>
            </div>
          </div>
          <div className="bg-white border-[#e7e7e7] border-b border-solid content-stretch flex items-center justify-between pb-[6px] pt-[2px] px-[20px] relative shrink-0 w-full">
            <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
              <div className="relative rounded-[200000px] shrink-0 size-[42px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[200000px] size-full" src="/cryptopool/a3f42e1df3c9f394b40635ec8ac42a46a5cd15ad.png" />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col cp-Roboto font-normal items-start justify-center leading-[0] relative shrink-0">
                <div className="flex flex-col justify-center relative shrink-0 text-[#111926] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">{`Matic Wallet `}</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0 text-[#11192699] text-[14px] w-[131px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Polygon Wallet</p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] relative shrink-0 text-[#111926] whitespace-nowrap">
              <div className="flex flex-col cp-Roboto font-normal justify-center relative shrink-0 text-[14px] text-center" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">103.9999 MATIC</p>
              </div>
              <div className="flex flex-col cp-Roboto font-light justify-center relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">104.01 USD</p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] relative shrink-0 text-[#111926] whitespace-nowrap">
              <div className="flex flex-col cp-Roboto font-normal justify-center relative shrink-0 text-[14px] text-center" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">103.9999 MATIC</p>
              </div>
              <div className="flex flex-col cp-Roboto font-light justify-center relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">104.01 USD</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0">
              <div className="bg-white border-[#b8b8b8] border-[1.4px] border-solid content-stretch flex gap-[10px] items-center justify-center px-[20px] py-[10px] relative rounded-[10px] shrink-0">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#b8b8b8] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">{`Withdraw `}</p>
                </div>
                <div className="flex items-center justify-center relative shrink-0 size-[12px]">
                  <div className="-rotate-45 flex-none">
                    <div className="h-0 relative w-[16.971px]">
                      <div className="absolute inset-[-7.36px_-5.89%_-7.36px_0]">
                        <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/35acc5044337858f23224fecf9af0d4dab8fc774.svg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border-[#6d80f3] border-[1.4px] border-solid content-stretch flex gap-[10px] items-center justify-center px-[20px] py-[10px] relative rounded-[10px] shrink-0">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#6d80f3] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">{`Deposit `}</p>
                </div>
                <div className="flex items-center justify-center relative shrink-0 size-[12px]">
                  <div className="-rotate-45 flex-none">
                    <div className="h-0 relative w-[16.971px]">
                      <div className="absolute inset-[-7.36px_0_-7.36px_-5.89%]">
                        <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/a9290ff118be914c8f128618f47fb635224f2d8a.svg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border-[#e7e7e7] border-b border-solid content-stretch flex items-center justify-between pb-[6px] pt-[2px] px-[20px] relative shrink-0 w-full">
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
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] relative shrink-0 text-[#111926] whitespace-nowrap">
              <div className="flex flex-col cp-Roboto font-normal justify-center relative shrink-0 text-[14px] text-center" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">103.9999 ETH</p>
              </div>
              <div className="flex flex-col cp-Roboto font-light justify-center relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">104.01 USD</p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] relative shrink-0 text-[#111926] whitespace-nowrap">
              <div className="flex flex-col cp-Roboto font-normal justify-center relative shrink-0 text-[14px] text-center" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">103.9999 ETH</p>
              </div>
              <div className="flex flex-col cp-Roboto font-light justify-center relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">104.01 USD</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0">
              <div className="bg-white border-[#6d80f3] border-[1.4px] border-solid content-stretch flex gap-[10px] items-center justify-center px-[20px] py-[10px] relative rounded-[10px] shrink-0">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#6d80f3] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">{`Withdraw `}</p>
                </div>
                <div className="flex items-center justify-center relative shrink-0 size-[12px]">
                  <div className="-rotate-45 flex-none">
                    <div className="h-0 relative w-[16.971px]">
                      <div className="absolute inset-[-7.36px_-5.89%_-7.36px_0]">
                        <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/f6f2d9816f701a9a3a27477671025810da2f8437.svg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border-[#6d80f3] border-[1.4px] border-solid content-stretch flex gap-[10px] items-center justify-center px-[20px] py-[10px] relative rounded-[10px] shrink-0">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#6d80f3] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">{`Deposit `}</p>
                </div>
                <div className="flex items-center justify-center relative shrink-0 size-[12px]">
                  <div className="-rotate-45 flex-none">
                    <div className="h-0 relative w-[16.971px]">
                      <div className="absolute inset-[-7.36px_0_-7.36px_-5.89%]">
                        <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/a9290ff118be914c8f128618f47fb635224f2d8a.svg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border-[#e7e7e7] border-b border-solid content-stretch flex items-center justify-between pb-[6px] pt-[2px] px-[20px] relative shrink-0 w-full">
            <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
              <div className="relative rounded-[200000px] shrink-0 size-[42px]">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[200000px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute h-[124.68%] left-[-32.91%] max-w-none top-[-12.01%] w-[166.25%]" src="/cryptopool/0c162b8c6374499b423eccdbe9899f1524511651.png" />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col cp-Roboto font-normal items-start justify-center leading-[0] relative shrink-0">
                <div className="flex flex-col justify-center relative shrink-0 text-[#111926] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Tron Wallet</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0 text-[#11192699] text-[14px] w-[131px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">TRC-20 Wallet</p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] relative shrink-0 text-[#111926] whitespace-nowrap">
              <div className="flex flex-col cp-Roboto font-normal justify-center relative shrink-0 text-[14px] text-center" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">103.9999 TRC</p>
              </div>
              <div className="flex flex-col cp-Roboto font-light justify-center relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">104.01 USD</p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] relative shrink-0 text-[#111926] whitespace-nowrap">
              <div className="flex flex-col cp-Roboto font-normal justify-center relative shrink-0 text-[14px] text-center" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">103.9999 TRC</p>
              </div>
              <div className="flex flex-col cp-Roboto font-light justify-center relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">104.01 USD</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0">
              <div className="bg-white border-[#6d80f3] border-[1.4px] border-solid content-stretch flex gap-[10px] items-center justify-center px-[20px] py-[10px] relative rounded-[10px] shrink-0">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#6d80f3] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">{`Withdraw `}</p>
                </div>
                <div className="flex items-center justify-center relative shrink-0 size-[12px]">
                  <div className="-rotate-45 flex-none">
                    <div className="h-0 relative w-[16.971px]">
                      <div className="absolute inset-[-7.36px_-5.89%_-7.36px_0]">
                        <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/f6f2d9816f701a9a3a27477671025810da2f8437.svg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border-[#6d80f3] border-[1.4px] border-solid content-stretch flex gap-[10px] items-center justify-center px-[20px] py-[10px] relative rounded-[10px] shrink-0">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#6d80f3] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">{`Deposit `}</p>
                </div>
                <div className="flex items-center justify-center relative shrink-0 size-[12px]">
                  <div className="-rotate-45 flex-none">
                    <div className="h-0 relative w-[16.971px]">
                      <div className="absolute inset-[-7.36px_0_-7.36px_-5.89%]">
                        <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/a9290ff118be914c8f128618f47fb635224f2d8a.svg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border-[#e7e7e7] border-b border-solid content-stretch flex items-center justify-between pb-[6px] pt-[2px] px-[20px] relative shrink-0 w-full">
            <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
              <div className="relative rounded-[200000px] shrink-0 size-[42px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[200000px] size-full" src="/cryptopool/e42aa6a99000517e8086f47949002a08602df94f.png" />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col cp-Roboto font-normal items-start justify-center leading-[0] relative shrink-0">
                <div className="flex flex-col justify-center relative shrink-0 text-[#111926] text-[18px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Solana Wallet</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0 text-[#11192699] text-[14px] w-[131px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">Solana</p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] relative shrink-0 text-[#111926] whitespace-nowrap">
              <div className="flex flex-col cp-Roboto font-normal justify-center relative shrink-0 text-[14px] text-center" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">103.9999 SOL</p>
              </div>
              <div className="flex flex-col cp-Roboto font-light justify-center relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">104.01 USD</p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end justify-center leading-[0] relative shrink-0 text-[#111926] whitespace-nowrap">
              <div className="flex flex-col cp-Roboto font-normal justify-center relative shrink-0 text-[14px] text-center" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">103.9999 SOL</p>
              </div>
              <div className="flex flex-col cp-Roboto font-light justify-center relative shrink-0 text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                <p className="leading-[normal]">104.01 USD</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0">
              <div className="bg-white border-[#6d80f3] border-[1.4px] border-solid content-stretch flex gap-[10px] items-center justify-center px-[20px] py-[10px] relative rounded-[10px] shrink-0">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#6d80f3] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">{`Withdraw `}</p>
                </div>
                <div className="flex items-center justify-center relative shrink-0 size-[12px]">
                  <div className="-rotate-45 flex-none">
                    <div className="h-0 relative w-[16.971px]">
                      <div className="absolute inset-[-7.36px_-5.89%_-7.36px_0]">
                        <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/f6f2d9816f701a9a3a27477671025810da2f8437.svg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border-[#6d80f3] border-[1.4px] border-solid content-stretch flex gap-[10px] items-center justify-center px-[20px] py-[10px] relative rounded-[10px] shrink-0">
                <div className="[word-break:break-word] flex flex-col cp-Roboto font-medium justify-center leading-[0] relative shrink-0 text-[#6d80f3] text-[16px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
                  <p className="leading-[normal]">{`Deposit `}</p>
                </div>
                <div className="flex items-center justify-center relative shrink-0 size-[12px]">
                  <div className="-rotate-45 flex-none">
                    <div className="h-0 relative w-[16.971px]">
                      <div className="absolute inset-[-7.36px_0_-7.36px_-5.89%]">
                        <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/a9290ff118be914c8f128618f47fb635224f2d8a.svg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
