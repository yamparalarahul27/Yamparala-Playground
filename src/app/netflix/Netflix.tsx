"use client";

import type { CSSProperties } from "react";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import { screens } from "./screens";
import data from "./layers.json";
import { links } from "./navigation";

type Layer = {
  x: number; y: number; w: number; h: number; s: number;
  icon?: string; text?: string; children?: Layer[];
};
const views: Record<number, Layer> = data.views;
const styles = data.styles as CSSProperties[];

function Artwork({ layer }: { layer: Layer }) {
  const {x,y,w,h,s,text,icon,children} = layer;
  return <div style={{
    position: "absolute", left: x, top: y, width: w, height: h,
    transformOrigin: "top left", whiteSpace: "pre", ...styles[s],
    ...(icon && {background: `url(/netflix/${icon}) center/100% 100% no-repeat`}),
  }}>
    {text}
    {children?.map((child, i) => <Artwork layer={child} key={i} />)}
  </div>;
}

function Screen({ index }: { index: number }) {
  const {id, landscape} = screens[index];
  const view = views[id];
  return <div style={{
    position: "relative", background: "black", color: "white", fontFamily: "Arial, sans-serif",
    width: landscape ? 858 : 390, height: landscape ? 390 : view.h,
    minHeight: landscape ? 390 : "calc(var(--phone-height,812px) * 1.04)",
    zoom: landscape ? 1 : 375 / 390, overflow: "hidden",
  }}>
    <div style={landscape ? {position:"absolute", top:390, left:3, transformOrigin:"top left", transform:"rotate(-90deg)"} : undefined}>
      <Artwork layer={view} />
    </div>
    {links(id).map(([next,left,top,width,height,label],i) => {
      const target = screens.find(item => item.id === next)!;
      return <a key={i} href={"#" + target.slug} aria-label={label ?? target.title}
        style={{position:"absolute",left,top,width,height}} />;
    })}
  </div>;
}

export default function Netflix({localAddress}: {localAddress?: string}) {
  return <MobileShowcase name="Netflix · UI study" backHref="/design-studies"
    localAddress={localAddress} screens={screens} render={index => <Screen index={index} />} />;
}
