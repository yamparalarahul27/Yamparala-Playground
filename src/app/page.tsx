import type { Metadata } from "next";
import Link from "next/link";
import BackLink from "@/components/BackLink";
import { CARD_NAMES, CardTargetPage, ExpandedSurface } from "@/components/ui/CardExpand";
import LandingFooter from "@/components/LandingFooter";
import VisitorPathDemo from "@/components/landing/VisitorPathDemo";
import StaticImage from "@/components/ui/StaticImage";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { EXPERIMENTS, type Experiment } from "@/lib/experiments";
import { ogImage } from "@/lib/og";

const TRY_LINK =
  "rounded-2xl border border-[var(--border-color)] px-5 py-3 text-sm font-semibold hover:bg-[var(--surface-color)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

/**
 * A piece's still and the link to try it (Rahul, 19 November 2026: nothing
 * plays in this page). A stand-alone demo or an outside app opens in a new
 * tab, outside the site, so it runs at full speed there and costs this page
 * nothing; it says so with an arrow, and to a screen reader in words. A piece
 * that is a page of this site opens in place.
 */
function TryLink({ experiment }: { experiment: Experiment }) {
  const href = experiment.standalone?.src ?? experiment.href;
  if (!href) return null;
  const newTab = Boolean(experiment.standalone) || href.startsWith("https://");
  /* A piece with a wide still takes the full column (Bengaluru Metro); the
     rest keep their 480 by 360 still in a card that fits it. */
  const wide = experiment.wide;
  const className = `${TRY_LINK} ${wide ? "w-full" : "w-fit"}`;
  const body = (
    <>
      {wide ? (
        <StaticImage
          sources={wide.sources}
          alt={experiment.preview?.alt ?? experiment.title}
          width={wide.width}
          height={wide.height}
          sizes="(min-width: 944px) 854px, calc(100vw - 74px)"
          data-zoom="off"
          className="mb-3 h-auto w-full rounded-xl"
        />
      ) : experiment.preview ? (
        <StaticImage
          sources={[{ src: experiment.preview.src, width: 480 }]}
          alt={experiment.preview.alt}
          width={480}
          height={360}
          data-zoom="off"
          className="mb-3 w-full max-w-lg rounded-xl"
        />
      ) : null}
      {/* A stand-alone demo says "Open the demo" (its titles, such as "A
          finger that taps", do not read well after "Open"); a screen reader
          also hears which one. */}
      <span className="inline-flex items-center gap-1.5">
        {experiment.standalone ? "Open the demo" : `Open ${experiment.title}`}
        {newTab ? <ArrowUpRight size={14} weight="bold" aria-hidden /> : null}
      </span>
      {experiment.standalone ? <span className="sr-only">: {experiment.title}</span> : null}
      {newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );
  return newTab ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : experiment.fullLoad ? (
    /* A full page load, so the piece's own first-paint script runs. */
    <a href={href} className={className}>
      {body}
    </a>
  ) : (
    <Link href={href} className={className}>
      {body}
    </Link>
  );
}

export const metadata: Metadata = {
  title: "Playground · Yamparala Rahul",
  description:
    "Interaction pieces I am trying out, each one you can try, with where it stands: parked, exploring or shipped.",
  alternates: { canonical: "/" },
  ...ogImage({
    title: "Playground",
    subtitle: "Interaction pieces I am trying out, and where each one stands.",
    category: "Playground",
  }),
};

/**
 * The Playground (the route is /experiments): pieces Rahul is trying out, each
 * with a demo to try and a line on where it stands (src/lib/experiments.ts).
 * Parked pieces live here while they wait, so they stay seen without being on
 * the pages that hire him (3 November 2026). Renamed for visitors on 19
 * November 2026, when its live previews gave way to stills.
 */
export default function ExperimentsPage() {
  return (
    <>
      {/* Two landing tiles open into this page, each at its own experiment
          (Rahul, 4 November 2026): a box for each to grow into. `flat`
          because they open part way down. See CardExpand. */}
      <ExpandedSurface name={CARD_NAMES.room3d} tile />
      <ExpandedSurface name={CARD_NAMES.fingerCursor} tile />
      <CardTargetPage flat>
      <main className="min-h-screen px-4 pb-16 pt-4 text-[var(--text-primary)] sm:px-6 sm:pt-5 lg:px-8 lg:pb-24">
        <div className="mx-auto flex max-w-4xl flex-col gap-12">
          <BackLink href="https://www.hirahul.xyz/" label="hirahul.xyz" className="animate-enter" />
          <header className="flex flex-col gap-3 animate-enter delay-100">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Playground</p>
            <h1 className="text-3xl font-bold leading-tight tracking-[-0.022em] sm:text-4xl lg:text-5xl">Playground</h1>
            <p className="max-w-2xl text-balance text-[16px] leading-relaxed text-[var(--text-secondary)]">
              Interaction pieces I am trying out, with where each one stands: some are parked until they feel right. Each one opens in a new tab to try.
            </p>
          </header>

          <ol className="flex flex-col gap-14 animate-enter delay-200">
            {EXPERIMENTS.map((experiment) => (
              <li key={experiment.slug} id={experiment.slug} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <p className="flex items-center gap-2 text-[12px] text-[var(--text-secondary)]">
                    <span className="rounded-full border border-[var(--border-color)] px-2 py-0.5 font-medium text-[var(--text-primary)]">
                      {experiment.status}
                    </span>
                    {experiment.started}
                  </p>
                  <h2 className="text-[22px] font-semibold tracking-[-0.012em]">{experiment.title}</h2>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{experiment.summary}</p>
                  <p className="max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">{experiment.standing}</p>
                </div>
                {experiment.demo === "visitor-path" ? <VisitorPathDemo /> : null}
                <TryLink experiment={experiment} />
              </li>
            ))}
          </ol>
        </div>
      </main>
      <LandingFooter />
      </CardTargetPage>
    </>
  );
}
