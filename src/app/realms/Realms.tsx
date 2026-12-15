"use client";

import { useState, type CSSProperties } from "react";
import Showcase from "@/components/showcase/Showcase";
import data from "./layers.json";

type Layer = {
  x: number; y: number; w: number; h: number; s: number;
  icon?: string; text?: string; children?: Layer[];
};
const views: Record<number, Layer> = data.views;
const styles = data.styles as CSSProperties[];

function Artwork({ layer }: { layer: Layer }) {
  const {x, y, w, h, s, text, icon, children} = layer;
  return <div style={{
    position: "absolute", left: x, top: y, width: w, height: h,
    transformOrigin: "top left", whiteSpace: "pre", ...styles[s],
    ...(icon && {background: `url(/realms/${icon}) center/100% 100% no-repeat`}),
  }}>
    {text}
    {children?.map((child, i) => <Artwork layer={child} key={i} />)}
  </div>;
}

const screens = [
  [0, "dashboard", "Dashboard", "Map"],
  [3, "locations", "Dashboard", "Member locations"],
  [4, "nigeria", "Dashboard", "Nigeria"],
  [5, "members", "Dashboard", "Members"],
  [6, "proposals", "Governance", "Proposals"],
  [7, "tokens", "Governance", "Tokens"],
  [1, "calendar", "Events", "Calendar"],
  [2, "new-event", "Events", "Create event"],
  [8, "org-chart", "Community", "Org chart"],
].map(([id, slug, group, title]) => ({
  id: Number(id), slug: String(slug), group: String(group), title: String(title),
  View: () => <Board id={Number(id)} />,
}));

function EventFields() {
  const [description, setDescription] = useState("Are you attending? (Yes/No)");
  const field: CSSProperties = {
    position: "absolute", left: 815, width: 284, background: "#201f27",
    color: "#f4f4f5", font: "14px var(--realms-inter), sans-serif",
    borderRadius: 4, padding: "10px", resize: "none",
  };
  return <>
    <input aria-label="Title" defaultValue="Event: Thailand DAO 25 Sep - 25 Oct"
      style={{...field, top: 526, height: 36}} />
    <textarea aria-label="Description" maxLength={150} value={description}
      onChange={event => setDescription(event.target.value)}
      style={{...field, top: 607, height: 132}} />
    <span style={{...field, top: 575, left: 1040, width: 62, padding: 0,
      textAlign: "right", background: "#17161d", color: "#788092", fontSize: 12}}>
      {description.length}/150
    </span>
  </>;
}

function Board({ id }: { id: number }) {
  function link(slug: string, left: number, top: number, width: number, height: number, label?: string) {
    const target = screens.find(screen => screen.slug === slug)!;
    return <a href={"#" + slug} aria-label={label ?? target.title}
      style={{position: "absolute", left, top, width, height}} />;
  }
  return <div style={{position: "relative", height: "100%"}}>
    <Artwork layer={views[id]} />
    {id === 2 ? <>
      <EventFields />
      {link("calendar", 0, 0, 780, 946, "Dismiss event")}
      {link("calendar", 1070, 440, 45, 48, "Close event")}
      {link("calendar", 810, 748, 290, 55, "Create")}
    </> : <>
      {link("dashboard", 210, 178, 150, 54, "Dashboard")}
      {link("proposals", 360, 178, 144, 54)}
      {link("tokens", 504, 178, 126, 54)}
      {link("calendar", 630, 178, 140, 54)}
      {link("org-chart", 770, 178, 140, 54)}
      {[0,3,4,5].includes(id) && <>
        {link("dashboard", 1215, 255, 80, 44)}
        {link("members", 1295, 255, 116, 44)}
      </>}
      {[0,3,4].includes(id) && <>
        {link(id === 0 ? "locations" : id === 3 ? "nigeria" : "locations", 222, 319, 619, 361)}
        {link("calendar", 790, 705, 620, 210, "Open calendar")}
        {id !== 4 && link("members", 1260, 465, 140, 60, "See members")}
      </>}
      {id === 1 && link("new-event", 500, 382, 910, 552)}
    </>}
  </div>;
}

export default function Realms() {
  return <Showcase screens={screens} name="Realms UI" height={946} />;
}
