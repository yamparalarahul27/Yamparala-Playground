import type { Metadata } from "next";
import ProjectGrid from "@/components/ProjectGrid";
import { ogImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Playground · Yamparala Rahul",
  description: "Explore Yamparala Rahul’s designs and interactive experiments.",
  alternates: { canonical: "/" },
  ...ogImage({ title: "Playground", subtitle: "Designs and interactive experiments", category: "Playground" }),
};

export default function ExperimentsPage() {
  return <ProjectGrid />;
}
