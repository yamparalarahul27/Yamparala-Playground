/**
 * Phosphor icon registry. Resolves a stable string keyword stored in data
 * (e.g. `titleIcon: "Trophy"`) into a real Phosphor React component.
 *
 * Why a keyword indirection: types in src/lib/rahul-index.ts and friends
 * carry plain strings, not component references. That keeps the data files
 * JSON-shaped and lets the consumer decide how to render the icon.
 *
 * Why Phosphor: replaces the Unicode emoji that were sitting in copy
 * (🏆, 🥉, 🔍, 🗂, 🏷, 🖼, 📤, 📱, 🛟, ⚡, 👋). Phosphor renders cleanly at
 * any size, accepts a `weight` prop, and matches the icon set already used
 * by BackLink, CopyButton, and the case-study pages.
 *
 * Reference: https://phosphoricons.com/
 */

import { ArrowCounterClockwise } from "@/components/icons/ArrowCounterClockwise";
import { Brain } from "@/components/icons/Brain";
import { ChartLineUp } from "@/components/icons/ChartLineUp";
import { Desktop } from "@/components/icons/Desktop";
import { DeviceMobile } from "@/components/icons/DeviceMobile";
import { Export } from "@/components/icons/Export";
import { Flask } from "@/components/icons/Flask";
import { Folders } from "@/components/icons/Folders";
import { HandWaving } from "@/components/icons/HandWaving";
import { Image as ImageIcon } from "@/components/icons/Image";
import { Lifebuoy } from "@/components/icons/Lifebuoy";
import { Lightning } from "@/components/icons/Lightning";
import { MagnifyingGlass } from "@/components/icons/MagnifyingGlass";
import { Medal } from "@/components/icons/Medal";
import { Tag } from "@/components/icons/Tag";
import { Trophy } from "@/components/icons/Trophy";

export type IconName =
  | "ArrowCounterClockwise"
  | "Brain"
  | "ChartLineUp"
  | "Desktop"
  | "DeviceMobile"
  | "Export"
  | "Flask"
  | "Folders"
  | "HandWaving"
  | "Image"
  | "Lifebuoy"
  | "Lightning"
  | "MagnifyingGlass"
  | "Medal"
  | "Tag"
  | "Trophy";

const ICONS = {
  ArrowCounterClockwise,
  Brain,
  ChartLineUp,
  Desktop,
  DeviceMobile,
  Export,
  Flask,
  Folders,
  HandWaving,
  Image: ImageIcon,
  Lifebuoy,
  Lightning,
  MagnifyingGlass,
  Medal,
  Tag,
  Trophy,
} as const;

/**
 * Returns the Phosphor component for a given keyword. Render it like any
 * other React component:
 *   const Icon = getIcon("Trophy");
 *   return <Icon size={16} weight="fill" />;
 */
export function getIcon(name: IconName) {
  return ICONS[name];
}
