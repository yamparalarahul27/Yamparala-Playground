/* eslint-disable @next/next/no-img-element -- Fixed-size local Figma assets */
import { QRCodeSVG } from "qrcode.react";
export default function PaymentDetails() {
  return (
    <div className="bg-white overflow-clip relative rounded-[10px] size-full">
      <div className="absolute contents left-[20px] top-[44px]">
        <div className="absolute left-[20px] size-[34px] top-[44px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/e5ec54d607be66f5370ad43fa2a55fa30bf33d99.svg" />
        </div>
        <div className="absolute left-[25px] size-[24px] top-[49px]">
          <div className="absolute flex inset-[20.83%_35.42%] items-center justify-center" style={{ containerType: "size" }}>
            <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
              <div className="relative size-full">
                <div className="absolute inset-[-17.86%_-8.93%]">
                  <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/a5d685ef722c36262631415ed911280806be9359.svg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-gradient-to-r from-[#af82ea] h-[31px] left-0 to-[#e284e2] top-0 w-[375px]" />
      <div className="absolute bg-gradient-to-r bottom-0 from-[#af82ea] h-[31px] left-0 to-[#e284e2] w-[375px]" />
      <p className="[word-break:break-word] absolute cp-Roboto font-medium leading-[normal] left-[115px] text-[#747474] text-[18px] top-[51px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        Payment Gateway
      </p>
      <p className="[word-break:break-word] absolute cp-Poppins leading-[normal] left-[153px] not-italic text-[#27365d] text-[16px] top-[196px] tracking-[0.32px] whitespace-nowrap">
        Scan QR
      </p>
      <p className="[word-break:break-word] absolute cp-Poppins leading-[normal] left-[180px] not-italic text-[#656565] text-[14px] top-[450px] tracking-[0.28px] whitespace-nowrap">
        or
      </p>
      <div className="absolute border border-[#e9e9e9] border-solid left-[78px] rounded-[24px] size-[220px] top-[228px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]">
          <QRCodeSVG value="CryptoPool demo only. No payment address." className="absolute inset-0 size-full" />
        </div>
      </div>
      <p className="[word-break:break-word] absolute cp-Poppins leading-[normal] left-[88px] not-italic text-[#27365d] text-[16px] top-[468px] tracking-[0.32px] whitespace-nowrap">
        Send to Wallet Address
      </p>
      <div className="absolute contents left-[32px] top-[502px]">
        <div className="absolute border border-[#c2c2c2] border-solid h-[43px] left-[32px] rounded-[4px] top-[502px] w-[175px]" />
        <p className="[word-break:break-word] absolute cp-Poppins leading-[normal] left-[73px] not-italic text-[#27365d] text-[14px] top-[513px] tracking-[0.28px] whitespace-nowrap">
          DEMO-WALLET-ONLY...
        </p>
        <div className="absolute left-[38px] size-[22px] top-[513px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/80d74290b85cbd728320678b7b919e9f4901dc9c.png" />
        </div>
      </div>
      <div className="absolute border border-[#c2c2c2] border-solid h-[40px] left-[32px] rounded-[4px] top-[573px] w-[250px]" />
      <p className="[word-break:break-word] absolute cp-Poppins leading-[normal] left-[32px] not-italic text-[#27365d] text-[10px] top-[556px] tracking-[0.2px] whitespace-nowrap">
        Dest. tag
      </p>
      <div className="absolute contents left-[216px] top-[502px]">
        <div className="absolute flex h-[43px] items-center justify-center left-[216px] top-[502px] w-[57px]">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="border border-[#b183ea] border-solid h-[43px] relative rounded-[4px] w-[57px]" />
          </div>
        </div>
        <p className="[word-break:break-word] absolute cp-Poppins leading-[normal] left-[234px] not-italic text-[#27365d] text-[8px] top-[530px] tracking-[0.16px] whitespace-nowrap">
          Copy
        </p>
        <div className="absolute left-[233px] size-[21px] top-[507px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/2da9bec81c3477afc03f24de951db0b7081ae147.png" />
        </div>
      </div>
      <div className="absolute contents left-[286px] top-[573px]">
        <div className="absolute flex h-[40px] items-center justify-center left-[286px] top-[573px] w-[53.023px]">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="border-[#b183ea] border-[0.93px] border-solid h-[40px] relative rounded-[3.721px] w-[53.023px]" />
          </div>
        </div>
        <p className="[word-break:break-word] absolute cp-Poppins leading-[normal] left-[302.74px] not-italic text-[#27365d] text-[7.442px] top-[599.05px] tracking-[0.1488px] whitespace-nowrap">
          Copy
        </p>
        <div className="absolute left-[301.81px] size-[19.535px] top-[577.65px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/2da9bec81c3477afc03f24de951db0b7081ae147.png" />
        </div>
      </div>
      <div className="absolute contents left-[282px] top-[502px]">
        <div className="absolute flex h-[43px] items-center justify-center left-[282px] top-[502px] w-[57px]">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="border border-[#b183ea] border-solid h-[43px] relative rounded-[4px] w-[57px]" />
          </div>
        </div>
        <p className="[word-break:break-word] absolute cp-Poppins leading-[normal] left-[289px] not-italic text-[#27365d] text-[8px] top-[530px] tracking-[0.16px] whitespace-nowrap">
          Metamask
        </p>
        <div className="absolute left-[300px] size-[24px] top-[504px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/7b450756bb1d13c9da42ec2c824da8eaa77659d8.png" />
        </div>
      </div>
      <div className="absolute bg-white border border-[#d8d8d8] border-solid h-[93px] left-[29px] rounded-[10px] top-[92px] w-[317px]" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute cp-Poppins leading-[0] left-[186.5px] not-italic text-[#27365d] text-[0px] text-center top-[97px] tracking-[0.4px] whitespace-nowrap">
        <span className="cp-Poppins leading-[normal] text-[20px]">Paying:</span>
        <span className="leading-[normal] text-[20px]">{` `}</span>
        <span className="cp-Poppins leading-[normal] text-[20px]">$742.50</span>
      </p>
      <p className="-translate-x-1/2 [word-break:break-word] absolute cp-Poppins leading-[0] left-[174.5px] not-italic text-[#27365d] text-[0px] text-center top-[133px] tracking-[0.36px] whitespace-nowrap">
        <span className="cp-Poppins leading-[normal] text-[18px]">By Bitcoin:</span>
        <span className="leading-[normal] text-[18px]">{` `}</span>
        <span className="cp-Poppins leading-[normal] text-[18px]">0.0070139 BTC*</span>
      </p>
      <p className="[word-break:break-word] absolute cp-Roboto font-normal leading-[normal] left-[102px] text-[#acacac] text-[8px] top-[168px] tracking-[0.16px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
        *The price is inclusive of platfrom commision
      </p>
      <div className="absolute bottom-[50px] contents left-[29px]">
        <p className="[word-break:break-word] absolute bottom-[68px] cp-Roboto font-medium leading-[normal] left-[246px] text-[#5ab2e3] text-[10px] translate-y-full whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>{`Terms & Conditions`}</p>
        <p className="[word-break:break-word] absolute bottom-[83px] cp-Roboto font-medium leading-[normal] left-[246px] text-[#5ab2e3] text-[10px] translate-y-full whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>{`Help & Privacy Policy`}</p>
        <p className="[word-break:break-word] absolute bottom-[141px] cp-Poppins leading-[0] left-[64px] not-italic text-[#4b4b4b] text-[10px] tracking-[0.2px] translate-y-full whitespace-nowrap">
          <span className="leading-[normal]">{`In case of transaction fail, go to `}</span>
          <span className="leading-[normal] text-[#5ab2e3]">Support Center</span>
        </p>
        <p className="[word-break:break-word] absolute bottom-[123px] cp-Poppins leading-[0] left-[45px] not-italic text-[#4b4b4b] text-[10px] tracking-[0.2px] translate-y-full whitespace-nowrap">
          <span className="leading-[normal]">{`If it is taking time, you can check the status on this `}</span>
          <span className="leading-[normal] text-[#5ab2e3]">link</span>
        </p>
        <div className="absolute bottom-[98.5px] h-0 left-[157px] w-[54.009px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/f435e410f0929dbd65b23ac9a37e2e47d56a9e1e.svg" />
          </div>
        </div>
        <div className="absolute bottom-[50px] contents left-[29px]">
          <div className="absolute bottom-[50px] h-[41px] left-[29px] w-[105.284px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img data-zoom="off" draggable={false} alt="" className="absolute h-[256.79%] left-0 max-w-none top-[-51.85%] w-full" src="/cryptopool/43ef5be24a57c54c5b6dd22ff326aab5c4fbce64.png" />
            </div>
          </div>
          <p className="[word-break:break-word] absolute bottom-[88.78px] cp-Roboto font-medium leading-[normal] left-[71.11px] text-[#b4b4b4] text-[6.649px] translate-y-full whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>{`Powered by `}</p>
        </div>
      </div>
      <div className="absolute contents left-[35px] top-[630px]">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col cp-Montserrat font-semibold justify-center leading-[0] left-[68px] text-[#a0a0a0] text-[16px] top-[642px] whitespace-nowrap">
          <p className="not-italic">
            <span className="cp-Poppins leading-[normal]">Payment expires in</span>
            <span className="cp-Poppins leading-[normal]">{` `}</span>
            <span className="cp-Poppins leading-[normal] text-[#5eb916]">10 : 00</span>
            <span className="cp-Poppins leading-[normal]">{` `}</span>
            <span className="cp-Poppins leading-[normal]">Minutes</span>
          </p>
        </div>
        <div className="absolute left-[35px] size-[20px] top-[632px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/b03fefc8a166bd1334dfad49c9cde0365b37eb7a.png" />
        </div>
      </div>
      <div className="absolute border border-[#0000001a] border-solid content-stretch flex flex-col gap-[10px] items-start left-[32px] px-[10px] py-[8px] rounded-[4px] top-[674px] w-[311px]">
        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
          <p className="[word-break:break-word] cp-Poppins leading-[normal] not-italic relative shrink-0 text-[#27365d] text-[14px] tracking-[0.28px] whitespace-nowrap">
            Additional Information
          </p>
          <div className="flex items-center justify-center leading-[0] relative shrink-0 size-[24px]">
            <div className="-rotate-90 flex-none">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative">
                <div className="col-1 ml-0 mt-0 relative row-1 size-[24px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/cryptopool/b49494f128780e883bac0e7b0d7c2f377ea62130.svg" />
                </div>
                <div className="col-1 ml-[3.53px] mt-[3.53px] relative row-1 size-[16.941px]">
                  <div className="absolute flex inset-[20.83%_35.42%] items-center justify-center" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
                      <div className="relative size-full">
                        <div className="absolute inset-[-25.3%_-12.65%]">
                          <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/cryptopool/eda1b8aad5e116c0316eb12294781f49e40d8dff.svg" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] bg-white h-[274px] leading-[0] overflow-clip relative rounded-[10px] shadow-[0px_0px_8px_0px_#0000001a] shrink-0 w-[293px]">
          <div className="absolute contents left-[13px] text-[#3d3d3d] top-[10px]">
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-medium justify-center left-[13px] text-[14px] top-[18px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Payment Details</p>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-normal justify-center left-[13px] text-[10px] top-[44px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <ul>
                <li className="list-disc ms-[15px]">
                  <span className="leading-[normal]">Price</span>
                </li>
              </ul>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-normal justify-center left-[13px] text-[10px] top-[62px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <ul>
                <li className="list-disc ms-[15px]">
                  <span className="leading-[normal]">Exchange rate</span>
                </li>
              </ul>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-normal justify-center left-[13px] text-[10px] top-[82px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <ul>
                <li className="list-disc ms-[15px]">
                  <span className="leading-[normal]">Subtotal</span>
                </li>
              </ul>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-normal justify-center left-[13px] text-[10px] top-[103px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <ul>
                <li className="list-disc ms-[15px]">
                  <span className="leading-[normal]">Service total</span>
                </li>
              </ul>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-normal justify-center left-[13px] text-[10px] top-[123px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <ul>
                <li className="list-disc ms-[15px]">
                  <span className="leading-[normal]">Total</span>
                </li>
              </ul>
            </div>
            <div className="-translate-x-full -translate-y-1/2 absolute flex flex-col cp-Roboto font-medium h-[14px] justify-center left-[275px] text-[10px] text-right top-[121px] w-[87px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">0.045673948 ETH</p>
            </div>
            <div className="-translate-x-full -translate-y-1/2 absolute flex flex-col cp-Roboto font-medium justify-center left-[275px] text-[10px] text-right top-[102px] w-[107px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">0.000357738 ETH</p>
            </div>
            <div className="-translate-x-full -translate-y-1/2 absolute flex flex-col cp-Roboto font-medium justify-center left-[275px] text-[10px] text-right top-[81px] w-[107px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">0.004498517 ETH</p>
            </div>
            <div className="-translate-x-full -translate-y-1/2 absolute flex flex-col cp-Roboto font-medium justify-center left-[275px] text-[10px] text-right top-[61px] w-[107px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">1 ETH = 3195.72 USD</p>
            </div>
            <div className="-translate-x-full -translate-y-1/2 absolute flex flex-col cp-Roboto font-medium justify-center left-[275px] text-[10px] text-right top-[43px] w-[107px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">143.76 USD</p>
            </div>
          </div>
          <div className="absolute contents left-[15px] top-[154px]">
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-medium justify-center left-[15px] text-[#3d3d3d] text-[14px] top-[162px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">Order summary</p>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-normal justify-center left-[15px] text-[#606060] text-[10px] top-[188px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <ul>
                <li className="list-disc ms-[15px]">
                  <span className="leading-[normal]">Order</span>
                </li>
              </ul>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-normal justify-center left-[15px] text-[#606060] text-[10px] top-[206px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <ul>
                <li className="list-disc ms-[15px]">
                  <span className="leading-[normal]">Order Number</span>
                </li>
              </ul>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-normal justify-center left-[15px] text-[#606060] text-[10px] top-[226px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <ul>
                <li className="list-disc ms-[15px]">
                  <span className="leading-[normal]">CryptoPool order ID</span>
                </li>
              </ul>
            </div>
            <div className="-translate-y-1/2 absolute flex flex-col cp-Roboto font-bold justify-center left-[15px] text-[#3d3d3d] text-[12px] top-[247px] whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
              <ul>
                <li className="list-disc ms-[18px]">
                  <span className="leading-[normal]">Price</span>
                </li>
              </ul>
            </div>
            <div className="-translate-x-full -translate-y-1/2 absolute flex flex-col cp-Roboto font-bold justify-center left-[277px] text-[#3d3d3d] text-[12px] text-right top-[246px] w-[107px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">143.76 USD</p>
            </div>
            <div className="-translate-x-full -translate-y-1/2 absolute flex flex-col cp-Roboto font-medium justify-center left-[277px] text-[#606060] text-[10px] text-right top-[225px] w-[107px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">20814290</p>
            </div>
            <div className="-translate-x-full -translate-y-1/2 absolute flex flex-col cp-Roboto font-medium justify-center left-[277px] text-[#606060] text-[10px] text-right top-[205px] w-[107px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">20814290</p>
            </div>
            <div className="-translate-x-full -translate-y-1/2 absolute flex flex-col cp-Roboto font-medium justify-center left-[277px] text-[#606060] text-[10px] text-right top-[187px] w-[107px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              <p className="leading-[normal]">143.76 USD</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[304px] size-[21px] top-[136px]">
        <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/cryptopool/2da9bec81c3477afc03f24de951db0b7081ae147.png" />
      </div>
    </div>
  );
}
