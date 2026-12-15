"use client";

import {useState,type CSSProperties} from "react";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import data from "./layers.json";
import css from "./patient.module.css";

// Keep source frame indices stable across alternate hospital and account flows.
const groups:Record<string,Record<number,string>>={
  Account:{48:"Login",49:"Sign up",54:"Welcome",19:"Home",24:"Edit profile",20:"Medical records"},
  Hospital:{63:"Notification",73:"Waiting",74:"Waiting empty state",50:"First update",51:"Second update",53:"Third update",52:"Ward assigned"},
  Visit:{0:"Visit overview",2:"Examination profile",3:"Investigation profile",4:"Treatment profile",5:"Examination",6:"Examination during investigation",7:"Examination update",8:"Examination at discharge",9:"Investigation",10:"Completed tests",15:"Treatment",16:"Completed treatment",17:"Discharge",18:"Discharged profile"},
  Reports:{46:"Reports",47:"Report archive",11:"Scan report",12:"CT report",13:"Full report",14:"Enlarged scan"},
  "Symptom demo":{25:"Symptoms",26:"Cough selected",27:"Severity",28:"Episodes",29:"Triggers",30:"Runny nose",31:"Sample summary"},
  Consultation:{21:"Consult doctor",22:"New chat",23:"Doctor profile",32:"Consultation",33:"Messages"},
  Appointments:{34:"Appointments",35:"Upcoming visits",36:"Choose date",37:"Alternate date",38:"Date selected",39:"Alternate selection",40:"Confirm time",41:"Alternate time",42:"Appointment details",43:"Alternate details",44:"Scheduled",45:"Booking complete"},
  Learn:{66:"Learn",67:"Hospital library",68:"Article",69:"Videos",70:"Bloomi",71:"Hospital chat",72:"Bloomi reply"}
};
const order=[54,48,49,19,24,20,63,73,74,52,50,51,53,0,2,3,4,5,6,7,8,9,10,15,16,17,18,46,47,11,12,13,14];
const screens=Object.entries(groups).flatMap(([group,entries])=>Object.entries(entries).map(([id,title])=>({
  id:Number(id),title,group,slug:title.toLowerCase().replaceAll(" ","-")
}))).sort((a,b)=>(order.indexOf(a.id)+1||100)-(order.indexOf(b.id)+1||100));
const byId=new Map(screens.map(s=>[s.id,s]));
type Layer={x:number;y:number;w:number;h:number;s:number;icon?:string;text?:string;children?:Layer[]};
const views:Record<number,Layer>=data.views;
const styles=data.styles as CSSProperties[];

function LayerView({node}:{node:Layer}){
  const style:CSSProperties={left:node.x,top:node.y,width:node.w,height:node.h,...styles[node.s]};
  if(node.icon)style.backgroundImage="url(/synclo-patient/"+node.icon+")";
  return <div style={style}>{node.text}{node.children?.map((child,i)=><LayerView key={i} node={child}/>)}</div>;
}

type Area=[number,number,number,number,number];
const row=(to:number,y:number,h=72):Area=>[to,0,y,393,h];
const back=(to:number):Area=>[to,0,40,76,75];
const overview:Area[]=[back(19),row(5,263,47),row(9,310,47),row(15,357,49),row(17,406,50)];
const chat:Area[]=[back(22),[34,244,40,149,73],row(12,375,80)];
const library:Area[]=[back(19),row(68,165,250),row(69,429,210),[70,276,641,110,120]];
const appointments:Area[]=[back(32),row(36,650,99)];
const links:Record<number,Area[]>={
  54:[row(48,0,852)],48:[row(49,662,92)],49:[row(19,662,92)],
  19:[[24,281,42,111,96],row(20,148,156),row(25,321,156),row(21,495,156),row(66,663,105)],
  20:[back(19),row(46,131,147),row(12,343,150),row(47,500,159)],
  24:[back(19),row(19,665,90)],
  63:[row(73,580,153)],73:[row(52,129,600)],74:[row(52,47,706)],
  52:[row(50,618,87)],50:[row(51,620,78),row(0,698)],51:[row(53,620,78),row(2,698)],53:[row(4,620,78),row(3,698)],
  0:[...overview,row(2,470,275),row(5,854,95),row(9,1010,120),row(15,1135,117),row(17,1254,90)],2:[...overview,row(3,675,79),row(5,854,95),row(9,1010,120),row(15,1135,117),row(17,1254,90)],
  3:[...overview.slice(0,1),row(6,263,47),...overview.slice(2),row(4,675,79),row(9,859,110),row(15,980,120),row(17,1105,85),row(6,1210,180)],4:[...overview.slice(0,1),row(7,263,47),...overview.slice(2),row(24,675,79),row(17,941,83),row(9,1060,115),row(7,1193,182)],
  9:[back(3),row(10,290,56),row(14,380,170),row(11,573,150)],
  10:[back(18),row(9,290,56),row(14,380,170),row(12,573,150)],
  11:[back(9),[13,310,41,83,80],row(14,127,416)],12:[back(46),[13,310,41,83,80],row(14,127,416)],
  13:[back(12),row(14,127,416)],14:[row(12,0,852)],
  15:[back(4),row(16,279,86)],16:[back(18),row(15,279,86)],
  17:[back(4),row(8,225,160),row(10,398,108),row(16,520,108),row(46,637,88)],
  18:[row(24,45,80),row(8,225,160),row(10,398,108),row(16,520,108),row(46,637,88)],
  21:[back(19),row(23,123,620)],22:[back(19),row(32,129,617)],23:[back(21),row(36,765,82)],
  25:[back(19),[26,16,226,125,59]],26:[back(25),[25,16,226,125,59],row(27,682,76)],
  31:[back(25),row(32,678,82)],32:chat,33:chat,
  34:appointments,35:[back(33),row(37,650,99)],
  36:[back(34),row(38,247,257)],37:[back(35),row(39,247,257)],
  38:[back(36),row(40,603,122)],39:[back(37),row(41,603,122)],
  40:[back(38),row(42,602,73)],41:[back(39),row(43,602,73)],
  42:[back(40),row(44,663,85)],43:[back(41),row(45,663,85)],44:[row(34,628,91)],45:[row(35,628,91)],
  46:[back(19),row(14,304,136),row(12,476,124),row(47,643,109)],
  47:[back(19),row(14,229,123),row(12,400,130),row(17,566,117)],
  66:library,67:library,68:[back(67),[71,274,633,113,126]],69:[back(66),[70,274,633,113,126]],
  70:[back(66),row(72,675,82)],71:[back(67)],72:[back(66),row(70,675,82)]
};
for(let id=5;id<=8;id++)links[id]=[back([2,3,4,18][id-5])];
for(let id=27;id<=30;id++)links[id]=[back(id-1),[id+1,227,684,156,74]];

// The summary stays a fixed Figma sample regardless of the selected answers.
const questions:Record<number,number[][]>={
  27:[[232,277,322,367],[545,590,635,680]],28:[[265,310,355],[519,564,609,654]],
  29:[[265,310,355,400],[567,612,657]],30:[[235,280,325]]
};
function Screen({id}:{id:number}){
  const [selected,setSelected]=useState<Record<number,number>>({});
  const view=views[id],targets=[...links[id]];
  if([52,67,68,71,73,74].includes(id))targets.push([73,0,762,196,90],[67,196,762,197,90]);
  else if(id<=47||id===66||id===69||id===70||id===72){
    if(![13,14,23].includes(id))[id===19?0:19,46,22,66].forEach((to,i)=>targets.push([to,i*98,764,98,85]));
  }
  // Move the original selected and unselected symbols between answer rows.
  const content=questions[id]?{...view,children:view.children?.map(node=>{
    const group=questions[id].findIndex(rows=>rows.includes(node.y));
    if(group<0||!node.children)return node;
    const rows=questions[id][group];
    const source=rows[selected[group]??0]===node.y?rows[0]:rows[1];
    const symbol=view.children?.find(item=>item.y===source)?.children?.[0];
    return symbol?{...node,children:[symbol,...node.children.slice(1)]}:node;
  })}:view;
  return <div className={css.frame} style={{height:id===14?852:view.h}}>
    {id===14&&<><LayerView node={views[12]}/><div style={{inset:0,background:"#111b"}}/></>}
    <LayerView node={id===14?{...view,x:5,y:204}:content}/>
    {questions[id]?.map((rows,q)=>rows.map((y,i)=><button key={y}
      aria-label={view.children?.find(item=>item.y===y)?.children?.[1].text} aria-pressed={(selected[q]??0)===i}
      style={{left:18,top:y-8,width:y===680?197:350,height:38}} onClick={()=>setSelected({...selected,[q]:i})}/>))}
    {targets.map(([to,left,top,width,height],i)=><button key={"link"+i} aria-label={byId.get(to)!.title}
      style={{left,top,width,height}} onClick={()=>{location.hash=byId.get(to)!.slug}}/>)}
  </div>;
}
export default function Patient({localAddress}:{localAddress?:string}){
  return <MobileShowcase name="Synclo Patient" screens={screens} localAddress={localAddress}
    render={index=><Screen id={screens[index].id}/>}/>;
}
