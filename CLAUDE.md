# Yamparala Playground: repo context

This repo is the Playground: the interaction pieces Rahul is trying out, served at exp.hirahul.xyz. They moved out of his portfolio (the private `Yamparala-Portfolio` repo, hirahul.xyz) on 14 December 2026. The README lists the pieces and how this site relates to the portfolio. Read it first.

This repo is **public**. Write nothing here that should not be.

## Rules carried over from the portfolio

- **Never name Rahul's employer's product.** It is being white-labelled: say "Trading" or "the trading exchange", blur the name in screenshots, and keep only the [C] mark. This covers code, comments, alt text and file names.
- **Describe the employer's work as "a financial product"**, not by its asset class or as an exchange. Rahul's own title stays "Senior Product Designer for fintech products".
- **No gated work.** Images under `/portfolio/Equicom/` sit behind the portfolio's NDA gate and are not in this repo; `next.config.ts` sends those paths to the portfolio. Do not add them, or anything else that is gated there.
- **Add a piece only when it works.** A broken demo costs more than it shows. Every line in `src/lib/experiments.ts` comes from the piece's own notes in the code; add no claim the code does not back.
- **The Playground runs nothing inline.** Each piece shows a still (480 by 360, in `public/portfolio/Experiments/`), and a click opens it. Live previews in their boxes slowed the page, so do not embed them again.
- **Visitors see "Playground"**; the code says "experiments".
- **Mello is John Phamous's dog.** His playground credits John; keep the credit. Do not mount the follower on any other page without asking. His art (the sprites, John's picture and the still `mello-480.webp`) has no licence on record, so it is not in this public repo: it loads from www.hirahul.xyz (`src/lib/mello-assets.ts`). Do not copy it into `public/` unless Rahul says John agreed.
- **Parked, not dead:** `src/components/landing/FingerCursor.tsx` (the finger cursor, waiting for polish) and `src/components/landing/VisitorPathToggle.tsx` (the visitor path's toggle) are mounted nowhere on purpose. Do not delete them as unused.

## How this site works

- `src/proxy.ts` sends every path that is not a page here to hirahul.xyz. When you add a page, add its path to `PAGES`.
- The components and data in `src/components` and `src/lib` are copies of the portfolio's as of 14 December 2026. They do not update with it. The previous homepage is meant to stay as it was.
- The interactive version is a demo here: the postcard is not posted and typed Ask Rahul questions get a demo reply. Say so when you add anything that needs the portfolio's APIs.
