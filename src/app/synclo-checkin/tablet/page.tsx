"use client";

import type {CSSProperties} from "react";
import Showcase from "@/components/showcase/Showcase";
import {LayerView} from "../LayerView";
import data from "../tablet.json";
import css from "../checkin.module.css";

const screens=([115,116] as const).map(id=>({
  id,group:"Clinic",title:id===115?"Patient profile":"Meds 360",
  slug:id===115?"profile":"meds",height:data.views[id].h,
  View:()=> <>
    <LayerView node={data.views[id]} palette={data.styles as CSSProperties[]}/>
    <a href="/synclo-checkin#visits" aria-label="Return to hospital" style={{left:30,top:30,width:110,height:50}}/>
    <a href="#profile" aria-label="Patient profile" style={{left:55,top:208,width:145,height:60}}/>
    <a href="#meds" aria-label="Meds 360" style={{left:200,top:208,width:117,height:60}}/>
  </>
}));
export default function Tablet(){
  return <Showcase name="Synclo CheckIn" screens={screens} width={1112} height={942}
    className={css.tablet} mobileHref="/synclo-checkin#visits" fitWidth/>;
}
