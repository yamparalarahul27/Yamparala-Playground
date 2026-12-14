"use client";

import { type CSSProperties, useEffect } from "react";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import screens from "./screens.json";
import data from "./layers.json";
import styles from "./dax.module.css";

type Layer = {
  x:number; y:number; w:number; h:number;
  s:number; // Shared style index
  to?:number; // Figma destination frame
  text?:string; icon?:string; indicator?:boolean; alert?:string; bar?:string;
  children?:Layer[];
};
const views = data.views as unknown as Layer[];
const palette = data.styles as CSSProperties[];
const routes = new Map(screens.map(s=>[s.id,s]));

function LayerView({node,root=false}:{node:Layer;root?:boolean}) {
  const destination=node.to && routes.get(node.to);
  const style:CSSProperties={
    left:node.x,top:node.y,width:node.w,height:node.h,
    ...palette[node.s],
    ...(node.icon?{backgroundImage:'url(/daxp/'+node.icon+')',backgroundSize:'100% 100%'}:{}),
  };
  const content = node.alert ? <span className={styles.alert}><span>{node.alert}<b>OK</b></span></span>
    :node.indicator?<span className={styles.indicator}/>
    :node.text??node.children?.map((child,index)=><LayerView key={index} node={child}/>);
  const className = node.text ? styles.text : styles.layer;
  if(destination)return <a className={className} style={style} href={"#"+destination.slug} aria-label={destination.title}>{content}</a>;
  return <div className={className} style={style} data-frame={root||undefined}>{content}</div>;
}

function Screen({index}:{index:number}) {
  const screen=screens[index];
  const view=views[index];
  useEffect(()=>{
    if(screen.id!==23505||location.hash)return;
    const timer=setTimeout(()=>location.replace("#welcome"),1800);
    return ()=>clearTimeout(timer);
  },[screen.id]);
  const menu=screen.id===23523;
  const partial=menu||screen.id===21196||screen.id===18076;
  const behind=menu?15080:screen.id===21196?21059:18121;
  const base=partial?views[screens.findIndex(s=>s.id===behind)]:view;
  return <div className={styles.screen} style={{height:partial?812:screen.height,background:palette[base.s].backgroundColor}}>
    <LayerView root node={base}/>
    {partial&&<>
      <a href={"#"+routes.get(behind)?.slug} aria-label="Close panel" className={styles.backdrop}/>
      <LayerView node={{...view,x:menu?0:(375-view.w)/2,y:menu?48:812-view.h}}/>
    </>}
  </div>;
}

export default function DaxP({localAddress}:{localAddress?:string}) {
  return <MobileShowcase name="DaxP" screens={screens} localAddress={localAddress} render={index=><Screen index={index}/>}/>;
}
