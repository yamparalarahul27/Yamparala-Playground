import pdfIllustration from "../../app/PDF.svg";
import { cvData } from "../../lib/cv-data";
import { RESUME_SECTORS } from "../../lib/resume-files";
import ResumeDownloadModal from "../sections/ResumeDownloadModal";
import StaticImage from "../ui/StaticImage";
import PlateSurface from "./PlateSurface";
import intro from "./LandingIntro.module.css";
import { INTRO, at } from "../../lib/landing-intro";

/**
 * The resume card, the third beside WhatsApp and the case studies (Rahul, 3
 * November 2026, in place of Resume in the link row under the bio). The whole
 * card is the resume modal's trigger.
 *
 * Since 4 November 2026 the picture is the three resumes, fanned the way the
 * case studies card fans its logos, each document marked with its sector, and
 * the modal lays the three out side by side to download any one directly
 * (Rahul). It was one document and a sector picker until then. The document
 * is the modal's own picture (src/app/PDF.svg), so the card and what it opens
 * match.
 */

/* Left, middle and right of the fan, at rest and on hover, as on the case
   studies card. Fintech, the default, sits in the middle and on top. The
   outer two overlap it enough to stay inside the card, on hover too (Rahul,
   4 November 2026: they were cut at the card's edges), and the left one's
   badge is in its left corner, where the middle one does not cover it. */
const FAN = [
  {
    sector: RESUME_SECTORS[1],
    pose: "-mr-[26px] translate-y-1 -rotate-[9deg] group-hover:-translate-x-0.5 group-hover:-rotate-[13deg]",
    badge: "left-[10px]",
  },
  { sector: RESUME_SECTORS[0], pose: "-translate-y-1 group-hover:-translate-y-2", badge: "right-[10px]", top: true },
  {
    sector: RESUME_SECTORS[2],
    pose: "-ml-[26px] translate-y-1 rotate-[9deg] group-hover:translate-x-0.5 group-hover:rotate-[13deg]",
    badge: "right-[10px]",
  },
];

export default function ResumeCard() {
  return (
    <ResumeDownloadModal
      titles={cvData.title}
      triggerClassName="group relative block w-full min-w-0 text-left active:scale-[1.01]"
      triggerLabel={
        <PlateSurface
          top={
            <span className="flex h-full items-center justify-center" aria-hidden="true">
              {FAN.map(({ sector, pose, badge, top }, i) => (
                /* `intro.fall`: in the landing's entrance each resume drops
                   in from above the card's top edge, one after another. */
                <span
                  key={sector.value}
                  className={`relative block h-[73px] w-[58px] transition-[translate,rotate] duration-300 ease-out ${intro.fall} ${pose}`}
                  style={{ zIndex: top ? 2 : 1, ...at(INTRO.cardInner + i * INTRO.innerStep) }}
                >
                  <StaticImage
                    sources={[{ src: pdfIllustration.src, width: pdfIllustration.width }]}
                    alt=""
                    width={58}
                    height={73}
                    data-zoom="off"
                    className="h-full w-full drop-shadow-sm"
                  />
                  <span className={`absolute bottom-[10px] ${badge} font-mono text-[8px] font-medium uppercase tracking-[0.1em] text-[color-mix(in_srgb,var(--text-secondary)_70%,transparent)]`}>
                    {sector.badge}
                  </span>
                </span>
              ))}
            </span>
          }
          caption={
            <>
              <span className="block font-medium text-[var(--text-primary)]">
                Resume
              </span>
              {/* A block of its own, so it balances apart from the title. */}
              <span className="block text-balance">{RESUME_SECTORS.length} PDFs, by sector</span>
            </>
          }
        />
      }
    />
  );
}
