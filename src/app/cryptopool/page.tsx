"use client";
import Showcase from "@/components/showcase/Showcase";
import { screens } from "./desktop/screens";
import { Regions, type Target } from "./Regions";
import styles from "./pool.module.css";

const nav: Target[] = [
  ["dashboard", 8, 110, 194, 54],
  ["asset-overview", 8, 190, 194, 54],
  ["reports", 8, 267, 194, 54],
  ["profile", 8, 346, 194, 54],
  ["login", 5, 879, 190, 72],
  ["profile", 1260, 0, 180, 70],
];
const targets: Record<string, Target[]> = {
  login: [["dashboard", 508, 580, 435, 47]],
  dashboard: [
    ["wallets", 240, 281, 366, 60],
    ["wallets", 510, 182, 100, 95],
  ],
  "asset-overview": [["wallets", 240, 159, 1156, 105]],
  wallets: [
    ["dashboard", 1226, 256, 56, 56],
    ...Array.from({ length: 4 }, (_, i): Target[] => [
      ["choose-asset", 977, 407 + i * 66, 137, 49],
      ["deposit", 1119, 407 + i * 66, 141, 49],
    ]).flat(),
  ],
  deposit: [["deposit-complete", 678, 674, 310, 51]],
  "deposit-complete": [["dashboard", 706, 636, 245, 65]],
  "choose-asset": [
    ["wallets", 945, 312, 53, 57],
    ["withdraw-funds", 677, 394, 307, 238],
  ],
  "withdraw-funds": [
    ["choose-asset", 1080, 225, 56, 55],
    ["authorize-transfer", 518, 656, 637, 56],
  ],
  "authorize-transfer": [
    ["withdraw-funds", 880, 164, 60, 60],
    ["two-factor-verification", 520, 536, 400, 239],
  ],
  "two-factor-verification": [
    ["authorize-transfer", 880, 97, 60, 60],
    ["withdrawal-complete", 521, 708, 399, 60],
  ],
  "withdrawal-complete": [["dashboard", 595, 624, 250, 65]],
};
const views = screens.map(({ View, ...screen }) => ({
  ...screen,
  View: () => (
    <div
      className={styles.frame}
      style={{ width: screen.width, height: screen.height }}
    >
      <View />
      <Regions
        screens={screens}
        targets={[
          ...(screen.slug === "login"
            ? []
            : nav.map(([to, x, y, w, h]): Target => [
                to,
                x,
                to === "login" ? screen.height - 75 : y,
                w,
                h,
              ])),
          ...(targets[screen.slug] ?? []),
        ]}
      />
    </div>
  ),
}));

export default function CryptoPool() {
  return (
    <Showcase
      name="CryptoPool"
      screens={views}
      height={960}
      width={1440}
      mobileHref="/cryptopool/mobile"
    />
  );
}
