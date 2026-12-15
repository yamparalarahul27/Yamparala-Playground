/* eslint-disable @next/next/no-img-element -- Original fixed-size Figma artwork */
import { HomeIndicator, Plans, plans, Rail } from "./Controls";
import { useState } from "react";
export default function Membership() {
  const [selected,setSelected]=useState(1);
  const plan=plans[selected];
  return (
    <div className="bg-white overflow-clip relative rounded-[12px] size-full">
      <div className="absolute bg-white content-stretch flex flex-col gap-[32px] items-start justify-center left-0 pb-[16px] pt-[6px] px-[16px] top-[54px]">
        <div className="bg-white content-stretch flex flex-col gap-[42px] items-center justify-center py-[24px] relative rounded-[12px] shrink-0 w-[343px]">
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full">
            <div className="relative shrink-0 size-[84px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/97b5665108f9ef768361cd322bf5f3d984088c44.svg" />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[#374151] text-center w-full">
              <p className="embPop font-bold leading-[33px] relative shrink-0 text-[22px] w-full">
                Unlock the full learning experience
              </p>
              <p className="embPop font-normal leading-[24px] relative shrink-0 text-[16px] w-full">
                Sample text here describing the plans
              </p>
            </div>
          </div>
          <Plans selected={selected} onChange={setSelected} />
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start justify-center pb-[16px] relative rounded-[12px] shrink-0 w-[343px]">
          <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-full">
            <div className="content-stretch flex items-center justify-center px-[4px] py-[2px] relative rounded-[4px] shrink-0" style={{ backgroundImage: "linear-gradient(-79.50121145738646deg, rgb(34, 160, 107) 7.725%, rgb(7, 117, 115) 100%)" }}>
              <div className="[word-break:break-word] flex flex-col embPop font-bold h-[19px] italic justify-center leading-[0] relative shrink-0 text-[18px] text-white text-center w-[31px]">
                <p className="leading-[normal]">Pro</p>
              </div>
            </div>
            <p className="[word-break:break-word] embPop font-bold leading-[33px] not-italic relative shrink-0 text-[#374151] text-[18px] whitespace-nowrap">
              Features
            </p>
          </div>
          <Rail>
            <div className="flex flex-row items-center self-stretch">
              <div className="bg-white border border-[#ebe2d4] border-solid content-stretch flex flex-col gap-[12px] h-full items-center justify-center p-[12px] relative rounded-[6px] shrink-0">
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                  <div className="col-1 flex h-[88.219px] items-center justify-center ml-0 mt-[4.56px] relative row-1 w-[92.325px]">
                    <div className="flex-none rotate-[-17.38deg]">
                      <div className="h-[68.908px] relative w-[75.173px]">
                        <div className="absolute inset-[0_0_-4.96%_0]">
                          <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/embark/52027a7b8bb447dac2e47fb1203f19e502f73f59.svg" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 flex h-[83.546px] items-center justify-center ml-[48.41px] mt-0 relative row-1 w-[88.306px]">
                    <div className="flex-none rotate-[12.5deg]">
                      <div className="h-[68.908px] relative w-[75.173px]">
                        <div className="absolute inset-[0_0_-4.96%_0]">
                          <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/embark/836c4b5d8d5a5a555ec0d237a52a4fe288b05538.svg" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 flex h-[86.361px] items-center justify-center ml-[92.26px] mt-[6.83px] relative row-1 w-[90.742px]">
                    <div className="flex-none rotate-[-15.36deg]">
                      <div className="h-[68.908px] relative w-[75.173px]">
                        <div className="absolute inset-[0_0_-4.96%_0]">
                          <img data-zoom="off" draggable={false} alt="" className="block max-w-none size-full" src="/embark/4edfa962227d5a0959026b91b6d5bbdabe6d3648.svg" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col items-center not-italic relative shrink-0 text-[#4b5563] text-center w-full">
                  <p className="embPop font-semibold leading-[21px] min-w-full relative shrink-0 text-[14px] w-[min-content]">
                    Compete with Others
                  </p>
                  <p className="embPop font-normal leading-[18px] relative shrink-0 text-[8px] whitespace-nowrap">
                    Sample text about the leaderboard or the feature
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#ebe2d4] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center p-[12px] relative rounded-[6px] shrink-0">
              <div className="h-[97px] relative shrink-0 w-[199px]">
                <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[0.604px] items-start left-0 overflow-clip p-[7.249px] rounded-[7.249px] shadow-[0px_2px_0px_0px_#9ca3af] top-0 w-[148px]">
                  <div className="absolute flex h-[79.185px] items-center justify-center left-[-15.02px] top-[-20.48px] w-[68.707px]">
                    <div className="flex-none rotate-[35.4deg]">
                      <div className="bg-[#e5e7eb99] h-[75.251px] relative w-[30.808px]" />
                    </div>
                  </div>
                  <div className="absolute flex h-[82.543px] items-center justify-center left-[43px] top-[-20.48px] w-[71.093px]">
                    <div className="flex-none rotate-[35.4deg]">
                      <div className="bg-[#e5e7eb99] h-[79.371px] relative w-[30.808px]" />
                    </div>
                  </div>
                  <div className="absolute flex h-[65.662px] items-center justify-center left-[115.49px] top-[-3.59px] w-[59.095px]">
                    <div className="flex-none rotate-[35.4deg]">
                      <div className="bg-[#e5e7eb99] h-[58.66px] relative w-[30.808px]" />
                    </div>
                  </div>
                  <p className="[word-break:break-word] embPop font-semibold leading-[10.873px] min-w-full not-italic relative shrink-0 text-[#374151] text-[7.249px] w-[min-content]">
                    Creating Variables
                  </p>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                    <div className="bg-[#58c501] col-1 h-[9.665px] ml-0 mt-[3.02px] relative rounded-[10.873px] row-1 w-[130.482px]" />
                    <div className="bg-[#ffffff33] col-1 h-[3.02px] ml-[4.23px] mt-[5.44px] relative rounded-[10.873px] row-1 w-[123.837px]" />
                    <p className="[word-break:break-word] col-1 embInter font-semibold h-[9.061px] leading-[10.873px] ml-[54.37px] mt-[3.02px] not-italic relative row-1 text-[7.249px] text-center text-white w-[19.935px]">
                      16/16
                    </p>
                    <div className="col-1 ml-[117.19px] mt-0 relative row-1 size-[16.31px]">
                      <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/9cd51cf833eec64c22698f92ec8f564c6716d84c.svg" />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[0.604px] items-start left-[50px] overflow-clip p-[7.249px] rounded-[7.249px] shadow-[0px_2px_0px_0px_#9ca3af] top-[54.49px] w-[148px]">
                  <div className="absolute flex h-[79.185px] items-center justify-center left-[-15.02px] top-[-20.48px] w-[68.707px]">
                    <div className="flex-none rotate-[35.4deg]">
                      <div className="bg-[#e5e7eb99] h-[75.251px] relative w-[30.808px]" />
                    </div>
                  </div>
                  <div className="absolute flex h-[82.543px] items-center justify-center left-[43px] top-[-20.48px] w-[71.093px]">
                    <div className="flex-none rotate-[35.4deg]">
                      <div className="bg-[#e5e7eb99] h-[79.371px] relative w-[30.808px]" />
                    </div>
                  </div>
                  <div className="absolute flex h-[65.662px] items-center justify-center left-[115.49px] top-[-3.59px] w-[59.095px]">
                    <div className="flex-none rotate-[35.4deg]">
                      <div className="bg-[#e5e7eb99] h-[58.66px] relative w-[30.808px]" />
                    </div>
                  </div>
                  <p className="[word-break:break-word] embPop font-semibold leading-[10.873px] min-w-full not-italic relative shrink-0 text-[#374151] text-[7.249px] w-[min-content]">
                    Using Variables
                  </p>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                    <div className="bg-[#d1d5db] col-1 h-[9.665px] ml-0 mt-[3.02px] relative rounded-[10.873px] row-1 w-[130.482px]" />
                    <div className="bg-[#58c501] col-1 h-[9.665px] ml-0 mt-[3.02px] relative rounded-[10.873px] row-1 w-[97.257px]" />
                    <div className="bg-[#ffffff33] col-1 h-[3.02px] ml-[4.23px] mt-[5.44px] relative rounded-[10.873px] row-1 w-[93.029px]" />
                    <p className="[word-break:break-word] col-1 embInter font-semibold h-[9.061px] leading-[10.873px] ml-[54.37px] mt-[3.02px] not-italic relative row-1 text-[7.249px] text-center text-white w-[19.935px]">
                      14/16
                    </p>
                    <div className="col-1 ml-[117.19px] mt-0 relative row-1 size-[16.31px]">
                      <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/657fd0a6396238da08adff3c0bcbd00abe57f268.svg" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col items-center not-italic relative shrink-0 text-[#4b5563] text-center w-full whitespace-nowrap">
                <p className="embPop font-semibold leading-[21px] relative shrink-0 text-[14px]">
                  Track your progress
                </p>
                <p className="embPop font-normal leading-[18px] relative shrink-0 text-[8px]">
                  Sample text about the leaderboard or the feature
                </p>
              </div>
            </div>
          </Rail>
          <div className="content-stretch flex gap-[6px] items-center justify-center relative shrink-0 w-full">
            <div className="relative shrink-0 size-[8px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/6cac1ee3f0b36e5564af06218138769223eccbdd.svg" />
            </div>
            <div className="relative shrink-0 size-[8px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/ba62ea35f354e670d0ad64bbce1929b1cbb313d0.svg" />
            </div>
            <div className="relative shrink-0 size-[8px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/6cac1ee3f0b36e5564af06218138769223eccbdd.svg" />
            </div>
            <div className="relative shrink-0 size-[8px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/744cba3b40b4ba6d336ac22b985fbe1cdaf01b06.svg" />
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#ebe2d4] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center p-[12px] relative rounded-[12px] shrink-0 w-[343px]">
          <p className="[word-break:break-word] embPop font-bold h-[33px] leading-[33px] not-italic relative shrink-0 text-[#374151] text-[18px] text-center w-full">
            Learn with Magic ✨
          </p>
          <div className="content-stretch flex flex-col gap-[12px] items-start justify-center relative shrink-0 w-full">
            <div className="bg-white content-stretch flex gap-[12px] items-center px-[12px] py-[6px] relative rounded-[6px] shrink-0 w-full">
              <div className="relative shrink-0 size-[36px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/embark/a6dd0f4d55b4d9047fd449c72ce23dfc198b376a.png" />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 w-[254px]">
                <p className="embPop font-semibold leading-[24px] relative shrink-0 text-[#374151] text-[14px] w-full">
                  Have fun with coding
                </p>
                <p className="embPop font-normal leading-[18px] relative shrink-0 text-[#5e5e5e] text-[12px] w-full">
                  No more textbooks!
                </p>
              </div>
            </div>
            <div className="bg-white content-stretch flex gap-[12px] items-center px-[12px] py-[6px] relative rounded-[6px] shrink-0 w-full">
              <div className="relative shrink-0 size-[36px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/embark/ea634482c666b036f08f63ab5eff21a4267f628f.png" />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[254px]">
                <p className="embPop font-semibold leading-[24px] relative shrink-0 text-[#374151] text-[14px] w-full">
                  Prep for everyday life
                </p>
                <p className="embPop font-normal leading-[18px] relative shrink-0 text-[#5e5e5e] text-[12px] w-full">{`Practice coding applications & websites`}</p>
              </div>
            </div>
            <div className="bg-white content-stretch flex gap-[12px] items-center px-[12px] py-[6px] relative rounded-[6px] shrink-0 w-full">
              <div className="relative shrink-0 size-[36px]">
                <img data-zoom="off" draggable={false} alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/embark/f7a583ec72713e8ab52e1395fb6c4e41c7520797.png" />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[254px]">
                <p className="embPop font-semibold leading-[24px] relative shrink-0 text-[#374151] text-[14px] w-full">
                  Speed up your logic
                </p>
                <p className="embPop font-normal leading-[18px] relative shrink-0 text-[#5e5e5e] text-[12px] w-full">
                  Solve bite-sized problems and puzzles
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#ebe2d4] border-solid content-stretch flex flex-col gap-[20px] items-center justify-center pb-[12px] pt-[24px] px-[12px] relative rounded-[12px] shrink-0 w-[343px]">
          <div className="content-stretch flex items-center justify-center px-[12px] relative shrink-0 w-full">
            <p className="[word-break:break-word] flex-[1_0_0] embPop font-bold leading-[0] min-w-px not-italic relative text-[#374151] text-[0px] text-center">
              <span className="leading-[33px] text-[18px]">{`Pro users are `}</span>
              <span className="bg-clip-text embPop font-extrabold leading-[33px] text-[22px] text-[transparent]" style={{ backgroundImage: "linear-gradient(-64.63324399975022deg, rgb(34, 160, 107) 7.725%, rgb(7, 117, 115) 100%)" }}>
                4.2x
              </span>
              <span className="leading-[33px] text-[18px]">{` more likely to finish the Java course!`}</span>
            </p>
          </div>
          <div className="bg-white content-stretch flex items-start justify-between relative shrink-0 w-full">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px pt-[12px] relative">
              <div className="bg-white h-[40px] relative shrink-0 w-[192px]" />
              <div className="border-[#e5e7eb] border-b-[0.6px] border-solid content-stretch flex flex-col h-[80px] items-start justify-center py-[8px] relative shrink-0 w-full">
                <p className="[word-break:break-word] embPop font-normal leading-[24px] not-italic relative shrink-0 text-[#374151] text-[14px] w-full">
                  Learning content
                </p>
              </div>
              <div className="border-[#e5e7eb] border-b-[0.6px] border-solid content-stretch flex flex-col h-[80px] items-start justify-center py-[8px] relative shrink-0 w-full">
                <p className="[word-break:break-word] embPop font-normal leading-[24px] not-italic relative shrink-0 text-[#374151] text-[14px] w-full">
                  Unlimited Hearts
                </p>
              </div>
              <div className="border-[#e5e7eb] border-b-[0.6px] border-solid content-stretch flex flex-col h-[80px] items-start justify-center py-[8px] relative shrink-0 w-full">
                <p className="[word-break:break-word] embPop font-normal leading-[24px] not-italic relative shrink-0 text-[#374151] text-[14px] w-[174px]">
                  Personalised Practice
                </p>
              </div>
              <div className="border-0 border-[#e5e7eb] border-solid content-stretch flex flex-col h-[80px] items-start justify-center py-[8px] relative shrink-0 w-full">
                <p className="[word-break:break-word] embPop font-normal leading-[24px] not-italic relative shrink-0 text-[#374151] text-[14px] w-full">
                  Unlimited Legendary
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center pt-[12px] relative self-stretch shrink-0">
              <p className="[word-break:break-word] embPop font-medium h-[40px] leading-[28px] not-italic relative shrink-0 text-[#5e5e5e] text-[16px] text-center w-[35px]">
                Free
              </p>
              <div className="border-[#e5e7eb] border-b-[0.6px] border-solid content-stretch flex h-[80px] items-center justify-center overflow-clip px-[18px] py-[8px] relative shrink-0 w-full">
                <div className="relative shrink-0 size-[24px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/4f527fbff07afd3299ce5d8338666093e1aaf78b.svg" />
                </div>
              </div>
              <div className="border-[#e5e7eb] border-b-[0.6px] border-solid content-stretch flex h-[80px] items-center justify-center overflow-clip px-[18px] py-[8px] relative shrink-0 w-full">
                <div className="relative shrink-0 size-[24px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/4f527fbff07afd3299ce5d8338666093e1aaf78b.svg" />
                </div>
              </div>
              <div className="border-[#e5e7eb] border-b-[0.6px] border-solid h-[80px] relative shrink-0 w-full" />
              <div className="border-0 border-[#e5e7eb] border-solid h-[80px] relative shrink-0 w-full" />
            </div>
            <div className="bg-[#ebe2d499] content-stretch flex flex-col items-center justify-center pt-[12px] relative rounded-[8px] shrink-0">
              <div className="content-stretch flex flex-col h-[40px] items-start relative shrink-0 w-[66px]">
                <div className="content-stretch flex items-center justify-center px-[4px] py-[2px] relative rounded-[4px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(-73.90584884437206deg, rgb(34, 160, 107) 7.725%, rgb(7, 117, 115) 100%)" }}>
                  <div className="[word-break:break-word] flex flex-col embPop font-bold italic justify-center leading-[0] relative shrink-0 text-[14px] text-white text-center whitespace-nowrap">
                    <p className="leading-[normal]">Pro</p>
                  </div>
                </div>
              </div>
              <div className="border-[#e5e7eb] border-b-[0.6px] border-solid content-stretch flex h-[80px] items-center justify-center overflow-clip px-[32px] py-[8px] relative shrink-0 w-full">
                <div className="relative shrink-0 size-[24px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/4f527fbff07afd3299ce5d8338666093e1aaf78b.svg" />
                </div>
              </div>
              <div className="border-[#e5e7eb] border-b-[0.6px] border-solid content-stretch flex h-[80px] items-center justify-center overflow-clip px-[2px] py-[8px] relative shrink-0 w-full">
                <div className="relative shrink-0 size-[24px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/4f527fbff07afd3299ce5d8338666093e1aaf78b.svg" />
                </div>
              </div>
              <div className="border-[#e5e7eb] border-b-[0.6px] border-solid content-stretch flex h-[80px] items-center justify-center overflow-clip px-[2px] py-[8px] relative shrink-0 w-full">
                <div className="relative shrink-0 size-[24px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/4f527fbff07afd3299ce5d8338666093e1aaf78b.svg" />
                </div>
              </div>
              <div className="border-0 border-[#e5e7eb] border-solid content-stretch flex h-[80px] items-center justify-center overflow-clip px-[2px] py-[8px] relative shrink-0 w-full">
                <div className="relative shrink-0 size-[24px]">
                  <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/4f527fbff07afd3299ce5d8338666093e1aaf78b.svg" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[12px] items-start justify-center relative rounded-[12px] shrink-0 w-[343px]">
          <p className="[word-break:break-word] embPop font-bold h-[33px] leading-[33px] min-w-full not-italic relative shrink-0 text-[#374151] text-[18px] w-[min-content]">
            Hear it from Our Users 💖
          </p>
          <Rail>
            <div className="bg-white border border-[#d1d5db] border-solid content-stretch flex flex-col gap-[12px] items-start justify-center p-[12px] relative rounded-[6px] shrink-0 w-[278px]">
              <p className="[word-break:break-word] embPop font-normal italic leading-[18px] min-w-full relative shrink-0 text-[#5e5e5e] text-[12px] w-[min-content]">
                This App has taught me coding concepts that I previously struggled to understand. I now feel confident approaching both technical job interviews and real world problem solving situations.
              </p>
              <div className="content-stretch flex gap-[6px] items-center justify-center relative shrink-0">
                <div className="bg-[#fff7cd] content-stretch flex items-center justify-center relative rounded-[32px] shrink-0 size-[36px]">
                  <p className="[word-break:break-word] embInter font-normal leading-[9.281px] not-italic relative shrink-0 text-[#7a4f01] text-[10.969px] tracking-[0.1371px] whitespace-nowrap">
                    KV
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
                  <p className="[word-break:break-word] embPop font-normal leading-[21px] not-italic relative shrink-0 text-[#5e5e5e] text-[14px] text-center whitespace-nowrap">
                    Keyur V
                  </p>
                  <div className="h-[16.389px] relative shrink-0 w-[88.5px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/fa6a89bc09b38c4225101e2bc7a928ae0f156612.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border border-[#d1d5db] border-solid content-stretch flex flex-col gap-[12px] items-start justify-center p-[12px] relative rounded-[6px] shrink-0 w-[278px]">
              <p className="[word-break:break-word] embPop font-normal italic leading-[18px] min-w-full relative shrink-0 text-[#5e5e5e] text-[12px] w-[min-content]">
                This App has taught me coding concepts that I previously struggled to understand. I now feel confident approaching both technical job interviews and real world problem solving situations.
              </p>
              <div className="content-stretch flex gap-[6px] items-center justify-center relative shrink-0">
                <div className="bg-[#fff7cd] content-stretch flex items-center justify-center relative rounded-[32px] shrink-0 size-[36px]">
                  <p className="[word-break:break-word] embInter font-normal leading-[9.281px] not-italic relative shrink-0 text-[#7a4f01] text-[10.969px] tracking-[0.1371px] whitespace-nowrap">
                    KV
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
                  <p className="[word-break:break-word] embPop font-normal leading-[21px] not-italic relative shrink-0 text-[#5e5e5e] text-[14px] text-center whitespace-nowrap">
                    Keyur V
                  </p>
                  <div className="h-[16.389px] relative shrink-0 w-[88.5px]">
                    <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/fa6a89bc09b38c4225101e2bc7a928ae0f156612.svg" />
                  </div>
                </div>
              </div>
            </div>
          </Rail>
        </div>
        <div className="absolute right-[16px] size-[24px] top-[16px]">
          <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/8d032935a4f9dbd4b0168da16135f3215ac28fdd.svg" />
        </div>
      </div>
      <div className="absolute bg-white bottom-0 content-stretch flex flex-col items-center left-0 pb-[2px] pt-[6px] w-[375px]">
        <HomeIndicator className="h-[21px] relative shrink-0 w-[375px]" />
      </div>
      <div className="absolute bg-white h-[54px] left-0 top-0 w-[375px]">
        <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-center left-[3.73%] px-[35px] py-[14px] right-[79.73%] top-1/2">
          <p className="[word-break:break-word] embSystem font-semibold font-[590] leading-[22px] relative shrink-0 text-[17px] text-black text-center whitespace-nowrap" style={{ fontVariationSettings: '"wdth" 100' }}>
            9:41
          </p>
        </div>
        <div className="-translate-y-1/2 absolute h-[54px] left-[72.8%] right-0 top-1/2">
          <div className="-translate-x-1/2 absolute bottom-[33.33%] contents left-[calc(50%+24.66px)] top-[42.59%]">
            <div className="-translate-x-1/2 absolute border border-black border-solid bottom-[33.33%] left-[calc(50%+23.5px)] opacity-35 rounded-[4.3px] top-[42.59%] w-[25px]" />
            <div className="-translate-x-1/2 absolute bottom-[41.01%] left-[calc(50%+37.66px)] top-[51.45%] w-[1.328px]">
              <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/7d346d628267f8339ff88072acaeef298c890c78.svg" />
            </div>
            <div className="-translate-x-1/2 absolute bg-black bottom-[37.04%] left-[calc(50%+23.5px)] rounded-[2.5px] top-[46.3%] w-[21px]" />
          </div>
          <div className="-translate-x-1/2 absolute bottom-[33.4%] left-[calc(50%-4.73px)] top-[43.77%] w-[17.142px]">
            <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/aa4e7144efdf078a6ae77801cdc408883e07aef5.svg" />
          </div>
          <div className="-translate-x-1/2 absolute bottom-[33.77%] left-[calc(50%-30.4px)] top-[43.58%] w-[19.2px]">
            <img data-zoom="off" draggable={false} alt="" className="absolute block inset-0 max-w-none size-full" src="/embark/b39bcdcdbab1d3d063ed9c95c75cf390b879cedf.svg" />
          </div>
        </div>
      </div>
      <div className="absolute bg-white bottom-[29px] content-stretch drop-shadow-[0px_-20px_20px_#0000000d] flex flex-col gap-[24px] items-center justify-center left-0 pb-[12px] pt-[16px] px-[24px] w-[375px]">
        <a href="#profile" className="bg-[#077573] content-stretch flex items-center justify-center overflow-clip p-[12px] relative rounded-[8px] shadow-[0px_6px_0px_0px_#055b5a] shrink-0 w-full">
          <p className="[word-break:break-word] embPop font-semibold leading-[20px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">
            Get Pro for {plan.label.toLowerCase()}
          </p>
        </a>
        <p className="[word-break:break-word] embPop font-normal leading-[18px] not-italic relative shrink-0 text-[#5e5e5e] text-[12px] text-center w-full">
          You will be charged {plan.price} one time. You can cancel anytime in the app store.
        </p>
      </div>
    </div>
  );
}
