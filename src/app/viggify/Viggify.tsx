"use client";

import Showcase from "@/components/showcase/Showcase";
import { Marketplace } from "./Marketplace";

const groups = [
  [
    "Marketplace",
    [
      ["home", "Home", 1607],
      ["explore", "Explore Coaches", 1289],
      ["profile", "Coach Profile · Public", 1289],
      ["workshops", "Workshops", 1801],
      ["course", "Workshop Details", 1927],
      ["book", "Order & Payment", 1774],
    ],
  ],
  [
    "Members",
    [
      ["enroll", "Enroll As Talent", 1261],
      ["coach", "Coach Dashboard", 1289],
      ["user", "User Profile", 1289],
    ],
  ],
  [
    "Information",
    [
      ["about", "About Us", 1762],
      ["blog", "Blog", 1840],
      ["faq", "FAQ", 1762],
      ["contact", "Help & Contact", 1261],
    ],
  ],
  [
    "Wireframes",
    [
      ["landing", "Landing", 810],
      ["talent", "Talent Enrollment", 810],
      ["verify", "Enrollment Verification", 810],
      ["mail", "Profile Confirmation Mail", 810],
      ["member", "Member Profile", 810],
    ],
  ],
] as const;

const screens = groups
  .flatMap(([group, entries]) =>
    entries.map(([slug, title, height]) => ({
      group,
      slug,
      title,
      height,
      View: () => (
        <Marketplace
          slug={slug}
          title={title}
          height={height}
          wire={group === "Wireframes"}
        />
      ),
    })),
  )
  .map((screen, id) => ({ ...screen, id }));

export default function Viggify({ font }: { font: string }) {
  return (
    <Showcase
      name="Viggify"
      screens={screens}
      width={1440}
      height={1607}
      fitWidth
      className={font}
    />
  );
}
