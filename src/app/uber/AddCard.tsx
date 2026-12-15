/* eslint-disable @next/next/no-img-element -- Fixed-size local design assets */
export default function AddCard() {
  return (
    <div className="bg-white relative size-full">
      <div className="-translate-x-1/2 absolute bg-white bottom-0 content-stretch flex flex-col gap-[24px] h-[844px] items-center left-1/2 px-[16px] py-[40px] w-[390px]">
        <div className="content-stretch flex items-center relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[58px] shrink-0 size-[54px]">
            <div className="flex items-center justify-center relative shrink-0">
              <div className="-scale-y-100 flex-none rotate-180">
                <div className="relative size-[24px]">
                  <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/b7c3d5c8b4cc65ae86aa459be6439c76ee4f3621.svg" />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] absolute font-medium leading-[28px] left-[calc(50%-45px)] not-italic text-[20px] text-black top-[13px] whitespace-nowrap">
            Add Card
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
            <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
              Card Number
            </p>
            <div className="bg-[#f3f4f6] border-2 border-black border-solid content-stretch flex h-[50px] items-center justify-between px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                <div className="bg-[#e5e7eb] col-1 h-[24.923px] ml-0 mt-0 relative rounded-[2.769px] row-1 w-[36px]" />
                <div className="bg-[#9ca3af] col-1 ml-[24.92px] mt-[2.77px] relative rounded-[1.385px] row-1 size-[8.308px]" />
                <div className="bg-[#9ca3af] col-1 h-[2.769px] ml-[2.77px] mt-[18px] relative rounded-[1.385px] row-1 w-[5.538px]" />
                <div className="bg-[#9ca3af] col-1 h-[2.769px] ml-[11.08px] mt-[18px] relative rounded-[1.385px] row-1 w-[5.538px]" />
                <div className="bg-[#9ca3af] col-1 h-[2.769px] ml-[19.38px] mt-[18px] relative rounded-[1.385px] row-1 w-[5.538px]" />
                <div className="bg-[#9ca3af] col-1 h-[2.769px] ml-[27.69px] mt-[18px] relative rounded-[1.385px] row-1 w-[5.538px]" />
              </div>
              <div className="relative shrink-0 size-[18px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/4a2e230898c444bfc9de8578e38bc1c95fb213b7.svg" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-start justify-center relative shrink-0 w-full">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-w-px relative">
              <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
                Exp. Date
              </p>
              <div className="bg-[#f3f4f6] content-stretch flex h-[50px] items-center justify-between px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
                <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[#6b7280] text-[18px] whitespace-nowrap">
                  MM/YY
                </p>
                <div className="relative shrink-0 size-[18px]">
                  <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/a0300861c933202a9c374d20e8c6433ae310fa99.svg" />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-w-px relative">
              <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
                CVV
              </p>
              <div className="bg-[#f3f4f6] content-stretch flex h-[50px] items-center justify-between px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
                <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[#6b7280] text-[18px] whitespace-nowrap">
                  123
                </p>
                <div className="relative shrink-0 size-[18px]">
                  <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/a0300861c933202a9c374d20e8c6433ae310fa99.svg" />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
            <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
              Country
            </p>
            <div className="bg-[#f3f4f6] content-stretch flex h-[50px] items-center justify-between px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
              <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
                <div className="h-[27px] overflow-clip relative shrink-0 w-[36px]">
                  <div className="absolute inset-[0_0_66.67%_0]">
                    <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/8931c7f8989b49a81eb4fe02fbcb3196be78415a.svg" />
                  </div>
                  <div className="absolute inset-[33.33%_0]">
                    <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/c364cea96c6c740179f45ebef3f68a8df3eb994f.svg" />
                  </div>
                  <div className="absolute inset-[66.67%_0_0_0]">
                    <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/0ab658ba5f146e766dba394d582a2097bfa31df2.svg" />
                  </div>
                  <div className="absolute contents inset-[21.67%_29.11%_26.96%_32.48%]">
                    <div className="absolute inset-[36.67%_40%]">
                      <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/5e1c37e6af5630811b34d74cb7340f1b6d4d1099.svg" />
                    </div>
                    <div className="absolute inset-[38.33%_41.25%]">
                      <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/bb2f86ddd4b0da75a94d39c85ebe1956b0b0b1d4.svg" />
                    </div>
                    <div className="absolute inset-[47.67%_48.25%]">
                      <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/682ad9e90129aaf38b57a64272ef1f6ba6a1fb88.svg" />
                    </div>
                    <div className="absolute contents inset-[40.66%_40.82%_30.09%_34.09%]">
                      <div className="absolute contents inset-[48.92%_40.82%_31.38%_42.37%]">
                        <div className="absolute contents inset-[50.72%_40.82%_35.56%_47.44%]">
                          <div className="absolute inset-[50.85%_40.82%_38.33%_49.7%]">
                            <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/9662b8a7c2489058e0796808632891bc8e391d3d.svg" />
                          </div>
                          <div className="absolute flex inset-[50.72%_41.3%_35.56%_47.45%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-18.6461cqw,76.1468cqh)] rotate-15 w-[hypot(81.3539cqw,23.8532cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/14c5a0ca2b089a651ab85892d5eacf23a60faf75.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute contents inset-[48.92%_42.32%_31.38%_42.37%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[50.54%_42.37%_33.78%_45.37%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-33.0608cqw,59.7047cqh)] rotate-30 w-[hypot(66.9392cqw,40.2953cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/4e460fd37febaff775368e847d77043a363a9cca.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[50.32%_43.96%_33.1%_43.6%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-46.1046cqw,46.1046cqh)] rotate-45 w-[hypot(53.8954cqw,53.8954cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/121cfdf2d549d3dff1128a47f95b4f8482d62b3f.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute contents inset-[40.66%_44.71%_30.09%_34.09%]" style={{ containerType: "size" }}>
                        <div className="absolute contents inset-[47.41%_45.88%_32.18%_39.35%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[50.08%_45.96%_33.57%_42.27%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-59.7055cqw,33.0615cqh)] rotate-60 w-[hypot(40.2945cqw,66.9385cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/4526ba2bcbff9b83b3e1853ee6cfa6ea41889f28.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[49.83%_48.24%_35.16%_41.47%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-76.1483cqw,18.6473cqh)] rotate-75 w-[hypot(23.8517cqw,81.3527cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/5aa38456bb17cde7b3612003e5c54449a4904cc5.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute contents inset-[46.59%_50.54%_37.76%_39.17%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[49.6%_50.64%_37.76%_41.25%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[100cqw] rotate-90 w-[100cqh]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/b55f26ec5f24ea594f2665a25f822515d68a7938.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[46.59%_50.54%_38.4%_39.17%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-76.1483cqw,-18.6473cqh)] rotate-105 w-[hypot(-23.8517cqw,81.3527cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/4e2c737ab4ded44bc6033b6611c20be54987e218.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[21.67%_35.98%_34.73%_32.48%]" style={{ containerType: "size" }}>
                      <div className="absolute contents inset-[31.88%_45.49%_38.86%_33.31%]" style={{ containerType: "size" }}>
                        <div className="absolute contents inset-[39.83%_49.19%_39.76%_36.03%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[43.82%_50.4%_39.83%_37.83%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-59.7047cqw,-33.0608cqh)] rotate-120 w-[hypot(-40.2953cqw,66.9392cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/e780058d776ee32acfee0ac6a8e110c581b6c422.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[41.47%_50.24%_41.95%_37.32%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-46.1046cqw,-46.1046cqh)] rotate-135 w-[hypot(-53.8954cqw,53.8954cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/60ddce545a427be12389cd1b47741788f92f4cd5.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute contents inset-[35.79%_48.06%_44.51%_36.64%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[39.7%_50.06%_44.62%_37.68%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-33.0637cqw,-59.7079cqh)] rotate-150 w-[hypot(-66.9363cqw,40.2921cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/8c2ec843cbbd8f9ea3cf0e067aeed396f402b7c4.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[38.63%_49.88%_47.66%_38.87%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[hypot(-18.6473cqw,-76.1483cqh)] rotate-165 w-[hypot(-81.3527cqw,23.8517cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/b3a58ed429b4b3d6e036aa11b50389184f3e40a9.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute contents inset-[31.38%_42.37%_48.92%_40.82%]" style={{ containerType: "size" }}>
                        <div className="absolute contents inset-[35.56%_47.44%_50.72%_40.82%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[38.33%_49.7%_50.85%_40.82%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/c6556a4260a29df5ec8f5e8e0a95c8c9a0bdcd1e.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[35.56%_47.45%_50.72%_41.3%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-165 flex-none h-[hypot(18.6461cqw,-76.1468cqh)] w-[hypot(-81.3539cqw,-23.8532cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/306d68e03bac3a6fcf99d566abe91938498e630c.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute contents inset-[31.38%_42.37%_48.92%_42.32%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[33.78%_45.37%_50.54%_42.37%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-150 flex-none h-[hypot(33.0608cqw,-59.7047cqh)] w-[hypot(-66.9392cqw,-40.2953cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/bedec0bd069eb290a97b7320abdd0f7432407bc2.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[33.1%_43.6%_50.32%_43.96%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-135 flex-none h-[hypot(46.1046cqw,-46.1046cqh)] w-[hypot(-53.8954cqw,-53.8954cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/c41a2d121ecb0d3569f6b1bdc5674c09c7fed7ff.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute contents inset-[29.44%_29.11%_26.96%_39.34%]" style={{ containerType: "size" }}>
                      <div className="absolute contents inset-[30.09%_34.09%_40.66%_44.71%]" style={{ containerType: "size" }}>
                        <div className="absolute contents inset-[32.18%_39.35%_47.41%_45.88%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[33.57%_42.27%_50.08%_45.96%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-120 flex-none h-[hypot(59.7055cqw,-33.0615cqh)] w-[hypot(-40.2945cqw,-66.9385cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/e9de59f75e475bf712e0fec1df746390a9998b75.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[35.16%_41.47%_49.83%_48.24%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-105 flex-none h-[hypot(76.1483cqw,-18.6473cqh)] w-[hypot(-23.8517cqw,-81.3527cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/90b2915510e7ecbaab2d646741750d2fe688dd82.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute contents inset-[37.76%_39.17%_46.59%_50.54%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[37.76%_41.25%_49.6%_50.64%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/0421adb8b884c24d38f86e811d6730fcadd514e1.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[38.4%_39.17%_46.59%_50.54%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-75 flex-none h-[hypot(76.1483cqw,18.6473cqh)] w-[hypot(23.8517cqw,-81.3527cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/31ed9123e05afc647281f7fd8c699ce35b83118e.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute contents inset-[38.86%_33.31%_31.88%_45.49%]" style={{ containerType: "size" }}>
                        <div className="absolute contents inset-[39.76%_36.03%_39.83%_49.19%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[39.83%_37.83%_43.82%_50.4%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-60 flex-none h-[hypot(59.7047cqw,33.0608cqh)] w-[hypot(40.2953cqw,-66.9392cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/cd15e9df56e2b754da83e6c1b04eed4a990702e4.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[41.95%_37.32%_41.47%_50.24%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-45 flex-none h-[hypot(46.1046cqw,46.1046cqh)] w-[hypot(53.8954cqw,-53.8954cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/cd8dcb5eada1146ff3a7470736abaedd407924cd.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute contents inset-[44.51%_36.64%_35.79%_48.06%]" style={{ containerType: "size" }}>
                          <div className="absolute flex inset-[44.62%_37.68%_39.7%_50.06%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-30 flex-none h-[hypot(33.0637cqw,59.7079cqh)] w-[hypot(66.9363cqw,-40.2921cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/e7c42da8b5bedf266d2449e3ff49fbaf022ad8a5.svg" />
                              </div>
                            </div>
                          </div>
                          <div className="absolute flex inset-[47.66%_38.87%_38.63%_49.88%] items-center justify-center" style={{ containerType: "size" }}>
                            <div className="-rotate-15 flex-none h-[hypot(18.6473cqw,76.1483cqh)] w-[hypot(81.3527cqw,-23.8517cqh)]">
                              <div className="relative size-full">
                                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/981f41897c33ad68b594ed8d806ef6f787b55362.svg" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[#374151] text-[18px] whitespace-nowrap">
                  India
                </p>
              </div>
              <div className="relative shrink-0 size-[12px]">
                <img draggable={false} data-zoom="off" alt="" className="absolute block inset-0 max-w-none size-full" src="/uber/d9cc6ac84f85aca97624d4e7e5743fc861900882.svg" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
            <p className="[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full">
              Zip Code
            </p>
            <div className="bg-[#f3f4f6] content-stretch flex h-[50px] items-center px-[20px] py-[12px] relative rounded-[1px] shrink-0 w-full">
              <p className="[word-break:break-word] font-normal leading-[28px] not-italic relative shrink-0 text-[#374151] text-[18px] whitespace-nowrap">
                000 000
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[0.05px] h-[405.953px] left-1/2 w-[390px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img draggable={false} data-zoom="off" alt="" className="absolute h-[218.27%] left-0 max-w-none top-[-107.9%] w-full" src="/uber/05ab3c375a25617369e020a2e7e274783c24e2ad.png" />
        </div>
      </div>
    </div>
  );
}
