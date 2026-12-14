/**
 * Products the site names by their app icon, since people know them by it and
 * they have no one-colour mark that reads at 16px (Rahul, 21 November 2026:
 * Trade Lab is "the baby of Binance, Wealthsimple and Clash of Clans", and
 * YamDrive's bike is a Royal Enfield). Wealthsimple's, Clash of Clans' and
 * Royal Enfield's (the Royal Enfield App's, by Eicher Motors) are each app's
 * 128px App Store icon, made 64px WebP; Binance's was already here.
 *
 * Its own small module, so /trade-lab can use it without pulling the home
 * page's showcase data into its server bundle (CLAUDE.md: keep big data out
 * of shared code). project-showcase.ts re-exports it.
 */
export const NAMED_APP_ICONS: Record<string, { src: string; label: string }> = {
  binance: { src: "/logos/binance.webp", label: "Binance" },
  wealthsimple: { src: "/logos/wealthsimple.webp", label: "Wealthsimple" },
  clashOfClans: { src: "/logos/clash-of-clans.webp", label: "Clash of Clans" },
  royalEnfield: { src: "/logos/royal-enfield.webp", label: "Royal Enfield" },
};
