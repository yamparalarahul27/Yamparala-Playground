"use client";

import { useState, type CSSProperties } from "react";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import data from "./layers.json";
import css from "./checkin.module.css";

const screens = [
  ["waiting","Waiting"], ["care","Today’s Care"], ["reports","Reports"],
  ["information","Report information"], ["results","Results"], ["compact","Reports · compact"],
].map(([slug,title],index)=>({slug,title,id:index+1,group:index<2?"Visit":"Lab reports"}));

type Layer = {x:number;y:number;w:number;h:number;s:number;text?:string;icon?:string;children?:Layer[]};
const views:Layer[]=data.views;
const styles=data.styles as CSSProperties[];

function LayerView({node,reminder}:{node:Layer;reminder:boolean}) {
  const style:CSSProperties={left:node.x,top:node.y,width:node.w,height:node.h,...styles[node.s]};
  if(node.icon) style.backgroundImage="url(/synclo-checkin/"+node.icon+")";
  return <div style={style}>
    {reminder && node.text==="Set a Remainder"?"Reminder set":node.text}
    {node.children?.map((child,i)=><LayerView key={i} node={child} reminder={reminder}/>)}
  </div>;
}

type LinkArea=[string,number,number,number,number,string?];
const tabs=(y:number):LinkArea[]=>[["care",0,y,131,76],["reports",131,y,131,76]];
const areas:Record<string,LinkArea[]>={
  waiting:[["care",16,394,361,292,"Open today’s care"]],
  care:[["waiting",16,119,361,166],["results",24,409,345,53],["reports",24,467,345,53],...tabs(1227)],
  reports:[["results",30,400,333,172],["results",16,674,361,124,"Show lipid profile"],...tabs(1022)],
  compact:[["results",30,382,333,168],["results",16,646,361,114,"Show lipid profile"],...tabs(758)],
  results:[["reports",294,226,83,64,"Hide lipid profile"],["information",24,298,350,106],...tabs(750)],
  information:[["results",0,47,393,287,"Dismiss information"],["results",318,336,75,40,"Close"],["results",16,742,361,64,"Return to results"]],
};

function Screen({index}:{index:number}){
  const {slug}=screens[index];
  const view=views[index];
  const [reminder,setReminder]=useState(false);
  return <div className={css.frame} style={{height:view.h}}>
    <LayerView node={view} reminder={reminder}/>
    {areas[slug].map(([to,left,top,width,height,label],i)=>
      <button key={i} style={{left,top,width,height}} aria-label={label??screens.find(s=>s.slug===to)?.title}
        onClick={()=>{location.hash=to}}/>)}
    {(slug==="reports"||slug==="compact") &&
      <button aria-label="Set reminder" aria-pressed={reminder} onClick={()=>setReminder(!reminder)}
        style={{left:34,top:slug==="reports"?260:240,width:325,height:46}}/>}
  </div>;
}

export default function CheckIn({localAddress}:{localAddress?:string}){
  return <MobileShowcase name="Synclo CheckIn" screens={screens} localAddress={localAddress}
    render={index=><Screen index={index}/>}/>;
}
