import {updatedAreas,type LinkArea} from "./flow";

export const wellness = [
  [36,"check-in","Check-In language"],[38,"phone","Check-In phone"],[41,"issues","Common issues"],
  [90,"app","Patient app"],[48,"start","First visit"],[49,"add-medicine","Add medicine"],
  [54,"reminder","Daily reminder"],[125,"mark","Mark medicine"],[59,"medicines","Medicine reminders"],
  [50,"sync","Connect health apps"],[51,"connected","Health app sync"],
  [58,"record","Record your health"],[55,"progress","Score progress"],[56,"actions","Score actions"],
  [57,"score","Health score"],[60,"log","Log health"],[61,"question","Symptom question"],[62,"complete","Health logged"],
  [99,"visits","Hospital overview"],[100,"tests","Test reports"],[103,"explanation","Report explanation"],
  [101,"insurance","Insurance details"],[104,"schedule","Visit schedule"],[105,"doctors","Available doctors"],
  [106,"time","Time selected"],[107,"booking","Booking details"],[108,"confirmation","Visit confirmed"],
  [109,"nearby","Nearby services"],[119,"directory","Service directory"],[120,"discover","Discover offers"]
] as const;

const row=(to:string,y:number,height=70):LinkArea=>[to,12,y,369,height];
const nav=(top:number):LinkArea[]=>[["visits",15,top,140,70],["reminder",155,top,100,70],["nearby",255,top,125,70]];
const dashboard=(score:string,sync:string):LinkArea[]=>[
  row(score,111,125),row("medicines",245,211),row(sync,474,240),row("log",720,77),...nav(886)
];
const availability:LinkArea[]=[row("schedule",568,53),...nav(1228)];
export const wellnessAreas:Record<string,LinkArea[]>={
  "check-in":[row("phone",376,138)],phone:updatedAreas.welcome,issues:updatedAreas.concerns,
  app:[row("start",60,745)],
  start:[row("record",111,134),row("add-medicine",266,197),row("sync",481,245),row("log",741,62),...nav(886)],
  "add-medicine":[row("start",47,99),row("reminder",628,69)],
  reminder:dashboard("record","sync"),mark:dashboard("score","connected"),
  progress:dashboard("score","connected"),actions:dashboard("score","sync"),
  medicines:[row("reminder",110,56),row("mark",239,67),row("add-medicine",478,183),...nav(752)],
  sync:[row("connected",687,94)],connected:[row("actions",687,94)],
  record:[row("progress",345,222),...nav(752)],score:[row("progress",100,66),row("record",443,402),...nav(996)],
  log:[row("question",337,556),...nav(979)],question:[row("complete",331,338),...nav(750)],
  complete:[row("log",101,57),...nav(750)],
  visits:[row("schedule",108,158),row("tests",277,185),row("medicines",477,133),row("insurance",618,267),...nav(1121)],
  tests:[row("results",432,87),row("explanation",704,260),row("reports",984,225),...nav(1229)],
  explanation:[row("tests",47,244),row("results",625,155),...nav(805)],
  insurance:[row("visits",110,254),...nav(805)],
  schedule:[["doctors",300,685,86,80,"Book a visit"],row("doctors",323,65),["doctors",18,619,173,74],["check-in",197,619,173,74],...nav(1228)],
  doctors:[row("time",354,76),row("time",465,99),...availability],
  time:[row("doctors",465,99),row("booking",624,61),...availability],
  booking:[row("time",81,176),row("confirmation",664,85),...nav(768)],
  confirmation:[row("visits",479,85),...nav(768)],
  nearby:[row("discover",105,80),row("directory",342,79),row("medicines",433,143),row("tests",586,150),row("visits",746,151),...nav(1154)],
  directory:[row("discover",106,76),row("nearby",348,68),row("medicines",430,152),row("tests",587,155),row("visits",749,151),...nav(1154)],
  discover:[row("directory",109,72),row("nearby",187,250),row("tests",453,99),...nav(801)]
};
