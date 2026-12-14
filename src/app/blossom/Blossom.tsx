"use client";
import { useEffect, useRef } from "react";
import { mountBlossomTree, type BlossomTree } from "@/components/landing/blossom-tree";

export default function Blossom() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tree = useRef<BlossomTree | null>(null);
  useEffect(() => {
    if (!canvas.current) return;
    tree.current = mountBlossomTree(canvas.current);
    // Start only when asked, without an automatic entrance.
    return () => { tree.current?.destroy(); tree.current = null; };
  }, []);
  return <div className="flex flex-col items-center gap-8">
    <canvas ref={canvas} role="img" aria-label="A pixel blossom tree" className="w-full max-w-sm" style={{ imageRendering: "pixelated", aspectRatio: "64 / 54" }} />
    <div className="flex gap-3">
      <button type="button" className="minimal-button" onClick={() => tree.current?.grow()}>Grow Blossom</button>
      <button type="button" className="minimal-button" onClick={() => tree.current?.shake()}>Shake the branches</button>
    </div>
  </div>;
}
