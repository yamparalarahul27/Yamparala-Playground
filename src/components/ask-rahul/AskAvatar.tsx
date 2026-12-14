"use client";

import { usePathname } from "next/navigation";

/**
 * The lead mark on every entry point to Ask Rahul: the top pill, the landing
 * bar and its minimised button.
 *
 * On the landing and on /met it is a 👋. The landing's bio already opens with
 * Rahul's face, and /met's badge carries it, so a second face in the pill
 * repeats it, and a wave says hello. Every other route shows the face: a
 * person wrote every answer in the panel, and a face says that before the
 * first one shows. The face replaced the wave on every route in October 2026,
 * and the wave came back to the landing the next day; /met followed on Rahul's
 * review, which counted three of his faces on screen at once.
 *
 * `ask-avatar.webp` is a 72px face crop of `public/headshot.png` (about 1 KB),
 * so a pill on every route does not pull the 500 KB original. Decorative: the
 * button beside it carries the label.
 */
/** Routes where Rahul's face is already on screen, so the pill waves instead. */
const WAVE_ROUTES = ["/", "/met"];

export default function AskAvatar() {
  const pathname = usePathname();

  if (WAVE_ROUTES.includes(pathname)) {
    return (
      <span aria-hidden="true" className="ask-wave text-[15px] leading-none">
        👋
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/ask-avatar.webp"
      alt=""
      width={18}
      height={18}
      decoding="async"
      draggable={false}
      data-zoom="off"
      className="ask-avatar h-[18px] w-[18px] shrink-0 rounded-full object-cover"
    />
  );
}
