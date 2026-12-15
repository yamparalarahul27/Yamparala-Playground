"use client";

import MobileShowcase from "@/components/showcase/MobileShowcase";
import Profile from "./Profile";
import Learner from "./Learner";
import Membership from "./Membership";
import Settings from "./Settings";
import styles from "./embark.module.css";

const screens = [
  { id: 36224, slug: "profile", title: "Profile", View: Profile, height: 1617 },
  {
    id: 36013,
    slug: "membership",
    title: "Pro Membership",
    View: Membership,
    height: 2061,
  },
  {
    id: 36802,
    slug: "learner",
    title: "Learner Selection",
    View: Learner,
    height: 812,
  },
  {
    id: 36847,
    slug: "settings",
    title: "Settings",
    View: Settings,
    height: 812,
  },
].map((s) => ({ ...s, group: "Embark" }));

type Target = [destination: string, x: number, y: number, w: number, h: number];
const links: Record<string, Target[]> = {
  profile: [
    ["settings", 308, 62, 60, 62],
    ["membership", 24, 512, 328, 66],
    ["learner", 22, 1418, 331, 65],
    ["learner", 121, 1515, 128, 77],
  ],
  membership: [["profile", 321, 55, 54, 62]],
  learner: [
    ["profile", 320, 56, 55, 58],
    ["profile", 22, 695, 331, 72],
  ],
  settings: [
    ["profile", 10, 58, 55, 58],
    ["membership", 15, 163, 345, 53],
    ["learner", 15, 663, 345, 54],
    ["profile", 249, 720, 120, 67],
    ["learner", 122, 720, 120, 67],
  ],
};
export default function Embark({ localAddress }: { localAddress?: string }) {
  return (
    <MobileShowcase
      name="Embark"
      screens={screens}
      localAddress={localAddress}
      render={(index) => {
        const { slug, View, height } = screens[index];
        return (
          <div className={styles.screen} style={{ height }}>
            <View />
            {links[slug].map(([to, left, top, width, h]) => (
              <a
                key={top + to}
                className={styles.link}
                style={{ left, top, width, height: h }}
                href={"#" + to}
                aria-label={screens.find((s) => s.slug === to)?.title}
              />
            ))}
          </div>
        );
      }}
    />
  );
}
