"use client";

import type { ElementType } from "react";
import { usePathname } from "next/navigation";
import type { IconProps } from "@/components/icons/IconBase";
import { isMinimalRoute } from "@/lib/site-chrome";
import { MetroIcon, type MetroIconName } from "./MetroIcon";

/** Shared message controls keep the site's original family outside minimal routes. */
export function MinimalActionIcon({
  name,
  fallback: Fallback,
  weight,
  mirrored,
  alt,
  children,
  size = 16,
  ...props
}: IconProps & { name: MetroIconName; fallback: ElementType<IconProps> }) {
  const minimal = isMinimalRoute(usePathname());
  if (!minimal)
    return (
      <Fallback
        {...props}
        size={size}
        weight={weight}
        mirrored={mirrored}
        alt={alt}
      >
        {children}
      </Fallback>
    );
  return (
    <MetroIcon
      {...props}
      name={name}
      size={size}
      transform={mirrored ? "scale(-1, 1)" : props.transform}
      {...(alt ? { "aria-hidden": false, "aria-label": alt, role: "img" } : {})}
    />
  );
}
