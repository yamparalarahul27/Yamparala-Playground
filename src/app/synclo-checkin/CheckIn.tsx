"use client";

import { useRef, useState, type CSSProperties } from "react";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import data from "./layers.json";
import css from "./checkin.module.css";
import {LayerView, type Layer} from "./LayerView";
import visit from "./visit.json";
import {wellness,wellnessAreas} from "./wellness";
import updates from "./updates.json";
import { additions, updatedAreas, type LinkArea } from "./flow";

const original = [
  ["waiting","Waiting"], ["care","Today’s Care"], ["reports","Reports"],
  ["information","Report information"], ["results","Results"], ["compact","Reports · compact"],
].map(([slug,title],index)=>({slug,title,id:index+1,group:index<2?"Visit":"Lab reports"}));

const screens = [
  ...additions.map(([id,slug,title],i)=>({id:id+1,slug,title,group:i<6?"Check in":i<16?"Medical history":i<20?"Payment and queue":"Patient app"})),
  ...wellness.map(([id,slug,title],i)=>({
    id:id+101,slug,title,
    group:i<4?"App introduction":i<18?"Health tracking":i<27?"Hospital services":"Explore"
  })),
  ...original
];

const views:Record<number,Layer>={...data.views,...updates.views};
const visitViews:Record<number,Layer>=visit.views;
const updatedStyles=updates.styles as CSSProperties[];
const styles=data.styles as CSSProperties[];

const tabs=(y:number):LinkArea[]=>[["care",0,y,131,76],["reports",131,y,131,76]];
const areas:Record<string,LinkArea[]>={
  ...updatedAreas,
  ...wellnessAreas,
  waiting:[["care",16,394,361,292,"Open today’s care"]],
  care:[["waiting",16,119,361,166],["results",24,409,345,53],["reports",24,467,345,53],...tabs(1227)],
  reports:[["results",30,400,333,172],["results",16,674,361,124,"Show lipid profile"],...tabs(1022)],
  compact:[["results",30,382,333,168],["results",16,646,361,114,"Show lipid profile"],...tabs(758)],
  results:[["reports",294,226,83,64,"Hide lipid profile"],["information",24,298,350,106],...tabs(750)],
  information:[["results",0,47,393,287,"Dismiss information"],["results",318,336,75,40,"Close"],["results",16,742,361,64,"Return to results"]],
};

// These pills only change the sample form. No medication or reminder is stored.
function MedicineChoices(){
  const [choices,setChoices]=useState<Record<string,string>>({});
  const rows:[string,number,number[],string[]][]=[
    ["Interval",301,[20,82,145,209,280],["4h","6h","8h","12h","48h"]],
    ["Frequency",373,[20,88,160,238],["Once","Twice","Thrice","Custom"]],
    ["Timing",445,[20,135,236],["Before food","After food","With food"]],
    ["Timing",487,[20,152],["Empty stomach","Bedtime"]],
    ["Duration",559,[20,65,112,160,207,255,303],["1d","2d","3d","4d","5d","1w","10d"]],
    ["Duration",601,[20,73,124,180,245,297],["10d","2w","15d","1 year","4w","Custom"]]
  ];
  return rows.map(([group,y,xs,labels])=>xs.map((left,i)=>{
    const key=y+"-"+i;
    return <button key={key} aria-label={group+" "+labels[i]} aria-pressed={choices[group]===key}
      style={{left,top:y-8,height:36,width:(xs[i+1]??Math.min(371,left+85))-left-5}}
      onClick={()=>setChoices({...choices,[group]:key})}/>;
  }));
}

function Screen({index}:{index:number}){
  const {slug,id}=screens[index];
  const view=id>100?visitViews[id-101]:views[id-1];
  const swipe=useRef(0);
  const payment=slug==="checkout"||slug==="payment";
  const [option,setOption]=useState(-1);
  const options=payment?[397,457,517,948,1016,1089].map(y=>y-(slug==="checkout"?55:0)):
    slug==="duration"?[329,391,453,515]:[];
  const labels=payment?["PhonePe","Paytm","Google Pay","Wallet","Net banking","Pay at hospital"]:
    ["Less than one day","One to four days","More than four days","Unsure"];
  const [reminder,setReminder]=useState(false);
  return <div className={css.frame} style={{height:view.h}}>
    <LayerView node={view} palette={id>100?visit.styles as CSSProperties[]:id<=6?styles:updatedStyles} reminder={reminder}/>
    {slug==="add-medicine"&&<MedicineChoices/>}
    {options.map((y,i)=><button key={labels[i]} aria-label={labels[i]} aria-pressed={option===i}
      style={{left:36,top:y-16,width:321,height:50}} onClick={()=>setOption(i)}/>)}
    {areas[slug].map(([to,left,top,width,height,label],i)=>
      <button key={i} style={{left,top,width,height}} aria-label={label??screens.find(s=>s.slug===to)?.title}
        data-carousel={payment&&i===0?true:undefined}
        onPointerDown={e=>{if(payment&&i===0){swipe.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}}
        onPointerUp={e=>{if(payment&&i===0&&e.clientX-swipe.current>75)location.hash=to}}
        onClick={()=>{location.hash=to}}/>)}
    {(slug==="reports"||slug==="compact"||slug==="labs"||slug==="tests") &&
      <button aria-label="Set reminder" aria-pressed={reminder} onClick={()=>setReminder(!reminder)}
        style={{left:34,top:slug==="reports"?260:(slug==="labs"||slug==="tests")?352:240,width:325,height:46}}/>}
  </div>;
}

export default function CheckIn({localAddress}:{localAddress?:string}){
  return <MobileShowcase desktopHref="/synclo-checkin/tablet" name="Synclo CheckIn" screens={screens} localAddress={localAddress}
    render={index=><Screen index={index}/>}/>;
}
