import type { Metadata } from "next";
import BackLink from "@/components/BackLink";
import DogFollowerClient from "@/components/DogFollower/DogFollowerClient";
import { ogImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Mello's playground · Yamparala Rahul",
  description: "John Phamous's pixel dog, with Rahul's ball, food and kennel interactions. An archived experiment to play with.",
  alternates: { canonical: "/mello" },
  ...ogImage({ title: "Mello's playground", subtitle: "Throw his ball, feed him, send him home.", category: "Playground" }),
};

export default function MelloExperiment() {
  return (
    <main className="min-h-screen px-4 pt-4 text-[var(--text-primary)] sm:px-6 sm:pt-5 lg:px-8">
      <BackLink href="/#mello" label="Playground" />
      <h1 className="sr-only">Mello&apos;s playground</h1>
      <DogFollowerClient mode="play" dockPlacement="centre" />
    </main>
  );
}
