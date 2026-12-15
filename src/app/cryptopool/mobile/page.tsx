"use client";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import { screens } from "./screens";
import styles from "../pool.module.css";
import { Regions, type Target } from "../Regions";

const home = "merchant-dashboard",
  receive = "receive-payment",
  settings = "payment-settings";
const row = (slug: string, y: number, h = 60): Target => [slug, 16, y, 343, h];
const back = (slug: string): Target => [slug, 0, 39, 75, 62];
const profile: Target[] = [
  row("profile-information", 177),
  row(settings, 303),
  row("merchant-details", 363),
  back(home),
];
const dashboard: Target[] = [
  ["profile", 0, 42, 180, 64],
  ["menu", 306, 42, 69, 64],
  row("withdraw-balance", 230),
  row(receive, 689),
  row("settlement", 355, 110),
  row(settings, 1018),
  row("merchant-details", 1080),
];
const options: Target[] = [
  ["api-button", 10, 457, 116, 94],
  ["share-link", 129, 457, 110, 94],
  ["share-qr", 243, 457, 118, 94],
];
const links: Record<string, Target[]> = {
  checkout: [row("cryptopool-selected", 590, 165)],
  "cryptopool-selected": [row("payment-gateway", 689, 73), back("checkout")],
  "payment-gateway": [
    back("cryptopool-selected"),
    row("currency-choice", 291, 236),
    row("payment-form", 637, 96),
  ],
  "payment-form": [row("currency-choice", 476, 108)],
  "currency-choice": [row("payment-qr", 385, 182)],
  "payment-qr": [
    back("payment-gateway"),
    row("payment-details", 660, 65),
    row("payment-complete", 199, 266),
  ],
  "payment-details": [
    back("payment-qr"),
    row("payment-qr", 650, 65),
    row("payment-complete", 199, 266),
  ],
  "partial-payment": [row("payment-qr", 567, 245)],
  "extra-payment": [row("payment-complete", 567, 245)],
  "payment-complete": [row(home, 518, 114)],
  "merchant-dashboard": dashboard,
  "app-dashboard": dashboard,
  menu: [
    ["merchant-dashboard", 0, 65, 90, 111],
    ["settlement", 0, 176, 90, 90],
    [receive, 0, 266, 90, 96],
    ["refund-requests", 0, 362, 90, 102],
    ["profile", 0, 528, 90, 100],
    ["checkout", 0, 628, 90, 55],
  ],
  "receive-payment": [
    back(home),
    row("api-button", 161, 75),
    row("invoice", 257, 80),
    row("share-link", 354, 85),
    row(settings, 456),
  ],
  invoice: [row("link-sent", 354, 82), ...options],
  "api-button": [row("checkout", 185, 149), ...options],
  "share-link": [row("link-sent", 80, 165)],
  "link-sent": [row(home, 503, 113)],
  "refund-requests": [back("merchant-details")],
  settlement: [back("merchant-details"), row("withdraw-flow", 311, 70)],
  profile,
  "profile-information": [
    back("profile"),
    row("profile", 175),
    row(settings, 490),
    row("merchant-details", 550),
  ],
  "merchant-details": [
    ...profile,
    row("refund-requests", 426, 49),
    row("settlement", 476, 49),
  ],
  "payment-settings": [
    back("profile"),
    row("profile-information", 177),
    row("profile", 300),
    row("api-settings", 353, 49),
    row("link-settings", 404, 49),
    row("invoice-settings", 456, 49),
    row("share-qr", 507, 49),
  ],
  "api-settings": [row("api-button", 317, 76)],
  "link-settings": [row("share-link", 358, 85)],
  "invoice-settings": [row("link-sent", 357, 70)],
  "share-qr": [row("share-link", 447, 71)],
  "withdraw-flow": [row("choose-currency", 0, 812)],
  "choose-currency": [
    back("settlement"),
    row("withdraw-funds", 216, 260),
    row("withdraw-funds", 639, 91),
  ],
  "withdraw-funds": [
    back("choose-currency"),
    row("withdrawal-complete", 640, 103),
  ],
  "withdrawal-complete": [row(home, 499, 111)],
  "withdraw-balance": [
    row("transaction-fees", 121, 40),
    row("choose-currency", 244, 50),
    row("withdrawal-sent", 429, 65),
  ],
  "transaction-fees": [["withdraw-balance", 0, 0, 293, 158]],
  "withdrawal-sent": [row(home, 499, 111)],
};
const backgrounds: Record<string, string> = {
  menu: home,
  "share-link": receive,
  invoice: receive,
  "api-button": receive,
  "api-settings": settings,
  "link-settings": settings,
  "invoice-settings": settings,
  "share-qr": settings,
  "withdraw-balance": "app-dashboard",
  "transaction-fees": "withdraw-balance",
};
function Frame({ slug }: { slug: string }) {
  const { View, width, height } = screens.find((s) => s.slug === slug)!;
  const base = backgrounds[slug];
  const panel =
    slug === "menu"
      ? { left: 0, top: 62, transform: "none" }
      : slug === "transaction-fees"
        ? { bottom: 245 }
        : {};
  return (
    <div
      className={styles.frame}
      style={{ width: 375, height: base ? 812 : height }}
    >
      {base && (
        <>
          <Frame slug={base} />
          <a className={styles.dim} aria-label="Dismiss" href={"#" + base} />
        </>
      )}
      <div
        className={base ? styles.overlay : undefined}
        style={{ width, height, ...panel }}
      >
        <View />
        <Regions screens={screens} targets={links[slug] ?? []} />
        {base && slug !== "menu" && (
          <a
            className={styles.link}
            aria-label="Close"
            href={"#" + base}
            style={{ top: 0, right: 0, width: 54, height: 58 }}
          />
        )}
      </div>
    </div>
  );
}
export default function Mobile() {
  return (
    <MobileShowcase
      name="CryptoPool"
      screens={screens}
      desktopHref="/cryptopool"
      localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST}
      render={(index) => <Frame slug={screens[index].slug} />}
    />
  );
}
