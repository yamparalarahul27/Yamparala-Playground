"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUUpLeft } from "@/components/icons/ArrowUUpLeft";
import { House } from "@/components/icons/House";
import { MetroArrowCircleLeft, MetroHome } from "./minimal/icons/adapters";
import { isMinimalRoute } from "@/lib/site-chrome";
import { hasInAppBackTarget } from "@/lib/nav-history";
import { useMinimalNavigation, MinimalLink } from "@/components/minimal/MinimalNavigation";

export default function BackLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  const router = useRouter();
  const navigation = useMinimalNavigation();
  const minimal = isMinimalRoute(usePathname());
  const BackIcon = minimal ? MetroArrowCircleLeft : ArrowUUpLeft;
  const HomeIcon = minimal ? MetroHome : House;

  // When the visitor arrived via in-app navigation, go back to wherever they
  // actually came from. Otherwise (direct visit, new tab, external link, hard
  // reload) let the Link fall through to its curated href. This keeps the
  // control meaningful in every entry path while degrading to today's behavior.
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // Respect modified / non-primary clicks so open-in-new-tab still works.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    if (hasInAppBackTarget()) {
      event.preventDefault();
      router.back();
    } else if (minimal && navigation?.begin(href, undefined, "back")) {
      event.preventDefault();
    }
  }

  function handleBackChoice(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    if (hasInAppBackTarget()) {
      router.back();
      return;
    }
    if (!minimal || !navigation?.begin(href, undefined, "back")) router.push(href);
  }

  return (
    <div className={`site-back-choice ${className ?? ""}`}>
      <Link
        href={href}
        onClick={handleClick}
        aria-label={label}
        title={label}
        className="site-back-choice-trigger touch-target"
      >
        <BackIcon size={minimal ? 24 : 18} weight="bold" aria-hidden />
        <span className="site-back-choice-trigger-label">Back</span>
      </Link>
      <div className="site-back-choice-options" aria-label="Navigation choices">
        <button
          type="button"
          className="site-back-choice-option site-back-choice-option-back"
          onClick={handleBackChoice}
        >
          <span>Back</span>
        </button>
        <MinimalLink
          href="/"
          direction="back"
          className="site-back-choice-option site-back-choice-option-home"
        >
          <HomeIcon size={minimal ? 18 : 14} weight="bold" aria-hidden />
          <span>Home</span>
        </MinimalLink>
      </div>
    </div>
  );
}
