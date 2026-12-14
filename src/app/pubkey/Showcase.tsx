"use client";

import Viewer from "@/components/showcase/Showcase";
import { screens } from "./screens";

export default function Showcase() {
  return <Viewer screens={screens} height={982} name="PubKey" />;
}
