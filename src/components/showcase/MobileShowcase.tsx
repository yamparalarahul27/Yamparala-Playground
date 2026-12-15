"use client";

import { Swap, Desktop, ArrowLeft, ArrowRight, ArrowUpLeft, CornersOut, QrCode, X, DeviceMobile, Square } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import styles from "./mobile.module.css";

type Screen = {slug:string;title:string;group:string;id:number;landscape?:boolean};
type Props = {
  name:string;
  screens:Screen[];
  render:(index:number)=>ReactNode;
  localAddress?:string;
  desktopHref?:string;
  backHref?:string;
  switchFlow?:(screen:Screen)=>{slug:string;label:string};
};
function subscribe(onChange:()=>void) {
  window.addEventListener("hashchange",onChange);
  return ()=>window.removeEventListener("hashchange",onChange);
}
const currentURL=()=>window.location.href;

export default function MobileShowcase({name,screens,render,localAddress,desktopHref,switchFlow,backHref="/"}:Props) {
  const url=useSyncExternalStore(subscribe,currentURL,()=>"");
  const index=Math.max(0,screens.findIndex(s=>s.slug===url.split("#")[1]));
  const screen=screens[index];
  const alternate=switchFlow?.(screen);
  const stage=useRef<HTMLDivElement>(null);
  const viewport=useRef<HTMLDivElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const root=useRef<HTMLElement>(null);
  const [device,setDevice]=useState(false);
  const [controls,setControls]=useState(false);
  const drag=useRef<{x:number;y:number;scroll:number;mouse:boolean}|null>(null);
  const suppress=useRef(false);
  const qr=localAddress?url.replace(/\/\/(localhost|127\.0\.0\.1)(?=[:/])/,"//"+localAddress):url;

  useEffect(()=>{
    const el=stage.current!;
    const observer=new ResizeObserver(([{contentRect:{width,height}}])=>{
      const mobile=matchMedia("(max-width: 600px)").matches;
      const inset=device?26:0;
      const scale=screen.landscape
        ? Math.min(1,width/(858+inset),(height-12)/(390+inset))
        : mobile?width/375:Math.min(1,(width-32)/(375+inset),(height-24)/(812+inset));
      el.style.setProperty("--scale",String(scale));
      el.style.setProperty("--phone-height",screen.landscape?"390px":mobile?height/scale+"px":"812px");
    });
    observer.observe(el);
    return ()=>observer.disconnect();
  },[device,screen.landscape]);

  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{
      if(dialog.current?.open||e.altKey||e.ctrlKey||e.metaKey||e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement)return;
      const next=e.key==="ArrowLeft"?screens[index-1]:e.key==="ArrowRight"?screens[index+1]:undefined;
      if(next){e.preventDefault();location.hash=next.slug;}
    };
    window.addEventListener("keydown",key);
    return ()=>window.removeEventListener("keydown",key);
  },[screens,index]);

  return <main ref={root} className={styles.viewer}>
    <header className={styles.header}>
      <div><Link href={backHref} aria-label="Back to Playground"><ArrowLeft size={18} aria-hidden /> Playground</Link><strong>{name}</strong></div>
      <div className={styles.modes}>{["Canvas","Device"].map((label,i)=>
        <button key={label} aria-pressed={device===!!i} onClick={()=>setDevice(!!i)}>{i ? <DeviceMobile size={18} aria-hidden /> : <Square size={18} aria-hidden />}{label}</button>)}</div>
      <div>
        <button onClick={()=>dialog.current?.showModal()}><QrCode size={18} aria-hidden /> Open on phone</button>
        <button aria-label="Toggle fullscreen" onClick={()=>document.fullscreenElement?document.exitFullscreen():root.current?.requestFullscreen?.()}>
          <CornersOut size={19} aria-hidden />
        </button>
      </div>
    </header>
    <div ref={stage} className={styles.stage}>
      <div className={styles.phone} data-landscape={screen.landscape} data-device={device}>
        <section ref={viewport} aria-label={screen.title} className={styles.viewport}
          onPointerDown={e=>{
            suppress.current=false;
            if ((e.target as Element).closest("[data-carousel]")) { drag.current=null; return; }
            if(!e.isPrimary||e.button!==0)return;
            const body=viewport.current?.firstElementChild;
            drag.current={x:e.clientX,y:e.clientY,scroll:body?.scrollTop??0,mouse:e.pointerType==="mouse"};
          }}
          onPointerMove={e=>{
            const start=drag.current,body=viewport.current?.firstElementChild;
            if(!start?.mouse||!body||!e.buttons)return;
            const dy=e.clientY-start.y;
            if(Math.abs(dy)>6){
              suppress.current=true;
              e.currentTarget.setPointerCapture(e.pointerId);
              body.scrollTop=start.scroll-dy*375/e.currentTarget.getBoundingClientRect().width;
            }
          }}
          onPointerCancel={()=>{drag.current=null}}
          onPointerUp={e=>{
            const start=drag.current;drag.current=null;if(!start)return;
            const dx=e.clientX-start.x,dy=e.clientY-start.y;
            if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6){
              suppress.current=true;
              const next=screens[index+(dx<0?1:-1)];
              if(next)location.hash=next.slug;
            }
          }}
          onClickCapture={e=>{if(suppress.current){e.preventDefault();e.stopPropagation();suppress.current=false}}}>
          <div key={screen.slug} className={styles.scroll}>{render(index)}</div>
        </section>
        <button className={styles.mobileMenu} aria-label="Toggle screen controls" onClick={()=>setControls(v=>!v)} />
      </div>
    </div>
    <footer className={styles.footer} data-open={controls}>
      <nav aria-label="Screen controls">
        <Link href={backHref} aria-label="Playground" className={styles.exit}><ArrowUpLeft size={18} aria-hidden /></Link>
        {desktopHref && <Link href={desktopHref} aria-label="Desktop screens" className={styles.desktop}><Desktop size={18} aria-hidden /></Link>}
        {alternate && <button className={styles.switchFlow} aria-label={"Switch to "+alternate.label} title={"Switch to "+alternate.label} onClick={()=>{location.hash=alternate.slug;setControls(false)}}>
          <Swap size={18} aria-hidden /><span>{alternate.label}</span>
        </button>}
        <button aria-label="Previous screen" disabled={!index} onClick={()=>location.hash=screens[index-1].slug}><ArrowLeft size={18} aria-hidden /></button>
        <select aria-label="Choose screen" value={screen.slug} onChange={e=>{location.hash=e.target.value;setControls(false)}}>
          {[...new Set(screens.map(s=>s.group))].map(group=><optgroup key={group} label={group}>
            {screens.map((s,i)=>s.group===group&&<option key={s.id} value={s.slug}>{String(i+1).padStart(2,"0")} / {screens.length}　{s.title}</option>)}
          </optgroup>)}
        </select>
        <button aria-label="Next screen" disabled={index===screens.length-1} onClick={()=>location.hash=screens[index+1].slug}><ArrowRight size={18} aria-hidden /></button>
      </nav>
    </footer>
    <dialog className={styles.dialog} ref={dialog} aria-label="Open on phone">
      <button aria-label="Close QR code" onClick={()=>dialog.current?.close()}><X size={18} aria-hidden /></button>
      <QRCodeSVG value={qr||"/"} size={184} level="M"/>
      <strong>{name} · {screen.title}</strong>
      <p>Scan to open this screen{localAddress?" on the same Wi-Fi":""}.</p>
    </dialog>
  </main>
}
