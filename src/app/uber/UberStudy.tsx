"use client";

import { useEffect } from "react";
import MobileShowcase from "@/components/showcase/MobileShowcase";
import { screens } from "./screens";
import styles from "./study.module.css";

// Destinations use the original 390px artboard coordinates. No live account,
// location, card or ride data is requested by this interface study.
type Target = [string, number, number, number, number];
const row = (slug: string, y: number, h = 70): Target => [slug, 12, y, 366, h];
const back = (slug: string): Target => [slug, 0, 32, 82, 78];
const next = (slug: string): Target => row(slug, 726, 111);
const whole = (slug: string): Target => [slug, 0, 0, 390, 844];
const signup = (prev: string, to: string): Target[] => [
  [prev, 10, 736, 90, 90],
  [to, 228, 736, 150, 90],
];
const home = "home",
  where = "where-to",
  ride = "choose-a-ride",
  pickup = "confirm-pickup",
  panel = "side-panel";
const mapBar: Target[] = [back(panel), ["today", 105, 40, 180, 85]];
const paths: Record<string, Target[]> = {
  "rider-splash": [whole("get-started")],
  "get-started": [next("mobile-number")],
  "mobile-number": [
    row("verification-code", 149, 85),
    ["get-started", 10, 525, 72, 100],
  ],
  "verification-code": signup("mobile-number", "loading"),
  loading: [whole("enter-email")],
  "enter-email": signup("verification-code", "name"),
  name: signup("enter-email", "terms"),
  terms: signup("name", "payment"),
  payment: [
    ["trip-updates", 265, 32, 125, 76],
    row("trip-updates", 210, 201),
    row("add-card", 412, 85),
  ],
  "add-card": [back("payment"), row("trip-updates", 420, 116)],
  "trip-updates": [next("welcome")],
  welcome: [whole(home)],
  home: [
    row(where, 445, 65),
    row("choose-a-place", 519, 67),
    row(ride, 590, 344),
    [where, 16, 206, 94, 121],
    ["driver-profile", 264, 953, 126, 98],
    ["trip-confirmed", 128, 953, 132, 98],
  ],
  "choose-a-place": [back(home), row("enter-address", 105, 88)],
  "enter-address": [
    back("choose-a-place"),
    row("address-results", 103, 90),
    ["address-results", 294, 694, 96, 104],
  ],
  "address-results": [back("enter-address"), row("save-place", 103, 448)],
  "save-place": [back("address-results"), row("saved-places", 394, 90)],
  "saved-places": [
    back(home),
    row(where, 108, 58),
    row("enter-address", 166, 76),
  ],
  "where-to": [
    back(home),
    ["switch-rider", 111, 28, 189, 66],
    row("saved-places", 192, 64),
    row(ride, 258, 251),
    ["choose-a-ride", 280, 675, 108, 118],
  ],
  "choose-a-ride": [
    back(where),
    row("ride-options", 276, 396),
    row("payment", 682, 62),
    [pickup, 10, 748, 302, 84],
    ["see-routes", 316, 748, 72, 84],
  ],
  "ride-options": [
    row(ride, 36, 638),
    row("payment", 685, 59),
    [pickup, 10, 745, 302, 85],
    ["see-routes", 316, 745, 72, 85],
  ],
  "see-routes": [back(ride), row(pickup, 499, 183), next(ride)],
  "confirm-pickup": [back(ride), row(where, 666, 58), next("finding-a-driver")],
  "finding-a-driver": [whole("driver-matched")],
  "driver-matched": [whole("trip-overview")],
  "trip-overview": [
    row("trip-confirmed", 74, 374),
    row("payment", 450, 83),
    row("switch-rider", 538, 98),
    row(home, 645, 83),
  ],
  "trip-confirmed": [
    [home, 0, 0, 390, 696],
    row("driver-profile", 650, 186),
    row("trip-overview", 846, 177),
    row("payment", 1320, 92),
    row(home, 1520, 106),
  ],
  "driver-profile": [back(home), ["edit-profile", 306, 25, 84, 95]],
  "switch-rider": [
    back(where),
    row(where, 87, 55),
    row("request-for-others", 146, 85),
    [where, 0, 257, 390, 587],
  ],
  "request-for-others": [back(where), row("choose-a-rider", 680, 100)],
  "choose-a-rider": [
    back("switch-rider"),
    ["new-rider", 300, 28, 90, 64],
    row(where, 161, 670),
  ],
  "new-rider": [back("choose-a-rider"), next("choose-a-rider")],
  "driver-splash": [whole("driver-phone")],
  "driver-phone": [
    row("earn-with-uber", 146, 84),
    ["driver-splash", 10, 514, 76, 115],
  ],
  "earn-with-uber": [next("vehicle")],
  vehicle: [row("language", 211, 621)],
  language: [next("driver-welcome")],
  "driver-welcome": [row("licence", 160, 688)],
  licence: [next("go")],
  go: [...mapBar, ["go-live", 135, 643, 120, 113], row("go-offline", 772)],
  "go-live": [
    ...mapBar,
    row("trip-radar", 184, 374),
    row("go-offline", 559, 285),
  ],
  "go-offline": [back("go-live"), row("go", 678, 166)],
  today: [row("earnings", 24, 298), row("go", 322, 520)],
  earnings: [back(panel), row("wallet", 428, 262)],
  wallet: [back(panel), row("earnings", 170, 162)],
  "side-panel": [
    ["edit-profile", 0, 26, 298, 100],
    ["earnings", 0, 294, 296, 73],
    ["wallet", 0, 425, 296, 73],
    ["edit-profile", 0, 498, 296, 77],
    ["go", 311, 0, 79, 844],
  ],
  "edit-profile": [back(panel), ["driver-welcome", 295, 34, 94, 89]],
  "trip-radar": [back("go-live"), row("ride-offer", 109, 367)],
  "ride-offer": [row("start-ride", 523, 321), back("trip-radar")],
  "start-ride": [row("rider-options", 663, 83), next("complete-ride")],
  "complete-ride": [row("rider-options", 663, 83), next("rate-rider")],
  "rider-options": [back("complete-ride")],
  "rate-rider": [next("go")],
};

function Frame({ index }: { index: number }) {
  const { slug, View, height } = screens[index];
  useEffect(() => {
    if (slug !== "rider-splash" || location.hash) return;
    const timer = setTimeout(() => location.replace("#get-started"), 1700);
    return () => clearTimeout(timer);
  }, [slug]);
  return (
    <div className={styles.frame} style={{ height }}>
      <View />
      {paths[slug].map(([to, left, top, width, h], i) => (
        <a
          key={i}
          className={styles.target}
          style={{ left, top, width, height: h }}
          aria-label={screens.find((s) => s.slug === to)?.title}
          href={"#" + to}
        />
      ))}
    </div>
  );
}
export default function UberStudy({ localAddress }: { localAddress?: string }) {
  return (
    <MobileShowcase
      name="Uber · UI study"
      switchFlow={(s) =>
        s.group.startsWith("Driver")
          ? { slug: "rider-splash", label: "Rider" }
          : { slug: "driver-splash", label: "Driver" }
      }
      screens={screens}
      backHref="/design-studies"
      localAddress={localAddress}
      render={(index) => <Frame index={index} />}
    />
  );
}
