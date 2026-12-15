"use client";

import { useRef, type CSSProperties } from "react";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import data from "./layers.json";
import css from "./doctor.module.css";

// Artboard numbers follow the source file. The picker follows the visit flow.
const names = [
  "Home","Patients","Work scope","Stage filter","Filtered patients","Examination profile",
  "Investigation profile","Treatment profile","Examination","Investigation","Treatment","Discharge","Added medication",
  "Doctors","Patient chats","Patient message","Appointments","Availability","Appointment details","New chat",
  "Patient search","Global search","Doctor search","Incoming","Outgoing","New referral","Selected patient",
  "Selected doctor","Recorded note","Attachment","Referral sent","Groups","Doctor message","Group message",
  "Scan","Upload","Profile","Login","Hospital","Specialty","Welcome","Splash","Collaboration","Access",
  "Share","Swipe","Calendar"
];
const groups = {
  "Getting started":[42,41,43,44,38,39,40],
  "Rounds":[1,2,3,4,5,6,7,8,9,10,35,36,11,13,12],
  "Schedule":[17,47,18,19,37],
  "Search":[21,22,23],
  "Referrals":[24,25,26,27,28,29,30,46,31],
  "Chat":[14,15,32,20,33,16,34,45]
};
const slug=(id:number)=>names[id-1].toLowerCase().replaceAll(" ","-");
const screens=Object.entries(groups).flatMap(([group,ids])=>ids.map(id=>({id,group,title:names[id-1],slug:slug(id)})));

type Layer = {x:number;y:number;w:number;h:number;s:number;text?:string;icon?:string;children?:Layer[]};
const views:Layer[]=data.views;
const styles=data.styles as CSSProperties[];
function LayerView({node}:{node:Layer}){
  const style:CSSProperties={left:node.x,top:node.y,width:node.w,height:node.h,...styles[node.s]};
  if(node.icon) style.backgroundImage="url(/synclo-doctor/"+node.icon+")";
  return <div style={style}>{node.text}{node.children?.map((child,i)=><LayerView key={i} node={child}/>)}</div>;
}

type Area=[number,number,number,number,number];
const row=(to:number,y:number,h=68):Area=>[to,0,y,393,h];
const back=(to:number):Area=>[to,0,40,65,64];
const chats:Area[]=[[14,0,98,131,59],[15,131,98,131,59],[32,262,98,131,59],[23,301,44,92,54],[20,304,650,89,100]];
const referrals:Area[]=[[24,0,96,197,60],[25,197,96,196,60],row(26,661,85)];
const profile:Area[]=[back(2),row(9,510,174),row(10,780,107),row(11,900,110),row(12,1020,85)];
const areas:Record<number,Area[]>={
  42:[row(41,0,852)],41:[[38,32,620,153,94],[43,192,620,175,94]],
  43:[[38,32,620,153,94],[44,192,620,175,94]],44:[row(38,631,92)],
  38:[row(39,620,92)],39:[row(40,597,72)],40:[row(1,738,73)],
  1:[[37,0,45,393,76],[24,248,125,145,190],row(2,325,137),row(2,477,276)],
  2:[back(1),[3,74,50,319,69],row(5,121),row(4,190,55),row(7,245,112),row(8,357,116),row(6,473,115),row(8,588,111),row(12,699,58)],
  3:[row(2,0,500),row(5,541,196)],4:[row(2,0,451),row(5,488,194),row(2,682)],
  5:[back(2),row(3,106),row(4,177),row(6,245,110),row(7,355,118),row(8,473,116)],
  6:profile,7:[back(2),row(10,503,242),row(9,806,105),row(11,932,141),row(12,1073)],
  8:[back(2),row(11,501,236),row(9,780,103),row(10,886,113),row(12,1130,114)],
  9:[back(6),row(6,627,84)],10:[back(7),row(35,348,66),row(36,542,67),row(45,610,108)],
  11:[back(8),[13,306,385,86,212]],13:[back(8),[11,305,374,88,270]],
  12:[back(2),row(9,225,155),row(10,390,120),row(11,530,98),row(2,642,79)],
  14:[back(1),...chats,row(33,164,478)],15:[back(14),...chats,row(16,161,130)],
  16:[back(15),[17,239,44,153,62],row(45,368,106)],17:[back(1),row(47,141,310),row(18,454,64),row(19,556,155)],
  18:[back(17),row(47,137,155),row(17,642,103)],19:[back(17),row(17,530,218)],
  20:[back(14),row(23,100,60),row(32,225),row(33,305,421)],
  21:[back(1),row(22,97),row(6,170,258)],22:[back(21),row(23,97),row(6,191,252),row(33,449,283)],
  23:[back(22),row(33,168,559)],24:[back(1),...referrals,row(7,174,214),row(6,389,234)],
  25:[back(1),...referrals],26:[back(25),row(27,126,181)],27:[back(26),row(28,327,99)],
  28:[back(27),row(29,453,131),row(30,596,76)],29:[back(28),row(30,561,98)],
  30:[back(29),row(46,566,87),row(31,663,75)],31:[row(25,621,103)],
  32:[back(14),...chats,row(34,165,240)],33:[back(14),[45,247,49,146,58],row(45,311,347)],34:[back(32),[45,247,49,146,58],row(45,345,319)],
  35:[back(10),row(36,642,87)],36:[back(35),row(10,643,86)],37:[back(1),row(17,290,154)],
  45:[row(10,0,562),row(14,572,80),row(32,652,77),row(26,729,87)],
  46:[row(30,0,617),row(31,656,145)],47:[row(17,0,302),row(18,311,480)]
};
const overlays:Record<number,[number,number,number]>={45:[33,25,572],46:[30,5,649],47:[18,0,308]};
function Screen({id}:{id:number}){
  const start=useRef(0);
  const view=views[id-1],overlay=overlays[id];
  const targets=[...areas[id]];
  if(id<38 && ![3,4,6].includes(id)){
    [1,21,24,14].forEach((to,i)=>targets.push([to,i*98,758,98,90]));
  }
  return <div className={css.frame} style={{height:overlay?852:view.h}}>
    {overlay && <><LayerView node={views[overlay[0]-1]}/><div style={{inset:0,background:"#10182855"}}/></>}
    <LayerView node={overlay?{...view,x:overlay[1],y:overlay[2]}:view}/>
    {targets.map(([to,left,top,width,height],i)=>
      <button key={i} style={{left,top,width,height}} aria-label={names[to-1]}
        data-carousel={to===31?true:undefined}
        onPointerDown={e=>{if(to===31){start.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}}
        onPointerUp={e=>{if(to===31&&e.clientX-start.current>70)location.hash=slug(to)}}
        onClick={()=>{location.hash=slug(to)}}/>)}
  </div>;
}
export default function Doctor({localAddress}:{localAddress?:string}){
  return <MobileShowcase name="Synclo Doctor" screens={screens} localAddress={localAddress}
    render={index=><Screen id={screens[index].id}/>}/>;
}
