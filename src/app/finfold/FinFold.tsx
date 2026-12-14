"use client";

import Showcase from "@/components/showcase/Showcase";
import { Portfolio, BasicInfo, Assistant, JinCursor, Insights } from "./Views";
import styles from "./finfold.module.css";

const screens = [
  { id: 3595, slug: "portfolio", title: "Portfolio", View: Portfolio },
  { id: 4390, slug: "basic-info", title: "Basic info", View: BasicInfo },
  { id: 4768, slug: "assistant", title: "AI assistant", View: Assistant },
  { id: 4002, slug: "ai-cursor", title: "AI cursor", View: JinCursor },
  { id: 4994, slug: "insights", title: "Stock insights", View: Insights },
].map(screen => ({ ...screen, group: "FinFold" }));

export default function FinFold() {
  return <Showcase screens={screens} height={1097.239} name="FinFold" className={styles.dashboard} />;
}
