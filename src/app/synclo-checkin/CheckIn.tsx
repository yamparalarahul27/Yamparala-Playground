"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import data from "./layers.json";
import css from "./checkin.module.css";
import updates from "./updates.json";
import { additions, updatedAreas, type LinkArea } from "./flow";

const original = [
  ["waiting","Waiting"], ["care","Today’s Care"], ["reports","Reports"],
  ["information","Report information"], ["results","Results"], ["compact","Reports · compact"],
].map(([slug,title],index)=>({slug,title,id:index+1,group:index<2?"Visit":"Lab reports"}));

const screens = [
  ...additions.map(([id,slug,title],i)=>({id:id+1,slug,title,group:i<6?"Check in":i<16?"Medical history":i<20?"Payment and queue":"Patient app"})),
  ...original
];

type Layer = {x:number;y:number;w:number;h:number;s:number;text?:string;icon?:string;children?:Layer[]};
const views:Record<number,Layer>={...data.views,...updates.views};
const updatedStyles=updates.styles as CSSProperties[];
const styles=data.styles as CSSProperties[];

function Countdown({code=false}:{code?:boolean}){
  const [remaining,setRemaining]=useState(code?56:5);
  useEffect(()=>{
    if(!remaining){
      location.hash=code?"resend":location.hash==="#booked"?"hospital":"queue";
      return;
    }
    const timer=setTimeout(()=>setRemaining(remaining-1),1000);
    return ()=>clearTimeout(timer);
  },[remaining,code]);
  return code?"00:"+String(remaining).padStart(2,"0"):remaining;
}

function copy(text:string|undefined,reminder:boolean){
  if(text==="00:56")return <Countdown code/>;
  if(text?.endsWith("Wait screen in 5"))return <>{text.slice(0,-1)}<Countdown/></>;
  if(text==="Set a Remainder"&&reminder)return "Reminder set";
  return text;
}

function LayerView({node,reminder,palette}:{node:Layer;reminder:boolean;palette:CSSProperties[]}) {
  const style:CSSProperties={left:node.x,top:node.y,width:node.w,height:node.h,...palette[node.s]};
  if(node.icon) style.backgroundImage="url(/synclo-checkin/"+node.icon+")";
  return <div style={style}>
    {copy(node.text,reminder)}
    {node.children?.map((child,i)=><LayerView key={i} node={child} palette={palette} reminder={reminder}/>)}
  </div>;
}


const tabs=(y:number):LinkArea[]=>[["care",0,y,131,76],["reports",131,y,131,76]];
const areas:Record<string,LinkArea[]>={
  ...updatedAreas,
  waiting:[["care",16,394,361,292,"Open today’s care"]],
  care:[["waiting",16,119,361,166],["results",24,409,345,53],["reports",24,467,345,53],...tabs(1227)],
  reports:[["results",30,400,333,172],["results",16,674,361,124,"Show lipid profile"],...tabs(1022)],
  compact:[["results",30,382,333,168],["results",16,646,361,114,"Show lipid profile"],...tabs(758)],
  results:[["reports",294,226,83,64,"Hide lipid profile"],["information",24,298,350,106],...tabs(750)],
  information:[["results",0,47,393,287,"Dismiss information"],["results",318,336,75,40,"Close"],["results",16,742,361,64,"Return to results"]],
};

function Screen({index}:{index:number}){
  const {slug,id}=screens[index];
  const view=views[id-1];
  const swipe=useRef(0);
  const payment=slug==="checkout"||slug==="payment";
  const [option,setOption]=useState(-1);
  const options=payment?[397,457,517,948,1016,1089].map(y=>y-(slug==="checkout"?55:0)):
    slug==="duration"?[329,391,453,515]:[];
  const labels=payment?["PhonePe","Paytm","Google Pay","Wallet","Net banking","Pay at hospital"]:
    ["Less than one day","One to four days","More than four days","Unsure"];
  const [reminder,setReminder]=useState(false);
  return <div className={css.frame} style={{height:view.h}}>
    <LayerView node={view} palette={id<=6?styles:updatedStyles} reminder={reminder}/>
    {options.map((y,i)=><button key={labels[i]} aria-label={labels[i]} aria-pressed={option===i}
      style={{left:36,top:y-16,width:321,height:50}} onClick={()=>setOption(i)}/>)}
    {areas[slug].map(([to,left,top,width,height,label],i)=>
      <button key={i} style={{left,top,width,height}} aria-label={label??screens.find(s=>s.slug===to)?.title}
        data-carousel={payment&&i===0?true:undefined}
        onPointerDown={e=>{if(payment&&i===0){swipe.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}}
        onPointerUp={e=>{if(payment&&i===0&&e.clientX-swipe.current>75)location.hash=to}}
        onClick={()=>{location.hash=to}}/>)}
    {(slug==="reports"||slug==="compact"||slug==="labs") &&
      <button aria-label="Set reminder" aria-pressed={reminder} onClick={()=>setReminder(!reminder)}
        style={{left:34,top:slug==="reports"?260:slug==="labs"?352:240,width:325,height:46}}/>}
  </div>;
}

export default function CheckIn({localAddress}:{localAddress?:string}){
  return <MobileShowcase name="Synclo CheckIn" screens={screens} localAddress={localAddress}
    render={index=><Screen index={index}/>}/>;
}
