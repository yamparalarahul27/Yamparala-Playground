import styles from "./LoadingStatus.module.css";

/**
 * A wait that says what is happening, in words. Rahul asked on 17 October 2026
 * that any wait a visitor can see read as a short sentence ("Loading the
 * video"), not a bare spinner.
 *
 * It fades in after `delay` ms, so a wait shorter than that shows nothing and
 * a fast load never flashes. The dot pulses; with reduced motion it holds
 * still. `role="status"` makes a screen reader read the text once, politely.
 *
 * Write the text as what the site is doing right now, in plain words, with no
 * trailing ellipsis. Use `tone="dark"` over video, a dark lightbox or any dark
 * picture; the default follows the page's theme. `bare` drops the pill, for a
 * line of text in a conversation such as the Ask panel.
 */
export default function LoadingStatus({
  text,
  tone = "page",
  bare = false,
  delay = 300,
  className,
}: {
  text: string;
  tone?: "page" | "dark";
  bare?: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <span
      role="status"
      data-tone={tone}
      data-bare={bare ? "" : undefined}
      className={`${styles.status}${className ? ` ${className}` : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <i className={styles.dot} aria-hidden />
      {text}
    </span>
  );
}
