import localFont from "next/font/local";

/* The interactive version's own type, loaded only by this route.

   Allo (Josh Puckett, SIL Open Font License, allo.joshpuckett.me) sets
   everything that is not a handwritten note: headings, body, labels and
   numbers. Rahul picked it on 23 November 2026, and on 24 November it took
   over the labels and numbers from DM Mono too, which this page no longer
   loads. It is variable in weight (100 to 900), roundness (ROND 0 to 100) and
   optical size, and its optical size follows the font size by itself, so
   headlines get its display cut with no extra work. It has tabular figures
   (tnum), which the reaction counts use so they do not jump.
   The display words (the name, FEATURED WORKS, LET'S TALK, CONTACT) are its
   Black, fully round. The licence sits beside the file, in allo/OFL.txt.

   This is the full variable file, 448 KB, because the roundness axis is in
   play. Trimming it to Latin would roughly quarter that; do it once the
   design settles. */
export const allo = localFont({
  src: "./allo/AlloVariable.woff2",
  weight: "100 900",
  variable: "--f-sans",
  display: "swap",
});

/* The handwritten notes ("Hey there! I am..", the photo captions, the
   asides) are in Rahul's own handwriting, My Hand (myhand/README.md), since
   24 November 2026; Just Me Again Down Here set them before. His cursor
   writes "Hey there! I am.." in the hero's intro. */
export const hand = localFont({
  src: "./myhand/MyHand-Regular.woff2",
  weight: "400",
  variable: "--f-hand",
  display: "swap",
});
