/**
 * React's `<ViewTransition>` and `addTransitionType` are typed only in
 * `@types/react/canary.d.ts`. Next 16's App Router ships the canary build of
 * React that has them, so the runtime has them; this line gives TypeScript the
 * same view. Do not install `react@canary` for them.
 */
/// <reference types="react/canary" />
