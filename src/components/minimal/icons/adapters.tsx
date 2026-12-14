import type { IconProps } from "@/components/icons/IconBase";
import { MetroIcon, type MetroIconName } from "./MetroIcon";

/** Preserve the shared controls' icon contract, with one optical weight. */
function glyph(name: MetroIconName) {
  return function Glyph({
    weight,
    mirrored,
    alt,
    children,
    size = 20,
    ...props
  }: IconProps) {
    // Weight variants and child paths belong to the legacy family. This family
    // has one authored drawing per action, so never forward them onto the SVG.
    void weight;
    void children;
    return (
      <MetroIcon
        {...props}
        name={name}
        size={size}
        transform={mirrored ? "scale(-1, 1)" : props.transform}
        {...(alt
          ? { "aria-hidden": false, "aria-label": alt, role: "img" }
          : {})}
      />
    );
  };
}
export const MetroArrowRight = glyph("arrowRight");
export const MetroArrowLeft = glyph("arrowLeft");
export const MetroArrowUp = glyph("arrowUp");
export const MetroArrowUpRight = glyph("arrowUpRight");
export const MetroBack = glyph("back");
export const MetroHome = glyph("home");
export const MetroSun = glyph("sun");
export const MetroMoon = glyph("moon");
export const MetroMore = glyph("more");
export const MetroClose = glyph("close");
export const MetroClock = glyph("clock");
export const MetroSound = glyph("sound");
export const MetroSoundOff = glyph("soundOff");
export const MetroMail = glyph("mail");
export const MetroCopy = glyph("copy");
export const MetroCheck = glyph("check");
export const MetroChevronDown = glyph("chevronDown");
export const MetroHistory = glyph("history");
export const MetroEdit = glyph("edit");

export const MetroChat = glyph("chat");

export const MetroArrowCircleRight = glyph("arrowCircleRight");
export const MetroArrowCircleLeft = glyph("arrowCircleLeft");
