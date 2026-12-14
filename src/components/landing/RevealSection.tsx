"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A <section> that marks itself `data-in` the first time it comes into view,
 * so its CSS can play an entrance (Rahul, 4 November 2026). Every page load
 * plays it again; scrolling back up on the same load does not, so it stays an
 * entrance and never flickers.
 *
 * The home page's lower sections use it, "What I shipped" and Experiments,
 * with the same vocabulary as the entrance at the top of the page: a fade from
 * a light blur, a pop from the centre, a rise. Each section's module holds its
 * own motion, keyed on `[data-in]`. Until then the parts that will move are
 * hidden, but only when scripts run and motion is allowed, so without either
 * the section is simply there.
 *
 * It fires a little before the section is fully up, when its top passes 85%
 * of the screen, so the motion is seen rather than finished off-screen.
 *
 * Parts of a tall section can come in on their own: any descendant marked
 * `data-reveal` gets its own `data-in` when its own top passes that line
 * (17 November 2026). Experiments uses it for the AI card, the channel and
 * the tiles, which sat below the screen when the section's top arrived, so
 * their motion played out unseen. `as` renders another landmark in place of
 * the <section>, such as the home page's <footer>.
 */
export default function RevealSection({
  as: Tag = "section",
  className,
  children,
  ...rest
}: {
  as?: "section" | "footer";
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = [el, ...el.querySelectorAll<HTMLElement>("[data-reveal]")];
    if (!("IntersectionObserver" in window)) {
      for (const target of targets) target.setAttribute("data-in", "");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    for (const target of targets) observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
