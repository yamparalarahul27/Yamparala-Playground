"use client";

import MobileShowcase from "@/components/showcase/MobileShowcase";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import MyInvestmentPortfolio from "./MyInvestmentPortfolio";
import MyExchange from "./MyExchange";
import EthereumDetails from "./EthereumDetails";
import MoneroDetails from "./MoneroDetails";
import AppInfo from "./AppInfo";
import InvestmentAnalysis from "./InvestmentAnalysis";
import ExchangeAnalysis from "./ExchangeAnalysis";
import styles from "./inveso.module.css";

const screens = [
  { slug: "dashboard", title: "Dashboard", height: 1331, View: Dashboard },
  { slug: "profile", title: "Profile", height: 812, View: Profile },
  { slug: "portfolio", title: "My Investment Portfolio", height: 1056, View: MyInvestmentPortfolio },
  { slug: "exchange", title: "My Exchange", height: 1086, View: MyExchange },
  { slug: "ethereum", title: "Ethereum Details", height: 1040, View: EthereumDetails },
  { slug: "monero", title: "Monero Details", height: 1076, View: MoneroDetails },
  { slug: "about", title: "About App", height: 225, View: AppInfo },
  { slug: "investment-analysis", title: "Investment Analysis", height: 299, View: InvestmentAnalysis },
  { slug: "exchange-analysis", title: "Exchange Analysis", height: 255, View: ExchangeAnalysis },
].map((s,id) => ({...s,id,group:id<6 ? "Screens" : "Panels"}));

// Hit regions follow the fixed coordinates of each original 360px artboard.
type Target = [slug:string, left:number, top:number, width:number, height:number];
const targets: Record<string,Target[]> = {
  dashboard: [["profile",290,42,54,50],["portfolio",252,309,94,43],["exchange",252,568,94,46],
    ["investment-analysis",6,362,348,54],["exchange-analysis",6,624,348,54],["portfolio",89,701,180,50]],
  portfolio: [["investment-analysis",6,363,348,54]],
  exchange: [["exchange-analysis",6,310,348,54]],
  "investment-analysis": [["ethereum",14,245,260,40]],
  "exchange-analysis": [["monero",148,198,124,40],["exchange",14,198,124,40]],
  monero: [["exchange",17,757,326,44]],
};

function Frame({index,font}:{index:number;font:string}) {
  const {View,slug,height} = screens[index];
  const panel = index >= 6;
  const links = [...(targets[slug] ?? [])];
  if (!panel) {
    links.push(["about",8,index===1 ? 620 : height-(index===0 ? 132 : 55),88,42]);
    if (index) links.push([index===4?"portfolio":index===5?"exchange":"dashboard",6,43,50,48]);
  }
  return (
    <div className={font+" "+styles.canvas}>
      {panel && <>
        <Dashboard />
        <a className={styles.scrim} href="#dashboard" aria-label="Close panel" />
      </>}
      <div className={panel ? styles.panel : styles.frame} style={{height,width:index===6?245:panel?288:360}}>
        <View />
        {links.map(([to,left,top,width,h])=>(
          <a key={to+top} className={styles.link} href={"#"+to}
            aria-label={screens.find(s=>s.slug===to)?.title} style={{left,top,width,height:h}} />
        ))}
      </div>
    </div>
  );
}

export default function Inveso({font,localAddress}:{font:string;localAddress?:string}) {
  return <MobileShowcase name="Inveso" screens={screens} localAddress={localAddress}
    render={index=><Frame index={index} font={font}/>} />;
}
