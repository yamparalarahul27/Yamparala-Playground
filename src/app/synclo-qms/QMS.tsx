"use client";

import type { CSSProperties } from "react";
import Showcase from "@/components/showcase/Showcase";
import data from "./layers.json";
import css from "./qms.module.css";

type Layer={x:number;y:number;w:number;h:number;s:number;icon?:string;text?:string;children?:Layer[]};
const views:Layer[]=data.views;
const styles=data.styles as CSSProperties[];
const titles=[
  "History input","Add sections","Upload files","AI treatment","Home","Live queue","Emergency","Emergency after transfer","Referrals",
  "Patient search","Doctor search","Doctor added","Referral note","Patient profile","Custom diagnosis","Medicine search",
  "Added medicines","Suggested tests","Suggested follow-up","Custom follow-up","Custom tests","Custom overview","Prescription",
  "Preview panel","Medicines","Medicine selection","Medicine information","Intake","Custom intake","Suggested overview",
  "Intake details","Generating prescription","After consultation","Prescription sheet","Navigation","Treatment button",
  "Pain scale","Present illness","Past history","Examination","Investigation","Personal info","Visit history","Allergies",
  "Plan progress","Prescription details","Remove test","Decline referral","Remove medicine","Patient analytics","Bounty",
  "Icons","Header","Patient actions","Medicine card","Medicine row","Suggested diagnosis","Plan type","Vitals history","Cancel plan"
];
const groups={
  Clinic:[4,34,5,6,7,13,58,32],
  Referrals:[8,9,10,11,12,47],
  Records:[37,38,39,40,0,1,2,41,42,43],
  Consultation:[57,56,14,15,16,24,25,26,27,28,30,17,20,18,19,21,29,31,22,33,45,46,48,59],
  Components:[3,23,35,36,44,49,50,51,52,53,54,55]
};
const slug=(id:number)=>titles[id].toLowerCase().replaceAll(" ","-");
type Area=[to:number,x:number,y:number,width:number,height:number];
const back=(to:number):Area=>[to,18,22,131,53];
const next=(to:number):Area=>[to,815,693,265,99];
const queue:Area[]=[[5,30,278,350,61],[6,380,278,350,61],[4,912,125,165,50]];
const links:Record<number,Area[]>={
  4:[[5,640,296,445,85],[5,32,295,580,130],[5,32,425,290,48],[6,322,425,290,48],[13,32,473,580,530]],
  5:[...queue,[9,328,430,211,70],[32,540,430,157,70],[7,698,432,165,58],[13,865,432,118,58],[13,869,504,111,50]],
  6:[...queue,[9,328,430,211,70],[32,540,430,157,70],[13,700,430,155,70]],
  7:[...queue,[9,328,430,211,70],[32,540,430,157,70],[13,700,430,155,70],[9,328,570,211,70],[32,540,570,157,70],[13,700,570,155,70]],
  8:[back(34),[9,861,23,221,58],[13,656,742,123,58],[47,779,742,133,58]],
  9:[back(8),[10,256,234,799,370],[10,900,678,175,78]],
  10:[back(9),[11,252,350,800,323],[11,900,678,175,78]],
  11:[back(10),[12,258,420,800,136],[2,260,575,272,90],[12,900,678,175,78]],
  12:[back(11),[8,900,678,175,78]],
  13:[back(5),[57,870,118,203,76],[53,737,118,130,76],[58,43,530,234,60],[1,954,196,118,58],[37,953,361,119,57],[2,953,638,119,61],[37,926,927,139,274]],
  32:[back(13),[5,863,96,214,82]],
  34:[[4,0,0,282,65],[5,0,65,282,60],[8,0,125,282,60],[4,282,0,830,845]],
  57:[[56,263,151,350,69],[14,613,151,418,69]],
  56:[[14,634,152,405,68],[24,925,449,116,61]],
  14:[[56,261,150,363,70],[15,257,384,394,60]],
  15:[[16,257,445,394,131]],
  16:[[20,264,662,180,55],[19,454,662,182,55],[48,978,363,78,190]],
  24:[[25,257,181,393,57],[26,680,154,339,177]],
  25:[[26,680,154,339,177]],27:[[30,260,251,328,272],[17,268,595,243,52],[18,268,647,243,52]],28:[[30,260,251,328,272],[20,268,595,243,52],[19,268,647,243,52]],
  17:[[46,971,308,77,133]],20:[[46,971,308,77,133]],
  22:[[33,890,131,160,66]],31:[[22,253,151,790,530]],
};
const steps:Record<number,[number,number]>={
  57:[13,56],56:[57,24],14:[57,15],15:[14,16],16:[15,28],24:[56,25],25:[24,27],
  27:[25,29],28:[16,21],17:[27,27],18:[27,27],19:[16,16],20:[16,16],
  21:[28,22],29:[27,31],31:[29,22],22:[21,32]
};
const panels:Record<number,number>={0:37,1:13,2:13,26:24,30:27,33:22,37:13,38:13,39:13,40:13,41:13,43:13,46:20,47:8,48:16,58:13,59:13};
function LayerView({node}:{node:Layer}){
  const style:CSSProperties={left:node.x,top:node.y,width:node.w,height:node.h,...styles[node.s]};
  if(node.icon)style.backgroundImage="url(/synclo-qms/"+node.icon+")";
  return <div style={style}>{node.text}{node.children?.map((child,i)=><LayerView key={i} node={child}/>)}</div>;
}
function Screen({id}:{id:number}){
  const view=views[id],parent=panels[id];
  const targets=[...links[id]??[]];
  if(id>=4&&id<=7)targets.push([34,17,58,63,57]);
  if(steps[id]){
    const [prev,forward]=steps[id];
    targets.push(back(prev),next(forward),[59,988,23,102,56],[57,38,151,189,64],[id===21?28:24,38,229,189,64],[id===28?21:29,38,309,189,64]);
  }
  const x=Math.max(0,(1112-view.w)/2),y=Math.max(0,(845-view.h)/2);
  if(parent!==undefined){
    targets.push([parent,0,0,1112,845]);
    if(id===59)targets.push([57,x+163,y+132,150,70]);
    if(id>=37&&id<=40){
      [37,38,39,40].forEach((to,i)=>targets.push([to,x+14+i*126,y+51,125,47]));
      if(id===37)targets.push([0,x+20,y+286,797,162]);
    }
  }
  return <>
    {parent!==undefined&&<><LayerView node={views[parent]}/><div style={{inset:0,background:"#14234055"}}/></>}
    <LayerView node={{...view,x,y}}/>
    {targets.map(([to,left,top,width,height],i)=>
      <a key={i} aria-label={titles[to]} href={"#"+slug(to)} style={{left,top,width,height}}/>)}
  </>;
}
const screens=Object.entries(groups).flatMap(([group,ids])=>ids.map(id=>({
  id,group,title:titles[id],slug:slug(id),width:Math.max(1112,views[id].w),height:Math.max(845,views[id].h),
  View:()=> <Screen id={id}/>
})));
export default function QMS(){
  return <Showcase name="Synclo QMS" screens={screens} className={css.board} width={1112} height={845} fitWidth/>;
}
