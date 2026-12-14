import { CASE_STUDIES } from "../../lib/case-studies";
import { linkIconFor } from "../ask-rahul/linkIcons";
import StaticImage from "../ui/StaticImage";
import CaseStudiesSheet, { type CaseStudyRow } from "./CaseStudiesSheet";
import PlateSurface from "./PlateSurface";
import intro from "./LandingIntro.module.css";
import { INTRO, at } from "../../lib/landing-intro";

/**
 * The case studies card, beside the WhatsApp card on the landing: the same
 * plate (plate.ts), a box for each study where the code would be, and the
 * caption under it. Rahul asked for it on 3 November 2026, when Case studies
 * came out of the link row under the bio, so the long reads still have a door
 * on the front page. The whole card is the link; on a phone it opens a
 * bottom sheet of the four studies instead (CaseStudiesSheet).
 *
 * The picture is the studies' own logos, the ones Ask shows beside a link to
 * them (linkIconFor in ask-rahul/linkIcons.tsx), fanned. Logos rather than the
 * studies' screens, which are 100 to 180 KB each for a 48px tile. A hand-drawn
 * book stood here first, then a 2x2 grid with the password study's icon.
 */
/* The studies whose mark is a logo (Synclo, Entytle, Pubkey). The password
   study is Entytle's and only has an icon, which looked out of place among
   the logos (Rahul, 3 November 2026), so it is left out of the picture. */
const FAN = CASE_STUDIES.flatMap((study) => {
  const mark = linkIconFor(study.href);
  return "logo" in mark ? [{ study, logo: mark.logo }] : [];
}).slice(0, 3);

/* Left, middle and right of the fan, at rest and on hover. */
const FAN_POSES = [
  "-mr-3.5 translate-y-1 -rotate-[10deg] group-hover:-translate-x-1 group-hover:-rotate-[14deg]",
  "-translate-y-1 group-hover:-translate-y-2",
  "-ml-3.5 translate-y-1 rotate-[10deg] group-hover:translate-x-1 group-hover:rotate-[14deg]",
];

/* What the phone's sheet shows for each study (CaseStudiesSheet): only these
   fields go to the browser, not the whole case-study record. */
const ROWS: CaseStudyRow[] = CASE_STUDIES.map((study) => ({
  href: study.href,
  title: study.title,
  line: [study.company, study.period, study.sector].filter(Boolean).join(" · "),
}));

export default function CaseStudiesCard() {
  return (
    <CaseStudiesSheet rows={ROWS} className="group relative block w-full min-w-0 active:scale-[1.01]">
      <PlateSurface
        top={
          /* The three studies with a logo of their own, fanned like a hand of
             app icons: the middle one on top, the outer two tilted out behind
             it, and the fan opens a little on hover. */
          <span className="flex h-full items-center justify-center" aria-hidden="true">
            {FAN.map(({ study, logo }, i) => (
              <span
                key={study.href}
                /* `intro.fall`: in the landing's entrance each logo drops in
                   from above the card's top edge, one after another. */
                className={`relative block h-12 w-12 overflow-hidden rounded-[12px] bg-[var(--bg-color)] shadow-[0_6px_14px_-6px_rgb(0_0_0/0.35)] ring-1 ring-[var(--border-color)] transition-[translate,rotate] duration-300 ease-out ${intro.fall} ${FAN_POSES[i]}`}
                style={{ zIndex: i === 1 ? 2 : 1, ...at(INTRO.cardInner + i * INTRO.innerStep) }}
              >
                <StaticImage
                  sources={[{ src: logo, width: 96 }]}
                  alt=""
                  width={48}
                  height={48}
                  data-zoom="off"
                  className="h-full w-full object-cover"
                />
              </span>
            ))}
          </span>
        }
        caption={
          <>
            <span className="block font-medium text-[var(--text-primary)]">
              Case studies
            </span>
            <span className="block text-balance">{CASE_STUDIES.length} long reads</span>
          </>
        }
      />
    </CaseStudiesSheet>
  );
}
