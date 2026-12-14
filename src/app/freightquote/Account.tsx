/* eslint-disable @next/next/no-img-element */
// Static examples only. These views never collect credentials.

export function AccountNavigation() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full h-[28px]">
      <a
        href="#home"
        className="content-stretch flex items-center pr-[12px] py-[2px] relative rounded-[100px] shrink-0 w-[69px] h-[28px]"
      >
        <div className="relative shrink-0 size-[24px]">
          <img
            alt=""
            data-zoom="off"
            src="/freightquote/0d45e2bb39becc3faa7f9c9415f716c55212c249.svg"
            className="absolute block inset-0 max-w-none size-full"
          />
        </div>
        <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center whitespace-nowrap">
          {"Back"}
        </p>
      </a>
      <div className="content-stretch flex items-center px-[12px] py-[4px] relative rounded-[100px] shrink-0 w-[118px] h-[28px]">
        <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center whitespace-nowrap">
          {"Privacy Policy"}
        </p>
      </div>
    </div>
  );
}

export function Registration() {
  return (
    <div className="content-stretch flex gap-[30px] items-center justify-center relative shrink-0 w-[891px] h-[582px]">
      <div className="bg-white content-stretch drop-shadow-[0px_4px_4px_#00000024] flex flex-col gap-[32px] items-center justify-center p-[20px] relative rounded-[4px] shrink-0 w-[403px] h-[582px]">
        <p className="[word-break:break-word] font-medium leading-[28px] not-italic relative shrink-0 text-[#153056] text-[20px] text-center whitespace-nowrap">
          {"Welcome! Please Create Account"}
        </p>
        <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-[356px] h-[372px]">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[356px] h-[80px]">
            <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#374151] text-[14px] whitespace-nowrap">
              {"Email"}
            </p>
            <div className="bg-[#f9fafb] border border-[#d1d5db] border-solid content-stretch drop-shadow-[0px_2px_2px_#0000000a] flex items-center p-[12px] relative rounded-[4px] shrink-0 w-[356px] h-[48px]">
              <p className="[word-break:break-word] font-normal leading-[24px] not-italic relative shrink-0 text-[#4b5563] text-[16px] whitespace-nowrap">
                {"alex.morgan@example.com"}
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[356px] h-[108px]">
            <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#020d19] text-[14px] whitespace-nowrap">
              {"Full Name"}
            </p>
            <div className="bg-white content-stretch flex items-center justify-between overflow-clip p-[12px] relative rounded-[4px] shadow-[0px_1px_2px_0px_#c9372c66,0px_0px_0px_1px_#f15b50,0px_0px_0px_2px_white,0px_0px_0px_3px_#ae2e2452] shrink-0 w-[356px] h-[48px]">
              <p className="[word-break:break-word] font-normal leading-[0] not-italic relative shrink-0 text-[#020d19] text-[0px] whitespace-nowrap">
                <span className="leading-[24px] text-[16px]">
                  {"alex.design"}
                </span>
                <span className="leading-[24px] text-[#388bff] text-[16px]">
                  {"|"}
                </span>
              </p>
              <div className="relative shrink-0 size-[16px]">
                <img
                  alt=""
                  data-zoom="off"
                  src="/freightquote/ad1c99117daceeff1ce9f207984a81a20d6d7dd0.svg"
                  className="absolute block inset-0 max-w-none size-full"
                />
              </div>
            </div>
            <p className="[word-break:break-word] font-medium leading-[16px] not-italic relative shrink-0 text-[#f15b50] text-[12px] whitespace-nowrap">
              {"Please Enter a valid name."}
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[356px] h-[148px]">
            <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#020d19] text-[14px] whitespace-nowrap">
              {"Password"}
            </p>
            <div className="bg-white border border-[#d1d5db] border-solid content-stretch flex items-center justify-between overflow-clip p-[12px] relative rounded-[4px] shadow-[0px_1px_2px_0px_#0055cc66,0px_0px_0px_1px_#0c66e4,0px_0px_0px_2px_white,0px_0px_0px_3px_#1d7afc52] shrink-0 w-[356px] h-[48px]">
              <p className="[word-break:break-word] font-normal leading-[24px] not-italic relative shrink-0 text-[#374151] text-[16px] whitespace-nowrap">
                {"sampledesign"}
              </p>
              <div className="relative shrink-0 size-[20px]">
                <img
                  alt=""
                  data-zoom="off"
                  src="/freightquote/2712da04e9de6a1b90b646ad9435f5f62cce5313.svg"
                  className="absolute block inset-0 max-w-none size-full"
                />
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[269px] h-[56px]">
              <p className="[word-break:break-word] font-medium leading-[16px] not-italic relative shrink-0 text-[#6b7280] text-[12px] whitespace-nowrap">
                {"Your password must include"}
              </p>
              <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-[269px] h-[36px]">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[109px] h-[36px]">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-[109px] h-[16px]">
                    <div className="relative shrink-0 size-[16px]">
                      <img
                        alt=""
                        data-zoom="off"
                        src="/freightquote/cf9c6d00e1a81149d1ffdd75a6619394e327117e.svg"
                        className="absolute block inset-0 max-w-none size-full"
                      />
                    </div>
                    <p className="[word-break:break-word] font-normal leading-[12px] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">
                      {"Lower case letters"}
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-[88px] h-[16px]">
                    <div className="relative shrink-0 size-[16px]">
                      <img
                        alt=""
                        data-zoom="off"
                        src="/freightquote/25282487f3921ef041b6602cef7404498efa3efa.svg"
                        className="absolute block inset-0 max-w-none size-full"
                      />
                    </div>
                    <p className="[word-break:break-word] font-normal leading-[12px] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">
                      {"Capital letters"}
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[128px] h-[36px]">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-[128px] h-[16px]">
                    <div className="relative shrink-0 size-[16px]">
                      <img
                        alt=""
                        data-zoom="off"
                        src="/freightquote/7a489b6e92c95a112f2a99d127bccdd3f6214bd6.svg"
                        className="absolute block inset-0 max-w-none size-full"
                      />
                    </div>
                    <p className="[word-break:break-word] font-normal leading-[12px] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">
                      {"Numbers and symbols"}
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-[125px] h-[16px]">
                    <div className="relative shrink-0 size-[16px]">
                      <img
                        alt=""
                        data-zoom="off"
                        src="/freightquote/7a489b6e92c95a112f2a99d127bccdd3f6214bd6.svg"
                        className="absolute block inset-0 max-w-none size-full"
                      />
                    </div>
                    <p className="[word-break:break-word] font-normal leading-[12px] not-italic relative shrink-0 text-[#6b7280] text-[10px] whitespace-nowrap">
                      {"At least 12 characters"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 w-[363px] h-[78px]">
          <a
            href="#shipment"
            className="bg-[#4879f8] content-stretch flex h-[46px] items-center justify-center px-[24px] py-[16px] relative rounded-[6px] shadow-[0px_1px_2px_0px_#613eec80,0px_0px_0px_0px_#623fec] shrink-0 w-[362.5px]"
          >
            <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
              {"Create Account"}
            </p>
          </a>
          <a
            href="#unlock"
            className="[word-break:break-word] font-normal leading-[0] not-italic relative shrink-0 text-[#111827] text-[0px] whitespace-nowrap"
          >
            <span className="leading-[16px] text-[12px]">
              {"Already have an account? "}
            </span>
            <span className="leading-[16px] text-[#5d3ae9] text-[12px]">
              {"Sign In"}
            </span>
          </a>
        </div>
      </div>
      <div className="flex flex-row items-center self-stretch w-[458px] h-[582px]">
        <div className="bg-white content-stretch drop-shadow-[0px_4px_4px_#00000024] flex flex-col gap-[26px] h-full items-center p-[20px] relative rounded-[4px] shrink-0 w-[458px]">
          <div className="content-stretch flex flex-col gap-[24px] items-center justify-center relative shrink-0 w-full h-[52px]">
            <p className="[word-break:break-word] font-medium leading-[28px] not-italic relative shrink-0 text-[#153056] text-[20px] text-center whitespace-nowrap">
              {"Why Sign Up?"}
            </p>
            <div className="h-0 relative shrink-0 w-full">
              <div className="absolute inset-[-0.5px_0]">
                <img
                  alt=""
                  data-zoom="off"
                  src="/freightquote/9ec2c33543651c5e44e3ba62cccfd0160397463e.svg"
                  className="block max-w-none size-full"
                />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-[#f9fafb] content-stretch flex flex-col gap-[6px] items-start justify-center not-italic px-[12px] py-[6px] relative rounded-[6px] shrink-0 text-[#374151] w-full h-[88px]">
            <div className="content-stretch flex font-medium gap-[6px] items-center leading-[22px] relative shrink-0 text-[14px] whitespace-nowrap w-[139px] h-[22px]">
              <p className="relative shrink-0">{"🗂️"}</p>
              <p className="relative shrink-0">{"Save Your Quotes"}</p>
            </div>
            <p className="font-normal leading-[16px] relative shrink-0 text-[12px] w-[394px]">
              {
                "Save and access all your quotes anytime. By signing up, you can store multiple quotes and revisit them whenever you need, making it easier to compare and manage your shipping costs."
              }
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#f9fafb] content-stretch flex flex-col gap-[6px] items-start justify-center not-italic px-[12px] py-[6px] relative rounded-[6px] shrink-0 text-[#374151] w-full h-[88px]">
            <div className="content-stretch flex font-medium gap-[6px] items-center leading-[22px] relative shrink-0 text-[14px] whitespace-nowrap w-[167px] h-[22px]">
              <p className="relative shrink-0">{"📦"}</p>
              <p className="relative shrink-0">{"Track Your Shipments"}</p>
            </div>
            <p className="font-normal leading-[16px] relative shrink-0 text-[12px] w-[394px]">
              {
                "Stay informed with real-time tracking. Monitor your shipments from dispatch to delivery, ensuring you're always updated on the status and location of your goods."
              }
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#f9fafb] content-stretch flex flex-col gap-[6px] items-start justify-center not-italic px-[12px] py-[6px] relative rounded-[6px] shrink-0 text-[#374151] w-full h-[88px]">
            <div className="content-stretch flex font-medium gap-[6px] items-center leading-[22px] relative shrink-0 text-[14px] whitespace-nowrap w-[185px] h-[22px]">
              <p className="relative shrink-0">{"🌟"}</p>
              <p className="relative shrink-0">{"Personalized Experience"}</p>
            </div>
            <p className="font-normal leading-[16px] relative shrink-0 text-[12px] w-[394px]">
              {
                "Stay informed with real-time tracking. Monitor your shipments from dispatch to delivery, ensuring you're always updated on the status and location of your goods."
              }
            </p>
          </div>
          <div className="[word-break:break-word] bg-[#f9fafb] content-stretch flex flex-col gap-[6px] items-start justify-center not-italic px-[12px] py-[6px] relative rounded-[6px] shrink-0 text-[#374151] w-full h-[88px]">
            <div className="content-stretch flex font-medium gap-[6px] items-center leading-[22px] relative shrink-0 text-[14px] whitespace-nowrap w-[131px] h-[22px]">
              <p className="relative shrink-0">{"⏩"}</p>
              <p className="relative shrink-0">{"Faster Checkout"}</p>
            </div>
            <p className="font-normal leading-[16px] relative shrink-0 text-[12px] w-[394px]">
              {
                "Save time with quicker checkouts. Your account securely stores your details, allowing you to complete forms and transactions more efficiently on future visits."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GuestOptions() {
  return (
    <div className="content-stretch flex gap-[30px] items-center justify-center relative shrink-0 w-[613px] h-[28px]">
      <div className="bg-white content-stretch flex gap-[6px] items-center px-[12px] py-[4px] relative rounded-[4px] shrink-0 w-[204px] h-[28px]">
        <div className="overflow-clip relative shrink-0 size-[16px]">
          <div className="absolute inset-[9.38%_4.89%_9.38%_5.22%]">
            <img
              alt=""
              data-zoom="off"
              src="/freightquote/6cb4b0b1e8ad383acd6fd8bcd0141e932e659bd3.svg"
              className="absolute block inset-0 max-w-none size-full"
            />
          </div>
        </div>
        <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center whitespace-nowrap">
          {"Sign up with X (Twitter)"}
        </p>
      </div>
      <a
        href="#shipment"
        className="bg-white border border-[#d1d5db] border-solid content-stretch flex gap-[4px] items-center justify-center px-[12px] py-[4px] relative rounded-[4px] shrink-0 w-[168px] h-[28px]"
      >
        <div className="overflow-clip relative shrink-0 size-[16px]">
          <div className="absolute inset-[8.33%_14.15%_12.5%_14.15%]">
            <img
              alt=""
              data-zoom="off"
              src="/freightquote/2595a1d9280df22ddbfb8baeb0c424b1ad8359d9.svg"
              className="absolute block inset-0 max-w-none size-full"
            />
          </div>
        </div>
        <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center whitespace-nowrap">
          {"Continue as Guest"}
        </p>
      </a>
      <div className="bg-white content-stretch flex gap-[6px] items-center px-[12px] py-[4px] relative rounded-[4px] shrink-0 w-[181px] h-[28px]">
        <div className="relative shrink-0 size-[16px]">
          <img
            alt=""
            data-zoom="off"
            src="/freightquote/b0df2e6bfaf19c506b18c3350f844525346fa040.svg"
            className="absolute block inset-0 max-w-none size-full"
          />
        </div>
        <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center whitespace-nowrap">
          {"Sign up with Google"}
        </p>
      </div>
    </div>
  );
}

export function SignIn() {
  return (
    <div
      role="dialog"
      aria-label="Sign In to Unlock"
      className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_2px_8px_#00000040] flex flex-col gap-[32px] items-start left-[546px] p-[32px] rounded-[8px] top-1/2"
    >
      <p className="[word-break:break-word] font-medium leading-[28px] not-italic relative shrink-0 text-[#111827] text-[20px] whitespace-nowrap">
        {"Sign In to Unlock"}
      </p>
      <div className="content-stretch flex flex-col gap-[34px] items-start relative shrink-0 w-[356px] h-[244px]">
        <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-[356px] h-[170px]">
          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[356px] h-[72px]">
            <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#374151] text-[14px] whitespace-nowrap">
              {"Email"}
            </p>
            <div className="bg-[#f9fafb] border border-[#d1d5db] border-solid content-stretch drop-shadow-[0px_2px_2px_#0000000a] flex items-center p-[12px] relative rounded-[4px] shrink-0 w-[356px] h-[48px]">
              <p className="[word-break:break-word] font-normal leading-[24px] not-italic relative shrink-0 text-[#4b5563] text-[16px] whitespace-nowrap">
                {"alex.morgan@example.com"}
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[356px] h-[76px]">
            <div className="[word-break:break-word] content-stretch flex font-medium items-start justify-between leading-[20px] not-italic relative shrink-0 text-[14px] w-full whitespace-nowrap h-[20px]">
              <p className="relative shrink-0 text-[#020d19]">{"Password"}</p>
              <p className="relative shrink-0 text-[#1d7afc] text-right">
                {"Forgot password?"}
              </p>
            </div>
            <div className="bg-white border border-[#1d7afc] border-solid content-stretch flex items-center justify-between px-[10px] py-[12px] relative rounded-[4px] shrink-0 w-[356px] h-[48px]">
              <div className="[word-break:break-word] flex flex-col font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#020d19] text-[16px] whitespace-nowrap">
                <p className="leading-[24px]">{"******"}</p>
              </div>
              <div className="relative shrink-0 size-[20px]">
                <img
                  alt=""
                  data-zoom="off"
                  src="/freightquote/8ae7bbfda8d1ba0d267f1552f794132addab0630.svg"
                  className="absolute block inset-0 max-w-none size-full"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[152px] h-[40px]">
          <div className="relative shrink-0 size-[40px]">
            <img
              alt=""
              data-zoom="off"
              src="/freightquote/72c896d010b0a474eb511bfd89b3f09de69b9646.svg"
              className="absolute block inset-0 max-w-none size-full"
            />
          </div>
          <p className="[word-break:break-word] font-normal leading-[16px] not-italic relative shrink-0 text-[#111827] text-[12px] whitespace-nowrap">
            {"Keep me signed in"}
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[16px] items-center justify-center relative shrink-0 w-full h-[72px]">
        <a
          href="#quotation"
          className="bg-[#4879f8] content-stretch flex h-[40px] items-center justify-center relative rounded-[4px] shrink-0 w-full"
        >
          <p className="[word-break:break-word] font-medium leading-[normal] not-italic relative shrink-0 text-[16px] text-[color:var(--neutral-white,white)] whitespace-nowrap">
            {"Sign in"}
          </p>
        </a>
        <a
          href="#guest"
          className="[word-break:break-word] font-normal leading-[0] not-italic relative shrink-0 text-[#111827] text-[0px] whitespace-nowrap"
        >
          <span className="leading-[16px] text-[12px]">{"Don’t "}</span>
          <span className="leading-[16px] text-[12px]">
            {"have an account? "}
          </span>
          <span className="leading-[16px] text-[#1d7afc] text-[12px]">
            {"Sign Up"}
          </span>
        </a>
      </div>
    </div>
  );
}
