import type { Metadata } from "next";
import Link from "next/link";
import { CaretRight } from "@/components/icons/CaretRight";
import { bioWorkPreviews } from "@/lib/bio-work";
import CursorTooltipBio from "@/components/cursor-tooltip/CursorTooltipBio";
import EmailComposeMenu from "@/components/EmailComposeMenu";
import CaseStudiesCard from "@/components/landing/CaseStudiesCard";
import ResumeCard from "@/components/landing/ResumeCard";
import WhatsAppQr from "@/components/landing/WhatsAppQr";
import RedirectNotice from "@/components/landing/RedirectNotice";
import ProjectShowcase from "@/components/landing/ProjectShowcase";
import LandingExperiments from "@/components/landing/LandingExperiments";
import Signature from "@/components/landing/Signature";
import BangaloreChip from "@/components/landing/BangaloreChip";
import FintechFlags from "@/components/landing/FintechFlags";
import NameBlossom from "@/components/landing/NameBlossom";
import { CursorSpringTooltipProvider } from "@/components/ui/CursorSpringTooltip";
import { homeTabTitles, rahulProfile } from "@/lib/rahul-index";
import { WHATSAPP_TARGET } from "@/lib/whatsapp-qr";
import { INTRO, at } from "@/lib/landing-intro";
import { HOME_CARD_ALT, HOME_CARD_URL, HOME_VIDEO_URL } from "@/lib/og";
import EdgeBlur from "@/components/ui/EdgeBlur";
import StaticImage from "@/components/ui/StaticImage";
import { CardSourcePage } from "@/components/ui/CardExpand";

/* The hover label over each link in the row under the bio, from sm up: it
   says what a click does (Rahul, 4 November 2026: LinkedIn and X had one,
   then email and WhatsApp too). The link is the `group`. A label is centred
   over its link, except over the first and the last link: those line up with
   the link's outer edge, so a long label stays on screen at narrow widths
   (WhatsApp's ran 77px off the right at 640px). */
const LINK_TIP_BASE =
  "pointer-events-none absolute bottom-full z-20 mb-2 hidden translate-y-1 whitespace-nowrap rounded-md border border-[var(--border-color)] bg-[var(--surface-color)] px-2 py-1 text-[11px] font-medium text-[var(--text-primary)] opacity-0 scale-95 shadow-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:scale-100 sm:block";
const LINK_TIP = `${LINK_TIP_BASE} left-1/2 -translate-x-1/2`;
const LINK_TIP_START = `${LINK_TIP_BASE} left-0`;
const LINK_TIP_END = `${LINK_TIP_BASE} right-0`;

export const metadata: Metadata = {
  // Static first frame for SEO and link previews. The root TitleAnimator then
  // alternates the design and engineering marks after hydration.
  title: `${homeTabTitles[0]} · Previous homepage`,
  robots: { index: false, follow: true },
  description: rahulProfile.headline,
  alternates: { canonical: "/previous-homepage" },
  /* `images` goes inside this block rather than via a trailing `...ogImage()`.
     Next replaces the whole `openGraph` key when a page defines it, so spreading
     the helper after this object would drop the `url` and `title` above, and
     spreading it before would have the object drop the images. This page is the
     only one that sets openGraph fields of its own. */
  openGraph: {
    url: "/previous-homepage",
    title: `${rahulProfile.name} · ${rahulProfile.role}`,
    description: rahulProfile.headline,
    images: [{ url: HOME_CARD_URL, width: 1200, height: 630, alt: HOME_CARD_ALT }],
    videos: [
      {
        url: HOME_VIDEO_URL,
        secureUrl: HOME_VIDEO_URL,
        type: "video/mp4",
        width: 1280,
        height: 720,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${rahulProfile.name} · ${rahulProfile.role}`,
    description: rahulProfile.headline,
    creator: "@yamparalarahul",
    images: [{ url: HOME_CARD_URL, alt: HOME_CARD_ALT }],
  },
};

export default function PreviousHomePage() {
  return (
    <CursorSpringTooltipProvider>
    <Link href="https://www.hirahul.xyz/" className="fixed left-4 top-3 z-[10001] rounded-full border border-[var(--border-color)] bg-[var(--bg-color)] px-4 py-2 text-sm text-[var(--text-primary)]">Back to Minimal</Link>
    {/* The provider wraps the page rather than the AgentUX block, and has to.
        Its tooltip is `position: fixed`, and that block takes
        `filter: blur(8px)` whenever a bio tooltip opens in the gutter, which
        would make it the containing block and strand the tooltip inside a
        blurred, 18%-opacity element. See docs/patterns/cursor-spring-tooltip.md. */}
    {/* Lead with shipped products after the short introduction. The career
        history, contact links, case studies and experiments follow. */}
    {/* py down 12px from 16/24: 52px and 84px. Tailwind v4's dynamic spacing
        scale resolves any integer, so 13 and 21 are real values, not arbitrary
        bracket syntax. */}
    <CardSourcePage>
    <main className="mx-auto w-full max-w-5xl !px-4 !pt-13 !pb-32 sm:!pt-21 lg:!pl-8 lg:!pr-8 text-[var(--text-primary)] [&_section]:!p-0 [&_section>div]:!p-0 [&_footer]:!p-0">
      {/* The showcase uses the page width. Bio paragraphs and career stamps
          keep their own reading widths inside CursorTooltipBio. */}
      <div className="relative mx-auto w-full">
      {/* Bio */}
      {/* gap-6, up from gap-4 on 4 November 2026: Rahul found the column
          over-compacted between the name, the stamps, the bio and the links. */}
      <section className="flex flex-col gap-6 mb-10">
        {/* The page's entrance, text first: the name, then each bio paragraph,
            then the links, each 60ms behind the last with `.animate-enter`'s
            blur-to-sharp. The work cards come later, rising in as the page
            scrolls them into view; see THE PROJECT CARDS in
            AgentUxLandingHero.module.css. `relative` is the frame the blossom
            tree stands in beside the QR from md up (NameBlossom.module.css). */}
        <div className="relative flex items-start justify-between gap-6 pb-1 animate-enter">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex items-center gap-2">
          {/* 128px, three times the 40px it renders at, as a static file:
              the 507 KB PNG went through the image optimizer, a Worker
              request on every visit. */}
          {/* 44px, 10% up from 40, with the name and role to match (Rahul,
              4 November 2026). */}
          <StaticImage
            sources={[{ src: "/headshot-128.webp", width: 128 }]}
            alt="Yamparala Rahul"
            width={128}
            height={128}
            className="h-11 w-11 shrink-0 rounded-[9px] object-cover"
          />
          {/* The page's one h1: who this is (4 November 2026). It was the
              AgentUX card's claim until the project cards became a showcase
              with tabs, where that claim is hidden whenever another project
              is picked. Same look as before. */}
          <div className="flex min-w-0 flex-col items-start gap-1.5">
          {/* Name and role each up 1px, and the role at regular weight
              (Rahul, 19 November 2026): it inherited the headings' 650, which
              made it heavier than the 600 name above it. "Senior" and
              "fintech" stand out in the same ink and weight as "4-person" and
              "6 years" below (Rahul, same day). */}
          <h1 className="flex flex-col items-start leading-tight">
            <span className="text-[16.4px] font-semibold" translate="no">{rahulProfile.name}</span>
            <span className="text-[14.2px] font-normal text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">{rahulProfile.roleParts.level}</span>{" "}
              {rahulProfile.roleParts.title} for{" "}
              <span className="whitespace-nowrap"><FintechFlags /><span className="font-semibold text-[var(--text-primary)]">{rahulProfile.roleParts.field}</span> {rahulProfile.roleParts.noun}</span>
            </span>
          </h1>
          </div>
          {/* Where the Bangalore chip's blossom tree grows: right of the
              role, closed until then (12 November 2026). */}
          <NameBlossom />
          </div>
          {/* One sentence per line from sm up, so "Bangalore, India" no
              longer splits across the break (Rahul, 19 November 2026). On a
              phone the column is too narrow for that and it wraps as prose. */}
          {/* data-blossom-zone: with a mouse, hovering anywhere on the intro
              grows the blossom, as hovering Bangalore does (Rahul, 19
              November 2026); BangaloreChip listens for it. */}
          <p data-blossom-zone className="max-w-xl text-[15px] leading-7 text-balance text-[var(--text-secondary)]">
            I built and lead a <span className="font-semibold text-[var(--text-primary)]">4-person</span> design team at Equicomtech.<br className="hidden sm:inline" /> Based in <BangaloreChip inline />, India, with <span className="font-semibold text-[var(--text-primary)]">6 years</span> in design and engineering.
          </p>
          </div>
          <WhatsAppQr />
        </div>
        <CursorTooltipBio
          paragraphs={rahulProfile.bio}
          hideIntro
          workPreviews={bioWorkPreviews}
          afterIntro={<ProjectShowcase />}
        />
        {/* Contact, one row on desktop split by thin upright rules (slashes until
            3 November 2026), stacked tap-rows on mobile so the
            long email never wraps awkwardly and the email menu opens as a
            full-width bottom sheet instead of a clipped popover. Each link
            leads with its mark at every width (3 November 2026; icons used to
            show on phones only): LinkedIn's, X's, Gmail's and WhatsApp's own, from /logos,
            each in the same 16px box so they stand the same
            height beside the text (the wide Gmail M fits its width). Case studies and the resume left this row for
            cards under it on 3 November 2026, at Rahul's ask. */}
        <div style={at(INTRO.links)} className="animate-enter flex flex-col border-t border-[var(--border-color)] pb-4 text-sm text-[var(--text-secondary)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-start sm:gap-x-3 sm:gap-y-1 sm:border-t-0">
          {/* LinkedIn, first in the row (Rahul, 4 November 2026): a hiring
              manager looks for it first. The same profile as cv-data.ts's
              linkedinUrl and /wiki. Its mark is the blue square from /logos,
              rounded a little as LinkedIn draws it. */}
          <a
            href="https://www.linkedin.com/in/yamparalarahul/"
            target="_blank"
            rel="noreferrer"
            aria-label="Open LinkedIn profile in new tab"
            className="group relative flex w-full items-center justify-between gap-2 border-b border-[var(--border-color)] py-3 transition-colors hover:text-[var(--text-primary)] active:scale-[1.01] sm:inline-flex sm:w-auto sm:justify-start sm:border-b-0 sm:py-0 sm:active:scale-100"
          >
            <span className="flex items-center gap-2">
              <StaticImage sources={[{ src: "/logos/linkedin.svg", width: 24 }]} alt="" width={16} height={16} data-zoom="off" className="h-4 w-4 shrink-0 rounded-[3px]" />
              LinkedIn
            </span>
            <CaretRight size={14} aria-hidden className="shrink-0 text-[var(--text-secondary)] sm:hidden" />
            {/* The same tooltip as X's below, z-20 for the same reason. */}
            <span className={LINK_TIP_START}>
              Open LinkedIn in new tab?
            </span>
          </a>

          <span aria-hidden className="hidden h-3.5 w-px bg-[var(--border-color)] sm:inline-block" />

          {/* X */}
          <a
            href="https://x.com/yamparalarahul1"
            target="_blank"
            rel="noreferrer"
            aria-label="Open X profile in new tab"
            className="group relative flex w-full items-center justify-between gap-2 border-b border-[var(--border-color)] py-3 transition-colors hover:text-[var(--text-primary)] active:scale-[1.01] sm:inline-flex sm:w-auto sm:justify-start sm:border-b-0 sm:py-0 sm:active:scale-100"
          >
            <span className="flex items-center gap-2" translate="no">
              {/* The brand marks Ask's answer links use (linkIcons.tsx). */}
              <StaticImage sources={[{ src: "/logos/x.svg", width: 24 }]} alt="" width={16} height={16} data-zoom="off" className="h-4 w-4 shrink-0" />
              {rahulProfile.handle}
            </span>
            <CaretRight size={14} aria-hidden className="shrink-0 text-[var(--text-secondary)] sm:hidden" />
            {/* z-20 because the tooltip rises into the bio, and CursorTooltipBio
                paints its copy at `relative z-[1]`. The link above is `relative`
                at `z-index: auto`, so it makes no stacking context of its own and
                this span competes with that 1 directly. Without a z-index it lost
                on paint order no matter that it comes later in the DOM, and the
                bio text showed straight through the tooltip's own surface. */}
            <span className={LINK_TIP}>
              Open X in new tab?
            </span>
          </a>

          <span aria-hidden className="hidden h-3.5 w-px bg-[var(--border-color)] sm:inline-block" />

          {/* Email */}
          <EmailComposeMenu
            email={rahulProfile.email}
            wrapperClassName="relative block w-full border-b border-[var(--border-color)] sm:inline-block sm:w-auto sm:border-b-0"
            triggerClassName="group flex w-full items-center justify-between gap-2 py-3 text-current transition-colors hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)] active:scale-[1.01] sm:inline-flex sm:w-auto sm:py-0 sm:active:scale-100"
          >
            <span className="flex items-center gap-2">
              <StaticImage sources={[{ src: "/logos/gmail.svg", width: 88 }]} alt="" width={16} height={16} data-zoom="off" className="h-4 w-4 shrink-0 object-contain" />
              <span className="sm:hidden">Email</span>
              <span className="hidden sm:inline" translate="no">{rahulProfile.email}</span>
            </span>
            <CaretRight size={14} aria-hidden className="shrink-0 text-[var(--text-secondary)] sm:hidden" />
            {/* Gone while the menu is open, which drops under the address. */}
            <span aria-hidden className={`${LINK_TIP} group-aria-expanded:invisible`}>
              Compose email in new tab?
            </span>
          </EmailComposeMenu>

          <span aria-hidden className="hidden h-3.5 w-px bg-[var(--border-color)] sm:inline-block" />

          {/* WhatsApp, for anyone who would rather open the chat than scan the
              code beside the profile. Last on mobile, hence no bottom divider of its own. */}
          <a
            href={WHATSAPP_TARGET}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the chat on WhatsApp, in a new tab"
            className="group relative flex w-full items-center justify-between gap-2 py-3 transition-colors hover:text-[var(--text-primary)] active:scale-[1.01] sm:inline-flex sm:w-auto sm:py-0 sm:active:scale-[1.03]"
          >
            <span className="flex items-center gap-2">
              {/* WhatsApp's own green glyph, from Meta's brand kit, unaltered
                  as its guidelines ask. */}
              <StaticImage sources={[{ src: "/logos/whatsapp.svg", width: 720 }]} alt="" width={16} height={16} data-zoom="off" className="h-4 w-4 shrink-0" />
              WhatsApp
            </span>
            <CaretRight size={14} aria-hidden className="shrink-0 text-[var(--text-secondary)] sm:hidden" />
            <span className={LINK_TIP_END}>Open WhatsApp in new tab, or scan the QR code beside my profile?</span>
          </a>
        </div>
      </section>



      </div>

      {/* Case studies and resume follow the work. WhatsApp lives beside the
          profile on larger screens and stays in the dock on phones. */}
      {/* The three come in together, then what is inside each (landing-intro.ts). */}
      {/* Side by side from sm, not md (Rahul, 19 November 2026): between 640
          and 767px each card ran the full width, a long bar with its words at
          one end that read as a tag. */}
      <div
        style={at(INTRO.cards)}
        className="animate-enter mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2"
      >
        <CaseStudiesCard />
        <ResumeCard />
      </div>

      {/* Small things beside the main work (3 November 2026). */}
      <LandingExperiments />
      <Signature />
    </main>
    </CardSourcePage>
    {/* The page scrolls under the fixed controls at the top and the Ask bar
        at the bottom; the blur lets it dissolve rather than slice off. */}
    <EdgeBlur edge="top" size={64} />
    <EdgeBlur edge="bottom" size={80} />
    {/* The card that asked who is visiting lived here, before RedirectNotice
        (its effect read the #from- fragment first). Since 3 November 2026 it
        is an experiment on /experiments until the creative side is ready;
        put `<VisitorPathModal />` back here to bring it home. */}
    {/* Says why an old /notes link landed here. Renders nothing otherwise. */}
    <RedirectNotice />
    {/* The hand-drawn finger pointer is parked, not deleted: see the PARKED
        note in components/landing/FingerCursor.tsx to bring it back. */}
    </CursorSpringTooltipProvider>
  );
}
