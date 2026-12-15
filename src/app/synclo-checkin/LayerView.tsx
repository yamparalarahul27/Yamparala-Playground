"use client";

import {useEffect, useState, type CSSProperties} from "react";

export type Layer = {x:number;y:number;w:number;h:number;s:number;text?:string;icon?:string;children?:Layer[]};
function Countdown({code=false}:{code?:boolean}){
  const [remaining,setRemaining]=useState(code?56:5);
  useEffect(()=>{
    if(!remaining){
      location.hash=location.hash==="#confirmation"?"visits":code?"resend":location.hash==="#booked"?"hospital":"queue";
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

export function LayerView({node,reminder=false,palette}:{node:Layer;reminder?:boolean;palette:CSSProperties[]}) {
  const style:CSSProperties={left:node.x,top:node.y,width:node.w,height:node.h,...palette[node.s]};
  if(node.icon) style.backgroundImage="url(/synclo-checkin/"+node.icon+")";
  return <div style={style}>
    {copy(node.text,reminder)}
    {node.children?.map((child,i)=><LayerView key={i} node={child} palette={palette} reminder={reminder}/>)}
  </div>;
}
