import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import StaticImage from "@/components/ui/StaticImage";
import { rahulProfile } from "@/lib/rahul-index";
import { RowArrows } from "./RowArrows";
import { RowSwing } from "./RowSwing";
import styles from "./interactive.module.css";

/**
 * The roles, newest first, as /portfolio's timeline reads (from cv-data and
 * /wiki). `strap` is printed down the lanyard; `logo` is the company's mark
 * on the card, where a badge has its holder's photo (Rahul, 25 November
 * 2026: "show company Logo in place of my face"); `fill` marks a logo that
 * is already a full tile. Detrix has no logo in the repo, so its badge shows
 * Synclo's, the company it became; his own work keeps his face, as the
 * company is him. `band` picks the badge's colours (interactive.module.css, .roleBadge[data-band]);
 * `drop` (svh) and `tilt` (deg) make each badge hang at its own height and
 * angle, so the row reads as badges on straps, not a grid of cards.
 */
const ROLES = [
  {
    years: "2025 to now",
    company: "Equicomtech",
    strap: "Equicomtech",
    role: "Design Lead",
    line: "Built the design function from zero to four, on a financial product.",
    href: null,
    logo: { src: "/logos/equicom-mark.svg", fill: false },
    band: "navy",
    drop: 10,
    tilt: -1.4,
  },
  {
    years: "2024",
    company: "Pubkey",
    strap: "Pubkey",
    role: "UX Design Engineer, contract",
    line: "Rebuilt the open-source Discord verification UI on Solana in a one-month sprint.",
    href: "/pubkey",
    logo: { src: "/logos/Pubkey.svg", fill: true },
    band: "violet",
    drop: 4,
    tilt: 1.1,
  },
  {
    years: "2022 to 2024",
    company: "Entytle",
    strap: "Entytle",
    role: "UX Designer",
    line: "The only designer for two years, across four solutions on desktop and mobile.",
    href: "/entytle",
    logo: { src: "/logos/Entytle.webp", fill: false },
    band: "blue",
    drop: 13,
    tilt: -0.7,
  },
  {
    years: "2020 to 2022",
    company: "Detrix, then Synclo",
    strap: "Detrix · Synclo",
    role: "UI/UX Designer",
    line: "Web3 dapps first, then healthcare after the company's pivot.",
    href: "/synclo",
    logo: { src: "/logos/Synclo.svg", fill: true },
    band: "teal",
    drop: 6,
    tilt: 1.6,
  },
  {
    years: "2019",
    company: "Yamparala YT Channel",
    strap: "Yamparala YT",
    role: "On my own",
    line: "Started publishing my design and product work in public.",
    href: null,
    logo: null,
    band: "own",
    drop: 11,
    tilt: -1.1,
  },
] as const;

const ROW_ID = "role-badges";

/**
 * The timeline mat (Rahul, 25 November 2026, evening: "now i want these to be
 * horizontal scroll and for each, there will be a badge"): one ID badge per
 * role, newest first, in a row that scrolls sideways. Each hangs on its
 * lanyard from the top of the mat, the company printed down the strap, as
 * the static badge from /met hangs there (25 November 2026: "use it,
 * without the drag or click"). It was one badge, "Hello", beside a column
 * of the roles. The arrows under the row step it one badge at a time, for a
 * mouse without a sideways wheel; on a phone the row is swiped. As the row
 * moves, the badges swing on their straps and settle (RowSwing.tsx).
 */
export function RoleBadges() {
  return (
    <section className={styles.roles} aria-labelledby="roles-label">
      <ol id={ROW_ID} className={styles.roleRow} aria-label="Where I have worked, newest first" tabIndex={0}>
        {ROLES.map((r) => (
          <li
            key={r.company}
            className={styles.roleBadge}
            data-band={r.band}
            style={{ "--drop": `${r.drop}svh`, "--tilt": `${r.tilt}deg` } as CSSProperties}
          >
            <div className={styles.roleStrap} aria-hidden="true">
              <span>{`${r.strap} · `.repeat(40)}</span>
            </div>
            <div className={styles.roleHang} data-swing-card="">
              <div className={styles.roleClip} aria-hidden="true" />
              <div className={styles.roleCard}>
                <div className={styles.roleBand}>
                  <p className={styles.roleCompany}>{r.company}</p>
                  <p className={styles.roleYears}>{r.years}</p>
                </div>
                <div className={styles.roleBody}>
                  <div className={styles.rolePerson}>
                    {r.logo ? (
                      <span className={styles.roleLogo} data-fill={r.logo.fill ? "" : undefined}>
                        <StaticImage
                          sources={[{ src: r.logo.src, width: 128 }]}
                          alt=""
                          width={52}
                          height={52}
                          sizes="52px"
                          data-zoom="off"
                        />
                      </span>
                    ) : (
                      <StaticImage
                        sources={[{ src: "/headshot-128.webp", width: 128 }]}
                        alt=""
                        width={128}
                        height={128}
                        sizes="52px"
                        data-zoom="off"
                        className={styles.rolePhoto}
                      />
                    )}
                    <div>
                      <p className={styles.roleName} translate="no">
                        {rahulProfile.name}
                      </p>
                      <p className={styles.roleTitle}>{r.role}</p>
                    </div>
                  </div>
                  <p className={styles.roleLine}>{r.line}</p>
                  <div className={styles.roleFoot}>
                    {r.href ? (
                      <Link href={r.href} className={styles.roleLink}>
                        Read the story <ArrowUpRight size={13} weight="bold" />
                      </Link>
                    ) : null}
                    <span className={styles.roleCode} aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.rolesFoot}>
        <p id="roles-label" className={styles.handLabel}>
          where I have worked
        </p>
        <RowArrows target={ROW_ID} />
      </div>
      <RowSwing target={ROW_ID} />
    </section>
  );
}
