/**
 * The landing's entrance, in the order Rahul set on 4 November 2026:
 *
 * 1. the headshot and name fade in;
 * 2. "Based in India, with 6 years of experience." fades in;
 * 3. Bangalore unfolds, and the experience phrase glides onto the next row;
 * 4. the stamps slide in, two from the left and two from the right;
 * 5. the bio's words fade in, then its logos grow from their centres;
 * 6. the links fade in;
 * 7. the three cards come in together, then what is inside them: the case
 *    studies' logos and the resumes fall in from above, and the QR assembles;
 * 8. the dock rises in: the Ask button, the theme pill, the settings button.
 *
 * Each value is when that part starts, in ms after the page first paints.
 * The project cards and the Experiments row rise on scroll instead, so they
 * are not here. The styles are in LandingIntro.module.css; under reduced
 * motion none of them run and the page is simply there.
 */
export const INTRO = {
  headshot: 0,
  line: 120,
  city: 450,
  stamps: 750,
  /** Added to the two inner stamps, so the outer pair leads. */
  stampStep: 80,
  bio: 1150,
  logos: 1400,
  /** Between one logo and the next. */
  logoStep: 70,
  links: 1650,
  cards: 1800,
  cardInner: 2100,
  /** Between one falling item and the next, inside a card. */
  innerStep: 90,
  dock: 2300,
  /** Between one dock control and the next, left to right. */
  dockStep: 80,
} as const;

/** An element's turn, as an inline style. */
export const at = (ms: number) => ({ animationDelay: `${ms}ms` });
