"use client";

import { useState } from "react";
import { emptyTask, TaskContext } from "./TaskContext";
import Showcase from "@/components/showcase/Showcase";
import { screens } from "./screens";
import styles from "./team.module.css";

export default function TeamPuzzle() {
  const [task, setTask] = useState(emptyTask);
  return <TaskContext.Provider value={{task, setTask}}><Showcase name="Team Puzzle" screens={screens} height={982} className={styles.team} /></TaskContext.Provider>;
}
