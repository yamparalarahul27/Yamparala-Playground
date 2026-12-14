import type { Metadata } from "next";
import Link from "next/link";
import Blossom from "./Blossom";
import { ogImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Blossom · Yamparala Rahul",
  description: "A pixel blossom tree, inspired by Bangalore’s pink trumpet trees. Grow it and shake the branches.",
  ...ogImage({ title: "Blossom", subtitle: "A pixel tree inspired by Bangalore’s pink trumpet trees.", category: "Playground" }),
};
export default function BlossomPage() {
  return <main className="mx-auto max-w-xl px-5 pt-16 pb-28 text-[var(--text-primary)]">
    <Link href="/#blossom" className="minimal-more">Back to Playground</Link>
    <h1 className="mt-8 text-5xl font-light">Blossom</h1>
    <p className="my-6 text-[var(--text-secondary)]">A little bit of Bangalore. Grow the tree, then shake its branches.</p>
    <Blossom />
  </main>;
}
