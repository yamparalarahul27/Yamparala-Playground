import type { MetroIconName } from "../minimal/icons/MetroIcon";
import type { ComponentType } from "react";
import type { IconProps } from "@/components/icons/IconBase";
import { BookOpenIcon } from "@/components/icons/BookOpen";
import { BookOpenTextIcon } from "@/components/icons/BookOpenText";
import { CpuIcon } from "@/components/icons/Cpu";
import { CubeIcon } from "@/components/icons/Cube";
import { DeviceMobileIcon } from "@/components/icons/DeviceMobile";
import { FileTextIcon } from "@/components/icons/FileText";
import { FlowArrowIcon } from "@/components/icons/FlowArrow";
import { GlobeSimpleIcon } from "@/components/icons/GlobeSimple";
import { HandshakeIcon } from "@/components/icons/Handshake";
import { ListChecksIcon } from "@/components/icons/ListChecks";
import { LockSimpleIcon } from "@/components/icons/LockSimple";
import { PasswordIcon } from "@/components/icons/Password";
import { PlayCircleIcon } from "@/components/icons/PlayCircle";
import { SquaresFourIcon } from "@/components/icons/SquaresFour";
import { SwatchesIcon } from "@/components/icons/Swatches";

/**
 * What a "Read more" card shows before its title: the product's own logo when
 * the repo has one (`public/logos/`, square app icons that read at 16px), or
 * a Phosphor icon for the kind of page. Keyed by the bank's hrefs; anything
 * unmapped falls back to a page or globe icon, so a new link never renders
 * bare. Add a line here when a bank entry gains a link.
 */
export type LinkIcon = { logo: string } | { Icon: ComponentType<IconProps>; metro: MetroIconName };

const BY_PATH: Record<string, LinkIcon> = {
  "/trade-lab": { logo: "/logos/TradeLab.svg" },
  "/deriverse": { logo: "/logos/Deriverse.svg" },
  "/agentux": { logo: "/logos/AgentUX.svg" },
  "/agentux/ai": { logo: "/logos/AgentUX.svg" },
  "/pubkey": { logo: "/logos/Pubkey.svg" },
  "/entytle": { logo: "/logos/Entytle.webp" },
  "/entytle/screens": { logo: "/logos/Entytle.webp" },
  "/healthcare": { logo: "/logos/Synclo.svg" },
  "/synclo": { logo: "/logos/Synclo.svg" },
  "/case-studies": { Icon: BookOpenTextIcon, metro: "book" },
  "/cv": { Icon: FileTextIcon, metro: "document" },
  "/wiki": { Icon: BookOpenIcon, metro: "book" },
  "/md": { Icon: HandshakeIcon, metro: "document" },
  "/videos": { Icon: PlayCircleIcon, metro: "play" },
  "/process": { Icon: FlowArrowIcon, metro: "flow" },
  "/changelog": { Icon: ListChecksIcon, metro: "checklist" },
  "/ui": { Icon: SquaresFourIcon, metro: "grid" },
  "/ui/mobile": { Icon: DeviceMobileIcon, metro: "phone" },
  "/nda": { Icon: LockSimpleIcon, metro: "lock" },
  "/yamdrive": { logo: "/portfolio/YamDrive/yamdrive-icon.webp" },
  "/password-ux": { Icon: PasswordIcon, metro: "lock" },
  "/devison": { Icon: BookOpenTextIcon, metro: "book" },
  "/cids": { Icon: SwatchesIcon, metro: "grid" },
};

const BY_HOST: Record<string, LinkIcon> = {
  "superteam.fun": { logo: "/logos/superteam/superteam.webp" },
  "x.com": { logo: "/logos/x.svg" },
  "www.linkedin.com": { logo: "/logos/linkedin.svg" },
  "proteus.defitriangle.xyz": { Icon: CubeIcon, metro: "cube" },
  "ome.defitriangle.xyz": { Icon: CpuIcon, metro: "chip" },
  "deriverse.defitriangle.xyz": { logo: "/logos/Deriverse.svg" },
};

export function linkIconFor(href: string): LinkIcon {
  if (/^https?:\/\//i.test(href)) {
    try {
      return BY_HOST[new URL(href).host] ?? { Icon: GlobeSimpleIcon, metro: "globe" };
    } catch {
      return { Icon: GlobeSimpleIcon, metro: "globe" };
    }
  }
  return BY_PATH[href] ?? { Icon: FileTextIcon, metro: "document" };
}
