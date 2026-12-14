"use client";

import type { ComponentType } from "react";
import { usePathname } from "next/navigation";
import { isMinimalRoute } from "@/lib/site-chrome";
import type { IconProps } from "@/components/icons/IconBase";
import { MinimalActionIcon } from "./MinimalActionIcon";
import type { MetroIconName } from "./MetroIcon";
import { ArrowRight as LegacyArrowRight } from "@/components/icons/ArrowRight";
import { ArrowUpRight as LegacyArrowUpRight } from "@/components/icons/ArrowUpRight";
import { CaretLeft as LegacyCaretLeft } from "@/components/icons/CaretLeft";
import { CaretRight as LegacyCaretRight } from "@/components/icons/CaretRight";
import { CaretDown as LegacyCaretDown } from "@/components/icons/CaretDown";
import { CaretUp as LegacyCaretUp } from "@/components/icons/CaretUp";
import { Play as LegacyPlay } from "@/components/icons/Play";
import { X as LegacyX } from "@/components/icons/X";
import { ArrowClockwise as LegacyArrowClockwise } from "@/components/icons/ArrowClockwise";
import { ArrowCounterClockwise as LegacyArrowCounterClockwise } from "@/components/icons/ArrowCounterClockwise";
import { CornersIn as LegacyCornersIn } from "@/components/icons/CornersIn";
import { CornersOut as LegacyCornersOut } from "@/components/icons/CornersOut";
import { GearSix as LegacyGearSix } from "@/components/icons/GearSix";
import { Pause as LegacyPause } from "@/components/icons/Pause";
import { SpeakerHigh as LegacySpeakerHigh } from "@/components/icons/SpeakerHigh";
import { SpeakerSlash as LegacySpeakerSlash } from "@/components/icons/SpeakerSlash";
import { MagnifyingGlassPlus as LegacyMagnifyingGlassPlus } from "@/components/icons/MagnifyingGlassPlus";
import { ArrowsOutSimple as LegacyArrowsOutSimple } from "@/components/icons/ArrowsOutSimple";

function contextual(name: MetroIconName, Fallback: ComponentType<IconProps>) {
  return function ContextualIcon(props: IconProps) {
    const minimal = isMinimalRoute(usePathname());
    if (!minimal) return <Fallback {...props} />;
    return <MinimalActionIcon {...props} size={props.size ?? 20} name={name} fallback={Fallback} />;
  };
}
export const ArrowRight = contextual("arrowRight", LegacyArrowRight);
export const ArrowUpRight = contextual("arrowUpRight", LegacyArrowUpRight);
export const CaretLeft = contextual("chevronLeft", LegacyCaretLeft);
export const CaretRight = contextual("chevronRight", LegacyCaretRight);
export const CaretDown = contextual("chevronDown", LegacyCaretDown);
export const CaretUp = contextual("chevronUp", LegacyCaretUp);
export const Play = contextual("playSolid", LegacyPlay);
export const X = contextual("close", LegacyX);
export const ArrowClockwise = contextual("retryForward", LegacyArrowClockwise);
export const ArrowCounterClockwise = contextual("retry", LegacyArrowCounterClockwise);
export const CornersIn = contextual("fullscreenExit", LegacyCornersIn);
export const CornersOut = contextual("fullscreen", LegacyCornersOut);
export const GearSix = contextual("settings", LegacyGearSix);
export const Pause = contextual("pause", LegacyPause);
export const SpeakerHigh = contextual("sound", LegacySpeakerHigh);
export const SpeakerSlash = contextual("soundOff", LegacySpeakerSlash);
export const MagnifyingGlassPlus = contextual("zoom", LegacyMagnifyingGlassPlus);
export const ArrowsOutSimple = contextual("fullscreen", LegacyArrowsOutSimple);
