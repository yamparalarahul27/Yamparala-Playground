"use client";

import { useEffect, useState, type CSSProperties } from "react";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import data from "./layers.json";
import css from "./fitness.module.css";

const groups = {
  Onboarding: ["Welcome", "Personalize", "Move goal", "Notifications"],
  Summary: ["Summary", "Daily activity", "Calendar", "Workout details", "Trends", "Awards"],
  "Fitness+": ["Welcome to Fitness+", "Browse", "Categories", "Kickboxing", "Filters", "Share workout", "Jamie-Ray", "Related"],
  Player: ["Preview", "Landscape", "Countdown", "Workout"],
  Sharing: ["Share activity", "Invitations", "Invite friend"],
  Account: ["Account", "Health details", "Units"],
};
const screens = Object.entries(groups).flatMap(([group,titles]) =>
  titles.map(title=>({group,title,slug:title.toLowerCase().replaceAll(" ","-").replace("+","-plus")}))
).map((s,i)=>({...s,id:i+1,landscape:i>=19 && i<=21}));

type Layer = {x:number;y:number;w:number;h:number;s:number;text?:string;icon?:string;children?:Layer[]};
const views:Layer[]=data.views;
const styles=data.styles as CSSProperties[];
function draw(n:Layer,key:number,goal:number,count:number) {
  const style:CSSProperties={left:n.x,top:n.y,width:n.w,height:n.h,...styles[n.s]};
  if(n.icon) style.backgroundImage="url(/apple-fitness/"+n.icon+")";
  return <div key={key} style={style}>{n.text==="150"?goal:n.text==="3"?count:n.text}
    {n.children?.map((c,i)=>draw(c,i,goal,count))}
  </div>;
}

// Touch regions in the original 390pt artboards or the rotated 858pt player.
type Region=[number,number,number,number,number];
const back=(id:number):Region=>[id,0,40,132,105];
const links:Record<number,Region[]>={
  1:[[2,20,692,350,85]],2:[[3,20,680,350,85]],3:[[4,20,720,350,80]],
  4:[[5,20,663,350,85]],
  5:[[26,307,65,83,90],[6,12,155,366,235],[8,12,399,366,222],[9,12,635,366,329],[10,12,978,366,195]],
  6:[back(5),[7,100,53,290,119]],7:[[6,0,50,390,740]],8:[back(5)],
  9:[[5,20,675,350,79]],10:[back(5)],11:[[12,15,622,360,83]],
  12:[[13,0,130,390,515],[14,0,645,130,54],[17,0,700,390,3460]],
  13:[back(12),[14,0,145,390,60],[11,0,210,390,125],[17,0,350,390,406]],
  14:[back(13),[16,296,50,94,76],[15,282,267,108,72],[17,0,462,390,293]],
  15:[back(14),[14,295,56,95,77]],
  16:[[14,0,0,390,365],[14,310,365,80,73],[20,220,438,170,61]],
  17:[back(14),[20,12,437,366,63],[19,12,500,366,65],[18,0,620,390,240]],
  18:[back(17),[17,0,150,390,608]],
  19:[[17,0,0,115,150],[20,0,150,390,700]],
  20:[[21,327,100,200,190],[17,0,0,122,100]],
  21:[[22,300,68,260,260]],22:[[17,0,0,185,106],[20,200,70,470,290]],
  23:[[24,20,665,350,74]],24:[[25,285,43,105,111]],25:[back(24),[24,298,36,92,69]],
  26:[[5,293,49,97,78],[27,15,239,360,53],[3,15,292,360,44],[28,15,336,360,52],[4,15,410,360,68]],
  27:[back(26),[26,14,553,362,78]],28:[back(26)]
};
function go(id:number){location.hash=screens[id-1].slug}

function Frame({index}:{index:number}) {
  const {id,landscape}=screens[index];
  const view=views[index];
  const [goal,setGoal]=useState(150);
  const [count,setCount]=useState(3);
  useEffect(()=>{
    if(id!==21)return;
    const timer=setTimeout(()=>count===1?go(22):setCount(count-1),1000);
    return ()=>clearTimeout(timer);
  },[id,count]);
  const regions=[...links[id]];
  if([5,6,8,10,11,12,13,14,17,18,23,24].includes(id)){
    [5,id>=11&&id<=18?13:11,23].forEach((target,i)=>regions.push([target,i*130,view.h-85,130,85]));
  }
  return <div className={css.frame+(landscape?" "+css.wide:"")} style={{height:landscape?390:view.h}}>
    <div className={landscape?css.rotate:undefined}>{draw(view,0,goal,count)}</div>
    {regions.map(([to,left,top,width,height],i)=>
      <button key={i} aria-label={screens[to-1].title} style={{left,top,width,height}} onClick={()=>go(to)}/>)}
    {id===3 && [-1,1].map(direction=><button key={direction} aria-label={direction<0?"Decrease goal":"Increase goal"}
      style={{left:direction<0?25:275,top:365,width:90,height:110}}
      onClick={()=>setGoal(Math.min(990,Math.max(10,goal+direction*10)))}/>)}
  </div>;
}
export default function FitnessStudy({localAddress}:{localAddress?:string}){
  return <MobileShowcase name="Apple Fitness · UI study" backHref="/design-studies" screens={screens}
    localAddress={localAddress} render={i=><Frame index={i}/>}/>;
}
