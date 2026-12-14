import RevealSection from "./RevealSection";
import styles from "./Signature.module.css";

/**
 * The handwritten signature that closes the home page. It writes itself on,
 * left to right, the first time it comes into view (Rahul, 17 November 2026):
 * the same stroke as the signature under an Ask answer (`ask-sign` in
 * globals.css), a little slower for a larger mark.
 *
 * On a phone it then steps a little to the left, "Let’s chat" writes itself
 * on beside it in the same hand, and an arrow draws down to the WhatsApp
 * button in the dock (Rahul, 17 November 2026). It fills the empty space
 * above the dock and points at the one thing to do there. Decorative: the
 * button has its own label.
 */
export default function Signature() {
  return (
    <RevealSection as="footer" className={`relative mt-16 flex justify-center sm:mt-20 ${styles.footer}`}>
      <span
        role="img"
        aria-label="Yamparala Rahul’s handwritten signature"
        className={`block h-[61px] w-40 bg-[var(--text-primary)] ${styles.signature}`}
        style={{ maskImage: 'url("/signature.svg")', maskSize: "contain", maskPosition: "center", maskRepeat: "no-repeat" }}
      />
      <span className={styles.chatWords} aria-hidden>
        Let’s chat
      </span>
      <svg className={styles.chatArrow} viewBox="0 0 60 155" preserveAspectRatio="xMidYMax meet" fill="none" aria-hidden>
        <path className={styles.arrowLine} pathLength={1} d="M42 2C50 38 30 70 26 100C22 126 18 138 18 151" />
        <path className={styles.arrowHead} pathLength={1} d="M12 142L18 152L24 142" />
      </svg>
    </RevealSection>
  );
}
