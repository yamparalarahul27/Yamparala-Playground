/* eslint-disable @next/next/no-img-element */
import { BrowserToolbar, SearchBar, Shared10OpenProjects, Shared15OpenTasks, Shared2415, Shared4, Shared4GrowthInProductivity, Shared5227, Shared56, SharedAssignTo, SharedBackliog022, SharedCompleted022, SharedInProgress022, SharedInReview323, SharedNewBoard, SharedSaasResearch, SharedTagsSaas, SharedTheme, SharedTheme2, SharedWebSaas, SharedYamparalaRahulProductDe } from "./Common";
import { useContext } from "react";
import { TaskContext } from "./TaskContext";

function ProfileTools() {
  return (
    <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-[497px] h-[48px]">
      <Shared4 />
      <div className="bg-[#f9fafb] border border-[#f3f4f6] border-solid content-stretch flex items-center justify-center p-[12px] relative rounded-[100px] shrink-0 size-[32px]">
        <a href="#upload-files" aria-label="Upload attachment" className="relative shrink-0 size-[18px]">
          <img alt="" data-zoom="off" src="/teampuzzle/1355e5c506babc8b8639027a8654e1e0741e05ab.svg" className="absolute block inset-0 max-w-none size-full" />
        </a>
      </div>
      <div className="bg-[#f9fafb] border border-[#f3f4f6] border-solid content-stretch flex items-center justify-center p-[12px] relative rounded-[100px] shrink-0 size-[32px]">
        <div className="relative shrink-0 size-[18px]">
          <img alt="" data-zoom="off" src="/teampuzzle/42807138f6c4f104cea9775c5e71738304615ea7.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
      </div>
      <SharedYamparalaRahulProductDe />
    </div>
  );
}

function TopBar() {
  return (
    <div className="absolute bg-white border-[#0000000f] border-b border-solid content-stretch flex items-center justify-between left-[84px] px-[20px] py-[8px] top-[53px] w-[1428px] h-[64px]">
      <SearchBar />
      <ProfileTools />
    </div>
  );
}

function CompactRail() {
  return (
    <div className="absolute bg-white border-[#0000000f] border-r border-solid bottom-0 content-stretch flex flex-col h-[929px] items-center justify-between left-0 pb-[32px] pt-[6px] px-[12px] w-[95px]">
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[71px] h-[561px]">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[12px] relative rounded-[4px] shrink-0 w-full h-[76px]">
          <a href="#task-tracker" aria-label="Task tracker" className="relative shrink-0 size-[24px]">
            <img alt="" data-zoom="off" src="/teampuzzle/8462b33f02a7ed501dc92393d4c88477580ace17.svg" className="absolute block inset-0 max-w-none size-full" />
          </a>
          <a href="#pro-subscription" className="bg-[#fff7d6] border border-[#e2b203] border-solid content-stretch flex items-center justify-center px-[8px] py-[2px] relative rounded-[24px] shrink-0 w-[36px] h-[20px]">
            <p className="[word-break:break-word] font-medium leading-[16px] not-italic relative shrink-0 text-[#e2b203] text-[12px] whitespace-nowrap">Pro</p>
          </a>
        </div>
        <a href="#core-product-tasks" className="bg-[#f3f4f6] border border-[#e5e7eb] border-solid content-stretch flex flex-col gap-[48px] items-center leading-[0] pb-[8px] pt-[4px] px-[4px] relative rounded-[20px] shrink-0 w-[71px] h-[149px]">
          <Shared56 />
          <div className="[word-break:break-word] flex flex-col font-medium justify-center not-italic relative shrink-0 text-[18px] text-black text-center whitespace-nowrap">
            <p className="leading-[24px]">To Do</p>
          </div>
        </a>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full h-[304px]">
          <a href="#task-tracker" aria-label="Task tracker" className="bg-white content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="relative shrink-0 size-[24px]">
              <img alt="" data-zoom="off" src="/teampuzzle/6d0de814c5f2581a055c89e02a2b86856fcb10a9.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </a>
          <a href="#core-product-tasks" aria-label="Core product tasks" className="bg-[#f9fafb] border-[#5d3ae9] border-r-4 border-solid content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="overflow-clip relative shrink-0 size-[22px]">
              <img alt="" data-zoom="off" src="/teampuzzle/ece38c5b4d86c98b8e1c459efaa3f7c4c9176466.svg" className="absolute block inset-0 max-w-none size-full" />
              <div className="absolute contents inset-[10.33%_10.37%_9.26%_9.26%]">
                <div className="absolute inset-[10.33%_10.37%_9.26%_9.26%]">
                  <img alt="" data-zoom="off" src="/teampuzzle/2ada0aac37bd1b1e93262d89615e774553c40baf.svg" className="absolute block inset-0 max-w-none size-full" />
                </div>
              </div>
            </div>
          </a>
          <div className="bg-white content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="relative shrink-0 size-[22px]">
              <img alt="" data-zoom="off" src="/teampuzzle/c9056e45651cd593bda8b80bc9f476366ea4ad38.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </div>
          <div className="bg-white content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="relative shrink-0 size-[22px]">
              <img alt="" data-zoom="off" src="/teampuzzle/8d4a74d22bec40b23ea964cc6aaa6bcffb7d238e.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </div>
          <div className="bg-white content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="overflow-clip relative shrink-0 size-[22px]">
              <img alt="" data-zoom="off" src="/teampuzzle/95d85c0840c61bb6abc4d2fb01456536534825b2.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </div>
        </div>
      </div>
      <SharedTheme />
    </div>
  );
}

function BoardMetrics() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-[639px] h-[60px]">
      <Shared10OpenProjects />
      <Shared15OpenTasks />
      <Shared4GrowthInProductivity />
    </div>
  );
}

function SharedInReview322() {
  return (
    <div className="content-stretch flex gap-[14px] items-center justify-center px-[4px] relative shrink-0 w-[154px] h-[24px]">
      <div className="bg-[#5d3ae9] h-[21px] relative rounded-[100px] shrink-0 w-[5px]" />
      <SharedInReview323 />
    </div>
  );
}

function SharedInReview32() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between px-[4px] py-[8px] relative rounded-[4px] shrink-0 w-full h-[40px]">
      <SharedInReview322 />
      <div className="content-stretch flex gap-[11px] items-center justify-center relative shrink-0 w-[51px] h-[20px]">
        <div className="relative shrink-0 size-[20px]">
          <img alt="" data-zoom="off" src="/teampuzzle/1a8ada283d14573cd0891cd4a10097c6ff6dbf78.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
        <div className="relative shrink-0 size-[20px]">
          <img alt="" data-zoom="off" src="/teampuzzle/859b345062265917d9d2afc08c96de34aac3e6a5.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
      </div>
    </div>
  );
}

function SharedDue27OctWebSaasCrea() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center p-[10px] relative rounded-[12px] shadow-[0px_0px_0px_0px_#00000014,0px_1px_2px_0px_#161a1d24] shrink-0 w-[283px] h-[360px]">
      <div className="[word-break:break-word] content-stretch flex font-medium gap-[184px] items-start leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap w-[260px] h-[22px]">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[22px]">Due:</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[22px]">27 Oct</p>
        </div>
      </div>
      <SharedWebSaas />
      <div className="h-[142px] relative rounded-[4px] shrink-0 w-[263px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[4px]">
          <img alt="" data-zoom="off" src="/teampuzzle/e4990294921c70480f6a8fbc6b2cb65292a3222f.png" className="absolute h-[133.78%] left-[-14.6%] max-w-none top-[-18.17%] w-[128.41%]" />
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap w-[255px] h-[46px]">
        <div className="flex flex-col font-medium justify-center relative shrink-0 text-[#1f2937] text-[18px]">
          <p className="leading-[24px]">Create landing page for man..</p>
        </div>
        <div className="flex flex-col font-normal justify-center relative shrink-0 text-[#6b7280] text-[14px]">
          <p className="leading-[20px]">Landing page for management app</p>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-[263px]">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" data-zoom="off" src="/teampuzzle/35db081c2ba113c3f3868c020f8910c63837d9d0.svg" className="block max-w-none size-full" />
        </div>
      </div>
      <Shared2415 />
    </div>
  );
}

function SharedDue27OctSaasResearch() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center p-[10px] relative rounded-[12px] shadow-[0px_0px_0px_0px_#00000014,0px_1px_2px_0px_#161a1d24] shrink-0 w-[283px] h-[202px]">
      <div className="[word-break:break-word] content-stretch flex font-medium gap-[184px] items-start leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap w-[260px] h-[22px]">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[22px]">Due:</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[22px]">27 Oct</p>
        </div>
      </div>
      <SharedSaasResearch />
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap w-[234px] h-[46px]">
        <div className="flex flex-col font-medium justify-center relative shrink-0 text-[#1f2937] text-[18px]">
          <p className="leading-[24px]">Verify Analytics Dashbaord</p>
        </div>
        <div className="flex flex-col font-normal justify-center relative shrink-0 text-[#6b7280] text-[14px]">
          <p className="leading-[20px]">User research and usability test</p>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-[263px]">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" data-zoom="off" src="/teampuzzle/35db081c2ba113c3f3868c020f8910c63837d9d0.svg" className="block max-w-none size-full" />
        </div>
      </div>
      <Shared5227 />
    </div>
  );
}

function ReviewColumn() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[12px] items-center p-[10px] relative rounded-[8px] shrink-0 w-[314px] h-[646px]">
      <SharedInReview32 />
      <SharedDue27OctWebSaasCrea />
      <SharedDue27OctSaasResearch />
    </div>
  );
}

function SharedInProgress02() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between px-[4px] py-[8px] relative rounded-[4px] shrink-0 w-full h-[40px]">
      <SharedInProgress022 />
      <div className="content-stretch flex gap-[11px] items-center justify-center relative shrink-0 w-[51px] h-[20px]">
        <div className="relative shrink-0 size-[20px]">
          <img alt="" data-zoom="off" src="/teampuzzle/1a8ada283d14573cd0891cd4a10097c6ff6dbf78.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
        <div className="relative shrink-0 size-[20px]">
          <img alt="" data-zoom="off" src="/teampuzzle/859b345062265917d9d2afc08c96de34aac3e6a5.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
      </div>
    </div>
  );
}

function SharedDue27OctCopyWriteCor() {
  return (
    <a href="#core-product-tasks" className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center p-[10px] relative rounded-[12px] shadow-[0px_0px_0px_0px_#00000014,0px_1px_2px_0px_#161a1d24] shrink-0 w-[283px] h-[202px]">
      <div className="[word-break:break-word] content-stretch flex font-medium gap-[184px] items-start leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap w-[260px] h-[22px]">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[22px]">Due:</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[22px]">27 Oct</p>
        </div>
      </div>
      <div className="bg-[#fff3eb] border border-[#e56910] border-solid content-stretch flex items-center justify-center px-[12px] py-[2px] relative rounded-[100px] shrink-0 w-[97px] h-[26px]">
        <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#e56910] text-[14px] whitespace-nowrap">
          <p className="leading-[22px]">Copy write</p>
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap w-[169px] h-[46px]">
        <div className="flex flex-col font-medium justify-center relative shrink-0 text-[#1f2937] text-[18px]">
          <p className="leading-[24px]">Core Product Tasks</p>
        </div>
        <div className="flex flex-col font-normal justify-center relative shrink-0 text-[#6b7280] text-[14px]">
          <p className="leading-[20px]">Sub tasks list</p>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-[263px]">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" data-zoom="off" src="/teampuzzle/35db081c2ba113c3f3868c020f8910c63837d9d0.svg" className="block max-w-none size-full" />
        </div>
      </div>
      <Shared2415 />
    </a>
  );
}

function SharedInProgress02Due27Oct() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[12px] items-center p-[10px] relative rounded-[8px] shrink-0 w-[314px] h-[322px]">
      <SharedInProgress02 />
      <SharedDue27OctCopyWriteCor />
      <button type="button" onClick={() => document.getElementById("task-title")?.focus()} className="bg-[#f3f4f6] content-stretch flex items-center justify-center px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-[266px] h-[36px]">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[103px] h-[20px]">
          <div className="relative shrink-0 size-[20px]">
            <img alt="" data-zoom="off" src="/teampuzzle/88a0744996730360e0ff102ee8445b2762fe55d8.svg" className="absolute block inset-0 max-w-none size-full" />
          </div>
          <p className="[word-break:break-word] font-normal leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">Add a Card</p>
        </div>
      </button>
    </div>
  );
}

function SharedCompleted02() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between px-[4px] py-[8px] relative rounded-[4px] shrink-0 w-full h-[40px]">
      <SharedCompleted022 />
      <div className="content-stretch flex gap-[11px] items-center justify-center relative shrink-0 w-[51px] h-[20px]">
        <div className="relative shrink-0 size-[20px]">
          <img alt="" data-zoom="off" src="/teampuzzle/1a8ada283d14573cd0891cd4a10097c6ff6dbf78.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
        <div className="relative shrink-0 size-[20px]">
          <img alt="" data-zoom="off" src="/teampuzzle/859b345062265917d9d2afc08c96de34aac3e6a5.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
      </div>
    </div>
  );
}

function NewTaskCard() {
  const {task, setTask} = useContext(TaskContext);
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center p-[10px] relative rounded-[12px] shadow-[0px_0px_0px_0px_#00000014,0px_1px_2px_0px_#161a1d24] shrink-0 w-[286px] h-[364px]">
      <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">Create New Task</p>
      </div>
      <div className="bg-white border border-[#d1d5db] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[4px] shrink-0 w-[266px] h-[32px]">
        <input id="task-title" aria-label="Task Title" placeholder="Task Title" value={task.title} onChange={e => setTask({...task, title:e.target.value, saved:false})} className="w-full text-[14px] text-[#374151] placeholder:text-[#9ca3af]" />
      </div>
      <div className="bg-white border border-[#d1d5db] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[4px] shrink-0 w-[266px] h-[32px]">
        <input aria-label="About Task" placeholder="About Task" value={task.description} onChange={e => setTask({...task, description:e.target.value, saved:false})} className="w-full text-[14px] text-[#374151] placeholder:text-[#9ca3af]" />
      </div>
      <SharedTagsSaas />
      <SharedAssignTo />
      <div className="h-0 relative shrink-0 w-[263px]">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" data-zoom="off" src="/teampuzzle/35db081c2ba113c3f3868c020f8910c63837d9d0.svg" className="block max-w-none size-full" />
        </div>
      </div>
      <a href="#upload-files" className="bg-[#f3f0ff] content-stretch flex items-center justify-center px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-[266px] h-[36px]">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[110px] h-[20px]">
          <div className="relative shrink-0 size-[20px]">
            <img alt="" data-zoom="off" src="/teampuzzle/40a4b73d00b03222289cfb37b02efe8a5e2b0a9c.svg" className="absolute block inset-0 max-w-none size-full" />
          </div>
          <span className="[word-break:break-word] font-normal leading-[20px] not-italic relative shrink-0 text-[#5d3ae9] text-[14px] whitespace-nowrap">Upload Files</span>
        </div>
      </a>
      <button type="button" onClick={() => task.title.trim() ? setTask({...task, saved:true}) : document.getElementById("task-title")?.focus()} className="content-stretch flex h-[36px] items-center justify-center overflow-clip px-[24px] py-[8px] relative rounded-[8px] shadow-[0px_4px_8px_0px_#1c2b4140,0px_0px_0px_1px_#5534ce] shrink-0 w-full">
        <div className="absolute bg-gradient-to-b from-[#7973ff] inset-0 pointer-events-none rounded-[8px] to-[#5d3ae9]" />
        <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">
          <p className="leading-[16px]">{task.saved ? "Saved" : "Save"}</p>
        </div>
        <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-2px_2px_0px_#3c2b8442,inset_0px_2px_2px_-1px_#ffffff59]" />
      </button>
    </div>
  );
}

function CompletedColumn() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[12px] items-center p-[10px] relative rounded-[8px] shrink-0 w-[314px] h-[436px]">
      <SharedCompleted02 />
      <NewTaskCard />
    </div>
  );
}

function SharedBackliog02() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between px-[4px] py-[8px] relative rounded-[4px] shrink-0 w-full h-[40px]">
      <SharedBackliog022 />
      <div className="content-stretch flex gap-[11px] items-center justify-center relative shrink-0 w-[51px] h-[20px]">
        <div className="relative shrink-0 size-[20px]">
          <img alt="" data-zoom="off" src="/teampuzzle/1a8ada283d14573cd0891cd4a10097c6ff6dbf78.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
        <div className="relative shrink-0 size-[20px]">
          <img alt="" data-zoom="off" src="/teampuzzle/859b345062265917d9d2afc08c96de34aac3e6a5.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
      </div>
    </div>
  );
}

function SharedDue27OctRedesignCreat() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center p-[10px] relative rounded-[12px] shadow-[0px_0px_0px_0px_#00000014,0px_1px_2px_0px_#161a1d24] shrink-0 w-[283px] h-[202px]">
      <div className="[word-break:break-word] content-stretch flex font-medium gap-[184px] items-start leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap w-[260px] h-[22px]">
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[22px]">Due:</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0">
          <p className="leading-[22px]">27 Oct</p>
        </div>
      </div>
      <div className="bg-[#e9f2ff] border border-[#1d7afc] border-solid content-stretch flex items-center justify-center px-[12px] py-[2px] relative rounded-[100px] shrink-0 w-[87px] h-[26px]">
        <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#1d7afc] text-[14px] whitespace-nowrap">
          <p className="leading-[22px]">Redesign</p>
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap w-[255px] h-[46px]">
        <div className="flex flex-col font-medium justify-center relative shrink-0 text-[#1f2937] text-[18px]">
          <p className="leading-[24px]">Create landing page for man..</p>
        </div>
        <div className="flex flex-col font-normal justify-center relative shrink-0 text-[#6b7280] text-[14px]">
          <p className="leading-[20px]">Landing page for management app</p>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-[263px]">
        <div className="absolute inset-[-0.5px_0]">
          <img alt="" data-zoom="off" src="/teampuzzle/35db081c2ba113c3f3868c020f8910c63837d9d0.svg" className="block max-w-none size-full" />
        </div>
      </div>
      <Shared2415 />
    </div>
  );
}

function SharedBackliog02Due27OctRe() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[12px] items-center p-[10px] relative rounded-[8px] shrink-0 w-[314px] h-[274px]">
      <SharedBackliog02 />
      <SharedDue27OctRedesignCreat />
    </div>
  );
}

function Columns() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-[1352px] h-[646px]">
      <ReviewColumn />
      <SharedInProgress02Due27Oct />
      <CompletedColumn />
      <SharedBackliog02Due27OctRe />
    </div>
  );
}

function Board() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[108px] overflow-clip top-[141px] w-[1376px] h-[862px]">
      <div className="[word-break:break-word] content-stretch flex font-medium gap-[14px] items-center not-italic relative shrink-0 whitespace-nowrap w-[229px] h-[40px]">
        <p className="leading-[40px] relative shrink-0 text-[#374151] text-[32px]">Task tracker</p>
        <p className="leading-[normal] relative shrink-0 text-[#171717] text-[26px]">✅</p>
      </div>
      <BoardMetrics />
      <div className="h-[44px] relative shrink-0 w-[1384px]">
        <div className="absolute bg-white border border-[#e5e7eb] border-solid content-stretch flex gap-[12px] items-start left-0 p-[4px] rounded-[4px] top-0 w-[275px] h-[44px]">
          <div className="bg-[#f9fafb] content-stretch flex items-center justify-center px-[20px] py-[8px] relative rounded-[4px] shrink-0 w-[65px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center whitespace-nowrap">
              <p className="leading-[20px]">List</p>
            </div>
          </div>
          <div className="bg-[#5d3ae9] content-stretch drop-shadow-[0px_2px_2px_#0000000a] flex items-center justify-center px-[20px] py-[8px] relative rounded-[8px] shrink-0 w-[80px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
              <p className="leading-[20px]">Board</p>
            </div>
          </div>
          <div className="bg-[#f9fafb] content-stretch flex items-center justify-center px-[20px] py-[8px] relative rounded-[4px] shrink-0 w-[98px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center whitespace-nowrap">
              <a href="#project-timeline" className="leading-[20px]">TimelIne</a>
            </div>
          </div>
        </div>
      </div>
      <Columns />
    </div>
  );
}

function BoardActions() {
  return (
    <div className="absolute content-stretch flex gap-[24px] items-start left-[1118px] top-[293px] w-[366px] h-[236px]">
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
        <a href="#task-tracker" className="bg-white border border-[#5d3ae9] border-solid content-stretch cursor-pointer flex gap-[6px] items-center justify-center overflow-clip px-[10px] py-[8px] relative rounded-[8px] shadow-[0px_0px_0px_4px_#5d3ae91a] shrink-0">
          <div className="relative shrink-0 size-[20px]">
            <img alt="" data-zoom="off" src="/teampuzzle/aed935031478bf3c0d83e878aeea38cbedd36de1.svg" className="absolute block inset-0 max-w-none size-full" />
          </div>
          <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[16px] text-left whitespace-nowrap">
            <p>
              <span className="leading-[16px]">{"Filter by: "}</span>
              <span className="leading-[16px] text-[#1f2937]">Status</span>
            </p>
          </div>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-180">
              <div className="relative size-[18px]">
                <img alt="" data-zoom="off" src="/teampuzzle/21b673b4974695799ecc0d3f63cd1a0b55d8ffe0.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
            </div>
          </div>
        </a>
        <div className="bg-white border border-[#f3f4f6] border-solid content-stretch flex flex-col items-start overflow-clip px-[4px] relative rounded-[8px] shadow-[0px_4px_8px_0px_#00000024] shrink-0 w-[190px]">
          {["Date", "Status", "Type: Design", "Type: Research"].map((filter,index) => (
            <label key={filter} className="flex h-[48px] w-full cursor-pointer items-center justify-between rounded-[4px] pr-[17px] pl-[12px] text-[14px] text-[#1c2b41] hover:bg-[#f3f4f6]">
              {filter}
              <input type="checkbox" className="size-[18px] accent-[#5d3ae9]" defaultChecked={index===1 || index===2} />
            </label>
          ))}























        </div>
      </div>
      <SharedNewBoard />
    </div>
  );
}

function TrackerBoard() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[257px] top-[141px] w-[1231px] h-[862px]">
      <div className="[word-break:break-word] content-stretch flex font-medium gap-[14px] items-center not-italic relative shrink-0 whitespace-nowrap w-[229px] h-[40px]">
        <p className="leading-[40px] relative shrink-0 text-[#374151] text-[32px]">Task tracker</p>
        <p className="leading-[normal] relative shrink-0 text-[#171717] text-[26px]">✅</p>
      </div>
      <BoardMetrics />
      <div className="content-stretch flex items-center justify-between pr-[24px] relative shrink-0 w-[1231px] h-[44px]">
        <div className="bg-white border border-[#e5e7eb] border-solid content-stretch flex gap-[12px] items-start p-[4px] relative rounded-[4px] shrink-0 w-[275px] h-[44px]">
          <div className="bg-[#f9fafb] content-stretch flex items-center justify-center px-[20px] py-[8px] relative rounded-[4px] shrink-0 w-[65px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center whitespace-nowrap">
              <p className="leading-[20px]">List</p>
            </div>
          </div>
          <div className="bg-[#5d3ae9] content-stretch drop-shadow-[0px_2px_2px_#0000000a] flex items-center justify-center px-[20px] py-[8px] relative rounded-[8px] shrink-0 w-[80px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
              <p className="leading-[20px]">Board</p>
            </div>
          </div>
          <div className="bg-[#f9fafb] content-stretch flex items-center justify-center px-[20px] py-[8px] relative rounded-[4px] shrink-0 w-[98px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center whitespace-nowrap">
              <a href="#project-timeline" className="leading-[20px]">TimelIne</a>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-[261px] h-[36px]">
          <a href="#board-filters" className="bg-white border border-[#d0d0d0] border-solid content-stretch flex gap-[6px] items-center justify-center px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-[85px] h-[36px]">
            <div className="relative shrink-0 size-[20px]">
              <img alt="" data-zoom="off" src="/teampuzzle/aed935031478bf3c0d83e878aeea38cbedd36de1.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[16px] whitespace-nowrap">
              <p className="leading-[16px]">Filter</p>
            </div>
          </a>
          <SharedNewBoard />
        </div>
      </div>
      <div className="content-stretch flex gap-[32px] items-start overflow-clip relative shrink-0 w-[1231px] h-[646px]">
        <ReviewColumn />
        <SharedInProgress02Due27Oct />
        <CompletedColumn />
        <SharedBackliog02Due27OctRe />
      </div>
    </div>
  );
}

function ExpandedRail() {
  return (
    <div className="absolute bg-white border-[#0000000f] border-r border-solid content-stretch flex flex-col h-[929px] items-start justify-between left-0 pb-[32px] pt-[6px] px-[12px] top-[53px] w-[233px]">
      <div className="content-stretch flex flex-col gap-[64px] items-start relative shrink-0 w-[209px] h-[490px]">
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[209px] h-[374px]">
          <div className="content-stretch flex gap-[8px] items-center justify-center p-[12px] relative rounded-[4px] shrink-0 w-full h-[54px]">
            <a href="#board-filters" className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-[141px] h-[30px]">
              <div className="relative shrink-0 size-[24px]">
                <img alt="" data-zoom="off" src="/teampuzzle/8462b33f02a7ed501dc92393d4c88477580ace17.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
              <div className="[word-break:break-word] flex flex-col font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[20px] w-[113px]">
                <p className="leading-[30px]">teampuzzle</p>
              </div>
            </a>
            <a href="#pro-subscription" className="bg-[#fff7d6] border border-[#e2b203] border-solid content-stretch flex items-center justify-center px-[8px] py-[2px] relative rounded-[24px] shrink-0 w-[36px] h-[20px]">
              <p className="[word-break:break-word] font-medium leading-[16px] not-italic relative shrink-0 text-[#e2b203] text-[12px] whitespace-nowrap">Pro</p>
            </a>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full h-[304px]">
            <a href="#board-filters" aria-label="Board filters" className="bg-white content-stretch flex gap-[8px] h-[48px] items-center overflow-clip pl-[12px] pr-[24px] relative rounded-[4px] shrink-0 w-full">
              <div className="relative shrink-0 size-[24px]">
                <img alt="" data-zoom="off" src="/teampuzzle/460722251f4a92edcc259cc3ce192d5cee30165e.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
              <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">
                <p className="leading-[22px]">Dashboard</p>
              </div>
            </a>
            <a href="#core-product-tasks" aria-label="Core product tasks" className="bg-[#f9fafb] border-[#5d3ae9] border-r-4 border-solid content-stretch flex gap-[8px] h-[48px] items-center overflow-clip pl-[12px] pr-[24px] relative rounded-[4px] shrink-0 w-full">
              <div className="overflow-clip relative shrink-0 size-[22px]">
                <img alt="" data-zoom="off" src="/teampuzzle/ece38c5b4d86c98b8e1c459efaa3f7c4c9176466.svg" className="absolute block inset-0 max-w-none size-full" />
                <div className="absolute contents inset-[10.33%_10.37%_9.26%_9.26%]">
                  <div className="absolute inset-[10.33%_10.37%_9.26%_9.26%]">
                    <img alt="" data-zoom="off" src="/teampuzzle/2ada0aac37bd1b1e93262d89615e774553c40baf.svg" className="absolute block inset-0 max-w-none size-full" />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#171717] text-[14px] whitespace-nowrap">
                <p className="leading-[22px]">Task Tracker</p>
              </div>
            </a>
            <div className="bg-white content-stretch flex gap-[8px] h-[48px] items-center overflow-clip pl-[12px] pr-[24px] relative rounded-[4px] shrink-0 w-full">
              <div className="relative shrink-0 size-[22px]">
                <img alt="" data-zoom="off" src="/teampuzzle/2a6130365ced476aa11598a47efadc1c69ef77be.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
              <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">
                <p className="leading-[22px]">Progress</p>
              </div>
            </div>
            <div className="bg-white content-stretch flex gap-[8px] h-[48px] items-center overflow-clip pl-[12px] pr-[24px] relative rounded-[4px] shrink-0 w-full">
              <div className="relative shrink-0 size-[22px]">
                <img alt="" data-zoom="off" src="/teampuzzle/2ebecd4c0c3c40231633e4ca9863a94ea22a146b.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
              <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">
                <p className="leading-[22px]">Team Members</p>
              </div>
            </div>
            <div className="bg-white content-stretch flex gap-[8px] h-[48px] items-center overflow-clip pl-[12px] pr-[24px] relative rounded-[4px] shrink-0 w-full">
              <div className="overflow-clip relative shrink-0 size-[22px]">
                <img alt="" data-zoom="off" src="/teampuzzle/71528101bc3bd43e5f0ccc90412f424bb091e14d.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
              <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">
                <p className="leading-[22px]">Messages</p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[4px] items-start px-[12px] relative shrink-0 w-[174px] h-[52px]">
          <p className="[word-break:break-word] font-medium leading-[22px] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap">Theme</p>
          <div className="content-stretch flex gap-[14px] items-center relative shrink-0 w-[150px] h-[26px]">
            <p className="[word-break:break-word] font-medium leading-[22px] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap">Light</p>
            <div className="bg-[#f9fafb] border border-[#e5e7eb] border-solid content-stretch flex gap-[2px] items-center p-[2px] relative rounded-[100px] shrink-0 w-[56px] h-[26px]">
              <div className="relative shrink-0 size-[20px]">
                <img alt="" data-zoom="off" src="/teampuzzle/e3b1ea1aeb180192d00cdc34170fad5c7b9aa4ac.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
              <div className="relative shrink-0 size-[22px]">
                <img alt="" data-zoom="off" src="/teampuzzle/84a132a53870665cd4d0be1828a8585c29e0126f.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
            </div>
            <p className="[word-break:break-word] font-medium leading-[22px] not-italic relative shrink-0 text-[#9ca3af] text-[14px] whitespace-nowrap">Dark</p>
          </div>
        </div>
      </div>
      <a href="#pro-subscription" className="bg-white border border-[#f3f4f6] border-solid content-stretch drop-shadow-[0px_2px_2px_#0000000a] flex flex-col gap-[8px] items-center justify-center p-[12px] relative rounded-[4px] shrink-0 w-[209px] h-[106px]">
        <div className="h-[46px] overflow-clip relative shrink-0 w-[171px]">
          <div className="absolute contents right-0 top-0 w-[170px] h-[46px]">
            <div className="absolute right-[120px] size-[21px] top-0">
              <img alt="" data-zoom="off" src="/teampuzzle/8dc9156de2841396d823731ca2c151b55f271d51.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-[149px] size-[21px] top-0">
              <img alt="" data-zoom="off" src="/teampuzzle/5024074492645cd181b1bced395655ddf8711b6c.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-[136px] size-[21px] top-[25px]">
              <img alt="" data-zoom="off" src="/teampuzzle/993f85569e7d3f10cdbd4c5df6e2d22b1843d823.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-[90px] size-[21px] top-0">
              <img alt="" data-zoom="off" src="/teampuzzle/aa653d99e8d3847c4ea19b2ed679130a0e6fbb48.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-[106px] size-[21px] top-[25px]">
              <img alt="" data-zoom="off" src="/teampuzzle/e7ed24f9f162cf1fbddfb31234b1a5fd5634d36e.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-[60px] size-[21px] top-0">
              <img alt="" data-zoom="off" src="/teampuzzle/1f00f1375a272cc1a5e7d6dfd044959a1db70b74.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-[76px] size-[21px] top-[25px]">
              <img alt="" data-zoom="off" src="/teampuzzle/107996795875888071b3ddd1f8393886a859e23e.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-[30px] size-[21px] top-0">
              <img alt="" data-zoom="off" src="/teampuzzle/1fe23b63846208da16e6a0f73edf04fcae852745.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-[46px] size-[21px] top-[25px]">
              <img alt="" data-zoom="off" src="/teampuzzle/5f0ebac48e290f1dd2e7e515a1d7414df9ee7220.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-0 size-[21px] top-0">
              <img alt="" data-zoom="off" src="/teampuzzle/2089d0b5a9dde5f976b7207fb5ed0cd828ae6338.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute right-[16px] size-[21px] top-[25px]">
              <img alt="" data-zoom="off" src="/teampuzzle/3c692447c9607801030a57d84c714b98ea1c5419.png" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="absolute bg-gradient-to-b from-[#ffffff00] h-[19px] right-0 to-white top-[27px] w-[157px]" />
          </div>
        </div>
        <div className="content-stretch flex items-center justify-center relative shrink-0 w-[185px] h-[28px]">
          <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[0] not-italic relative shrink-0 text-black whitespace-nowrap w-[165px] h-[28px]">
            <div className="flex flex-col font-medium justify-center relative shrink-0 text-[12px]">
              <p className="leading-[16px]">Bring your teammates</p>
            </div>
            <div className="flex flex-col font-normal justify-center relative shrink-0 text-[10px]">
              <p className="leading-[12px]">Share the work. Enjoy the benefits.</p>
            </div>
          </div>
          <div className="relative shrink-0 size-[20px]">
            <img alt="" data-zoom="off" src="/teampuzzle/30a0cc7fec9c6e84b04b35a13bf0ff12d442481f.svg" className="absolute block inset-0 max-w-none size-full" />
          </div>
        </div>
      </a>
      <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-full h-[20px]">
        <div className="relative shrink-0 size-[20px]">
          <img alt="" data-zoom="off" src="/teampuzzle/f4e0ab184a97d68bb434cb7347945a4298e33779.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
        <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] whitespace-nowrap">
          <p className="leading-[16px]">Yamparala.Design 2024.</p>
        </div>
      </div>
    </div>
  );
}

function ProjectRail() {
  return (
    <div className="absolute bg-white border-[#0000000f] border-r border-solid bottom-0 content-stretch flex flex-col h-[929px] items-center justify-between left-0 pb-[32px] pt-[6px] px-[12px] w-[84px]">
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[60px] h-[396px]">
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center p-[12px] relative rounded-[4px] shrink-0 w-full h-[76px]">
          <a href="#task-tracker" aria-label="Task tracker" className="relative shrink-0 size-[24px]">
            <img alt="" data-zoom="off" src="/teampuzzle/8462b33f02a7ed501dc92393d4c88477580ace17.svg" className="absolute block inset-0 max-w-none size-full" />
          </a>
          <a href="#pro-subscription" className="bg-[#fff7d6] border border-[#e2b203] border-solid content-stretch flex items-center justify-center px-[8px] py-[2px] relative rounded-[24px] shrink-0 w-[36px] h-[20px]">
            <p className="[word-break:break-word] font-medium leading-[16px] not-italic relative shrink-0 text-[#e2b203] text-[12px] whitespace-nowrap">Pro</p>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full h-[304px]">
          <a href="#task-tracker" aria-label="Task tracker" className="bg-white content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="relative shrink-0 size-[24px]">
              <img alt="" data-zoom="off" src="/teampuzzle/460722251f4a92edcc259cc3ce192d5cee30165e.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </a>
          <a href="#board-filters" aria-label="Board filters" className="bg-[#f9fafb] border-[#5d3ae9] border-r-4 border-solid content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="overflow-clip relative shrink-0 size-[22px]">
              <img alt="" data-zoom="off" src="/teampuzzle/ece38c5b4d86c98b8e1c459efaa3f7c4c9176466.svg" className="absolute block inset-0 max-w-none size-full" />
              <div className="absolute contents inset-[10.33%_10.37%_9.26%_9.26%]">
                <div className="absolute inset-[10.33%_10.37%_9.26%_9.26%]">
                  <img alt="" data-zoom="off" src="/teampuzzle/2ada0aac37bd1b1e93262d89615e774553c40baf.svg" className="absolute block inset-0 max-w-none size-full" />
                </div>
              </div>
            </div>
          </a>
          <div className="bg-white content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="relative shrink-0 size-[22px]">
              <img alt="" data-zoom="off" src="/teampuzzle/2a6130365ced476aa11598a47efadc1c69ef77be.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </div>
          <div className="bg-white content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="relative shrink-0 size-[22px]">
              <img alt="" data-zoom="off" src="/teampuzzle/2ebecd4c0c3c40231633e4ca9863a94ea22a146b.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </div>
          <div className="bg-white content-stretch flex h-[48px] items-center justify-center overflow-clip px-[12px] relative rounded-[4px] shrink-0 w-full">
            <div className="overflow-clip relative shrink-0 size-[22px]">
              <img alt="" data-zoom="off" src="/teampuzzle/71528101bc3bd43e5f0ccc90412f424bb091e14d.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </div>
        </div>
      </div>
      <SharedTheme2 />
    </div>
  );
}

function ProjectBoard() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[108px] overflow-clip top-[141px] w-[1376px] h-[834px]">
      <div className="content-stretch flex items-center justify-center relative shrink-0 w-[355px] h-[32px]">
        <a href="#task-tracker" className="bg-white content-stretch flex gap-[4px] items-center justify-center p-[6px] relative rounded-[8px] shrink-0 w-[118px] h-[32px]">
          <div className="overflow-clip relative shrink-0 size-[16px]">
            <img alt="" data-zoom="off" src="/teampuzzle/6909f56a225d54019dbbe850ee0b23e51e80603f.svg" className="absolute block inset-0 max-w-none size-full" />
            <div className="absolute inset-[8.33%]">
              <img alt="" data-zoom="off" src="/teampuzzle/a5dab2ef4f9ecba8edc3509143978c5fb05647c7.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </div>
          <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">Task Tracker</p>
        </a>
        <div className="relative shrink-0 size-[24px]">
          <img alt="" data-zoom="off" src="/teampuzzle/57c15dbd5a036b26c9de338b72a343b5a9555373.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
        <div className="bg-white content-stretch flex items-center justify-center p-[6px] relative rounded-[8px] shrink-0 w-[88px] h-[32px]">
          <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">In Progress</p>
        </div>
        <div className="relative shrink-0 size-[24px]">
          <img alt="" data-zoom="off" src="/teampuzzle/57c15dbd5a036b26c9de338b72a343b5a9555373.svg" className="absolute block inset-0 max-w-none size-full" />
        </div>
        <div className="bg-white border-[#f3f4f6] border-[0.5px] border-solid content-stretch drop-shadow-[0px_2px_1px_#f8f9fb] flex items-center justify-center p-[6px] relative rounded-[8px] shrink-0 w-[101px] h-[32px]">
          <p className="[word-break:break-word] font-medium leading-[20px] not-italic relative shrink-0 text-[#374151] text-[14px] whitespace-nowrap">Core Product</p>
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex font-medium gap-[14px] items-center not-italic relative shrink-0 whitespace-nowrap w-[340px] h-[40px]">
        <p className="leading-[40px] relative shrink-0 text-[#374151] text-[32px]">Core Product Tasks</p>
        <p className="leading-[normal] relative shrink-0 text-[#171717] text-[26px]">🏆</p>
      </div>
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-[1352px] h-[44px]">
        <div className="bg-white border border-[#e5e7eb] border-solid content-stretch flex gap-[12px] items-start p-[4px] relative rounded-[4px] shrink-0 w-[467px] h-[44px]">
          <div className="bg-[#f9fafb] content-stretch flex items-center justify-center px-[20px] py-[8px] relative rounded-[4px] shrink-0 w-[98px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center whitespace-nowrap">
              <p className="leading-[20px]">Planning</p>
            </div>
          </div>
          <div className="bg-[#5d3ae9] content-stretch drop-shadow-[0px_2px_2px_#0000000a] flex items-center justify-center px-[20px] py-[8px] relative rounded-[8px] shrink-0 w-[130px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
              <p className="leading-[20px]">Current Work</p>
            </div>
          </div>
          <a href="#project-timeline" className="bg-[#f9fafb] content-stretch flex items-center justify-center px-[20px] py-[8px] relative rounded-[4px] shrink-0 w-[104px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center whitespace-nowrap">
              <p className="leading-[20px]">Roadmap</p>
            </div>
          </a>
          <div className="bg-[#f9fafb] content-stretch flex items-center justify-center px-[20px] py-[8px] relative rounded-[4px] shrink-0 w-[91px] h-[36px]">
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center whitespace-nowrap">
              <p className="leading-[20px]">Archive</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-[285px] h-[36px]">
          <a href="#board-filters" className="bg-white border border-[#d0d0d0] border-solid content-stretch cursor-pointer flex gap-[6px] items-center justify-center px-[10px] py-[8px] relative rounded-[8px] shrink-0">
            <div className="relative shrink-0 size-[20px]">
              <img alt="" data-zoom="off" src="/teampuzzle/aed935031478bf3c0d83e878aeea38cbedd36de1.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
            <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[16px] text-left whitespace-nowrap">
              <p className="leading-[16px]">Filter</p>
            </div>
            <div className="relative shrink-0 size-[18px]">
              <img alt="" data-zoom="off" src="/teampuzzle/e2b56e3d392cf2f0555c7cd55ddefa46fce4b6fc.svg" className="absolute block inset-0 max-w-none size-full" />
            </div>
          </a>
          <SharedNewBoard />
        </div>
      </div>
      <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-[1352px] h-[646px]">
        <div className="bg-[#f9fafb] h-[646px] relative rounded-[8px] shrink-0 w-[314px]">
          <div className="absolute bg-white content-stretch flex items-center justify-between left-[10px] px-[4px] py-[8px] rounded-[4px] top-[10px] w-[294px] h-[40px]">
            <div className="content-stretch flex gap-[14px] items-center justify-center px-[4px] relative shrink-0 w-[115px] h-[24px]">
              <div className="bg-[#5d3ae9] h-[21px] relative rounded-[100px] shrink-0 w-[5px]" />
              <div className="content-stretch flex gap-[6px] items-center justify-center relative shrink-0 w-[88px] h-[24px]">
                <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[18px] whitespace-nowrap">
                  <p className="leading-[24px]">Todo</p>
                </div>
                <div className="bg-[#f3f0ff] border-[#5d3ae9] border-[0.5px] border-solid content-stretch flex flex-col h-[20px] items-center justify-center relative rounded-[16px] shrink-0 w-[38px]">
                  <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#5d3ae9] text-[14px] text-center whitespace-nowrap">
                    <p className="leading-[20px]">32</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[11px] items-center justify-center relative shrink-0 w-[51px] h-[20px]">
              <div className="relative shrink-0 size-[20px]">
                <img alt="" data-zoom="off" src="/teampuzzle/1a8ada283d14573cd0891cd4a10097c6ff6dbf78.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
              <div className="relative shrink-0 size-[20px]">
                <img alt="" data-zoom="off" src="/teampuzzle/859b345062265917d9d2afc08c96de34aac3e6a5.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
            </div>
          </div>
          <div className="absolute bg-white content-stretch flex flex-col gap-[16px] items-start justify-center left-[15.5px] p-[10px] rounded-[12px] shadow-[0px_0px_0px_0px_#00000014,0px_1px_2px_0px_#161a1d24] top-[62px] w-[283px] h-[360px]">
            <div className="[word-break:break-word] content-stretch flex font-medium gap-[184px] items-start leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap w-[260px] h-[22px]">
              <div className="flex flex-col justify-center relative shrink-0">
                <p className="leading-[22px]">Due:</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0">
                <p className="leading-[22px]">27 Oct</p>
              </div>
            </div>
            <SharedWebSaas />
            <div className="h-[142px] relative rounded-[4px] shrink-0 w-[263px]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[4px]">
                <img alt="" data-zoom="off" src="/teampuzzle/e4990294921c70480f6a8fbc6b2cb65292a3222f.png" className="absolute h-[133.78%] left-[-14.6%] max-w-none top-[-18.17%] w-[128.41%]" />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap w-[255px] h-[46px]">
              <div className="flex flex-col font-medium justify-center relative shrink-0 text-[#1f2937] text-[18px]">
                <p className="leading-[24px]">Create landing page for man..</p>
              </div>
              <div className="flex flex-col font-normal justify-center relative shrink-0 text-[#6b7280] text-[14px]">
                <p className="leading-[20px]">Landing page for management app</p>
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-[263px]">
              <div className="absolute inset-[-0.5px_0]">
                <img alt="" data-zoom="off" src="/teampuzzle/35db081c2ba113c3f3868c020f8910c63837d9d0.svg" className="block max-w-none size-full" />
              </div>
            </div>
            <Shared2415 />
          </div>
          <div className="absolute flex h-[217.334px] items-center justify-center left-[88.63px] top-[364.33px] w-[293.733px]">
            <div className="flex-none rotate-[-3.17deg]">
              <div className="bg-white content-stretch drop-shadow-[0px_8px_8px_#00000024] flex flex-col gap-[16px] items-start justify-center p-[10px] relative rounded-[12px]">
                <div className="[word-break:break-word] content-stretch flex font-medium gap-[184px] items-start leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap w-[260.819px] h-[36.338px]">
                  <div className="flex flex-col justify-center relative shrink-0">
                    <p className="leading-[22px]">Due:</p>
                  </div>
                  <div className="flex flex-col justify-center relative shrink-0">
                    <p className="leading-[22px]">27 Oct</p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-[151.208px] h-[34.252px]">
                  <div className="bg-[#dfd8fd] border border-[#5d3ae9] border-solid content-stretch flex items-center justify-center px-[12px] py-[2px] relative rounded-[100px] shrink-0 w-[58.35px] h-[29.111px]">
                    <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#5d3ae9] text-[14px] whitespace-nowrap">
                      <p className="leading-[22px]">Saas</p>
                    </div>
                  </div>
                  <div className="bg-[#dcfff1] border border-[#22a06b] border-solid content-stretch flex items-center justify-center px-[12px] py-[2px] relative rounded-[100px] shrink-0 w-[88.304px] h-[30.769px]">
                    <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#2898bd] text-[14px] whitespace-nowrap">
                      <p className="leading-[22px]">Research</p>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap w-[236.185px] h-[58.864px]">
                  <div className="flex flex-col font-medium justify-center relative shrink-0 text-[#1f2937] text-[18px]">
                    <p className="leading-[24px]">Verify Analytics Dashbaord</p>
                  </div>
                  <div className="flex flex-col font-normal justify-center relative shrink-0 text-[#6b7280] text-[14px]">
                    <p className="leading-[20px]">User research and usability test</p>
                  </div>
                </div>
                <div className="h-0 relative shrink-0 w-[263px]">
                  <div className="absolute inset-[-0.5px_0]">
                    <img alt="" data-zoom="off" src="/teampuzzle/35db081c2ba113c3f3868c020f8910c63837d9d0.svg" className="block max-w-none size-full" />
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full h-[38.501px]">
                  <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-[139.005px] h-[29.594px]">
                    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-[32.169px] h-[23.68px]">
                      <div className="relative shrink-0 size-[18px]">
                        <img alt="" data-zoom="off" src="/teampuzzle/6278da70183a5282761ad8feb398934f5974dd37.svg" className="absolute block inset-0 max-w-none size-full" />
                      </div>
                      <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[14px] whitespace-nowrap">
                        <p className="leading-[22px]">5</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-[32.169px] h-[23.68px]">
                      <div className="relative shrink-0 size-[18px]">
                        <img alt="" data-zoom="off" src="/teampuzzle/1bf010c842088b73f5d6dcffcd1ad151a7a9d582.svg" className="absolute block inset-0 max-w-none size-full" />
                      </div>
                      <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[14px] whitespace-nowrap">
                        <p className="leading-[22px]">2</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-[45.149px] h-[24.398px]">
                      <div className="relative shrink-0 size-[18px]">
                        <img alt="" data-zoom="off" src="/teampuzzle/f5455bf0808cc2211a55fa270386470071301110.svg" className="absolute block inset-0 max-w-none size-full" />
                      </div>
                      <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[14px] whitespace-nowrap">
                        <p className="leading-[22px]">2/7</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-[41.265px] h-[26.174px]">
                    <div className="col-1 ml-0 mt-0 relative rounded-[19.396px] row-1 size-[24px]">
                      <img alt="" data-zoom="off" src="/teampuzzle/83dbf65bb1c4a236ba00f237e4aa7318e5826916.png" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[19.396px] size-full" />
                    </div>
                    <div className="col-1 ml-[16px] mt-0 relative rounded-[19.396px] row-1 size-[24px]">
                      <img alt="" data-zoom="off" src="/teampuzzle/8c4c1c142d2293ba23e771ed590cf531a71d5af7.png" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[19.396px] size-full" />
                    </div>
                  </div>
                </div>
                <div className="absolute flex items-center justify-center left-[120.62px] size-[31.138px] top-[6.33px]">
                  <div className="flex-none rotate-[-2.22deg]">
                    <div className="relative size-[30px]">
                      <img alt="" data-zoom="off" src="/teampuzzle/d8515911c277788b42b0bacedf41266c13b37442.svg" className="absolute block inset-0 max-w-none size-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[12px] items-center p-[10px] relative rounded-[8px] shrink-0 w-[314px] h-[322px]">
          <SharedInProgress02 />
          <div className="bg-white content-stretch flex flex-col gap-[16px] items-start justify-center p-[10px] relative rounded-[12px] shadow-[0px_0px_0px_0px_#00000014,0px_1px_2px_0px_#161a1d24] shrink-0 w-[283px] h-[202px]">
            <div className="[word-break:break-word] content-stretch flex font-medium gap-[184px] items-start leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] whitespace-nowrap w-[260px] h-[22px]">
              <div className="flex flex-col justify-center relative shrink-0">
                <p className="leading-[22px]">Due:</p>
              </div>
              <div className="flex flex-col justify-center relative shrink-0">
                <p className="leading-[22px]">27 Oct</p>
              </div>
            </div>
            <div className="bg-[#fff3eb] border border-[#e56910] border-solid content-stretch flex items-center justify-center px-[12px] py-[2px] relative rounded-[100px] shrink-0 w-[97px] h-[26px]">
              <div className="[word-break:break-word] flex flex-col font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#e56910] text-[14px] whitespace-nowrap">
                <p className="leading-[22px]">Copy write</p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap w-[169px] h-[46px]">
              <div className="flex flex-col font-medium justify-center relative shrink-0 text-[#1f2937] text-[18px]">
                <p className="leading-[24px]">Core Product Tasks</p>
              </div>
              <div className="flex flex-col font-normal justify-center relative shrink-0 text-[#6b7280] text-[14px]">
                <p className="leading-[20px]">Sub tasks list</p>
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-[263px]">
              <div className="absolute inset-[-0.5px_0]">
                <img alt="" data-zoom="off" src="/teampuzzle/35db081c2ba113c3f3868c020f8910c63837d9d0.svg" className="block max-w-none size-full" />
              </div>
            </div>
            <Shared2415 />
          </div>
          <button type="button" onClick={() => document.getElementById("task-title")?.focus()} className="bg-[#f3f4f6] content-stretch flex items-center justify-center px-[12px] py-[8px] relative rounded-[8px] shrink-0 w-[266px] h-[36px]">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[103px] h-[20px]">
              <div className="relative shrink-0 size-[20px]">
                <img alt="" data-zoom="off" src="/teampuzzle/88a0744996730360e0ff102ee8445b2762fe55d8.svg" className="absolute block inset-0 max-w-none size-full" />
              </div>
              <p className="[word-break:break-word] font-normal leading-[20px] not-italic relative shrink-0 text-[#6b7280] text-[14px] whitespace-nowrap">Add a Card</p>
            </div>
          </button>
        </div>
        <CompletedColumn />
        <SharedBackliog02Due27OctRe />
      </div>
    </div>
  );
}

export function BoardFilters() {
  return (
    <div className="bg-white overflow-clip relative rounded-[12px] size-full">
      <TopBar />
      <BrowserToolbar />
      <CompactRail />
      <Board />
      <BoardActions />
    </div>
  );
}

export function TaskTracker() {
  return (
    <div className="bg-white overflow-clip relative rounded-[12px] size-full">
      <div className="absolute bg-white border-[#0000000f] border-b border-solid content-stretch flex items-center justify-between left-[233px] px-[20px] py-[8px] top-[53px] w-[1279px] h-[64px]">
        <SearchBar />
        <ProfileTools />
      </div>
      <BrowserToolbar />
      <TrackerBoard />
      <ExpandedRail />
    </div>
  );
}

export function CoreProductTasks() {
  return (
    <div className="bg-white overflow-clip relative rounded-[12px] size-full">
      <TopBar />
      <BrowserToolbar />
      <ProjectRail />
      <ProjectBoard />
    </div>
  );
}
