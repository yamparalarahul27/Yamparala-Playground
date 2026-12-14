import type { ReactNode } from "react";
import Link from "next/link";
import { MetroArrowRight } from "@/components/minimal/icons/adapters";

import { MetroArrowUpRight as ArrowUpRight } from "@/components/minimal/icons/adapters";
import BackLink from "@/components/BackLink";
import {
  AGENTUX_PRODUCT_URL,
  agentUxDeepDives,
} from "@/lib/agentux-case-study";
import styles from "@/app/agentux/AgentUxCaseStudy.module.css";

// Just the back arrow, like every other case page: deep dives go back to the
// hub. No wordmark, no in-page pill nav. The hub has a Metro head instead
// (MetroPageHead, 30 November 2026), which carries the name the home tile's
// title flies to.
export function AgentUxMasthead({
  backHref = "/agentux",
  backLabel = "Back to AgentUX",
}: {
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className={`${styles.masthead} animate-enter`}>
      <BackLink href={backHref} label={backLabel} />
    </div>
  );
}

export function AgentUxEyebrow({ children }: { children: ReactNode }) {
  return <p className={styles.eyebrow}>{children}</p>;
}

export function AgentUxProductLink({
  label = "Open AgentUX as a guest",
  compactLabel,
  ariaLabel,
  source,
  icon = <ArrowUpRight size={15} weight="bold" aria-hidden />,
}: {
  label?: string;
  compactLabel?: string;
  /** What a screen reader hears, when the label alone does not name the
   *  product. It starts with the label, so a voice command still finds it. */
  ariaLabel?: string;
  source?: string;
  icon?: ReactNode;
}) {
  const href = source
    ? `${AGENTUX_PRODUCT_URL}&view=${encodeURIComponent(source)}`
    : AGENTUX_PRODUCT_URL;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={ariaLabel ?? label}
      className={styles.primaryCta}
    >
      <span className={compactLabel ? styles.ctaLabelFull : undefined}>
        {label}
      </span>
      {compactLabel ? (
        <span className={styles.ctaLabelCompact} aria-hidden>
          {compactLabel}
        </span>
      ) : null}
      {icon}
    </a>
  );
}

export function AgentUxDeepDiveHero({
  eyebrow,
  title,
  description,
  children,
  backHref = "/agentux",
  backLabel = "Back to AgentUX",
}: {
  /** Kept for call-site compatibility; the masthead no longer renders a nav. */
  activeHref?: string;
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  /** Where the back arrow goes. The Gallery Wall, now an experiment, sends
   *  it to /experiments. */
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <>
      <AgentUxMasthead backHref={backHref} backLabel={backLabel} />
      <section className={`${styles.deepHero} animate-enter delay-100`}>
        <div className={styles.deepHeroCopy}>
          <AgentUxEyebrow>{eyebrow}</AgentUxEyebrow>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {children ? (
          <div className={styles.deepHeroVisual}>{children}</div>
        ) : null}
      </section>
    </>
  );
}

export function AgentUxPageFooter({ currentHref }: { currentHref?: string }) {
  const NextIcon = MetroArrowRight;
  const next =
    agentUxDeepDives[
      currentHref
        ? (agentUxDeepDives.findIndex((item) => item.href === currentHref) +
            1) %
          agentUxDeepDives.length
        : 0
    ];

  return (
    <footer className={styles.caseFooter}>
      <div>
        <AgentUxEyebrow>Explore the product</AgentUxEyebrow>
        <h2>See the working library.</h2>
      </div>
      <div className={styles.footerActions}>
        <AgentUxProductLink source={currentHref?.split("/").pop()} />
        {/* navLabel where a dive's title is a full sentence, so the chain link
            stays short enough to sit beside the heading on one line. */}
        {currentHref ? (
          <Link
            href={next.href}
            aria-label={`Next: ${next.title}`}
            className={styles.nextLink}
          >
            Next: {"navLabel" in next ? next.navLabel : next.title}
            <NextIcon size={16} weight="bold" aria-hidden />
          </Link>
        ) : null}
      </div>
    </footer>
  );
}

export function AgentUxSection({
  eyebrow,
  title,
  copy,
  children,
  className,
  action,
}: {
  /** Optional: a section can lead with its title alone. */
  eyebrow?: string;
  title: string;
  copy?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** A button beside the title, such as the product changelog's link on the
   *  /agentux Updates section. It wraps under the title on a narrow screen. */
  action?: ReactNode;
}) {
  return (
    <section
      className={`${styles.caseSection} animate-enter delay-200 ${className ?? ""}`}
    >
      <div
        className={`${styles.sectionIntro} ${action ? styles.sectionIntroWithAction : ""}`}
      >
        {eyebrow ? <AgentUxEyebrow>{eyebrow}</AgentUxEyebrow> : null}
        {action ? (
          <div className={styles.sectionTitleRow}>
            <h2>{title}</h2>
            {action}
          </div>
        ) : (
          <h2>{title}</h2>
        )}
        {copy ? <p>{copy}</p> : null}
      </div>
      {children}
    </section>
  );
}
