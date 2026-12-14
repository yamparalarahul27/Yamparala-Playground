/* eslint-disable @next/next/no-img-element -- the point of this component is to skip next/image's optimizer */
import type { ImgHTMLAttributes } from "react";

type StaticImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "width" | "height" | "alt"> & {
  /** Required: "" for a decorative image. */
  alt: string;
  /** Files that already exist in public/, smallest first, each with its real
   *  pixel width. The first is the fallback `src`. List the full-size file
   *  last: the browser takes the smallest one that fills the slot, and the
   *  image zoom overlay opens the largest. */
  sources: readonly { src: string; width: number }[];
  /** Intrinsic size, so the layout reserves the right ratio before load. */
  width: number;
  height: number;
  /** Load at once and at high priority, for an image in the first screen. */
  priority?: boolean;
};

/**
 * A plain <img> for a picture in public/ that already exists at the sizes a
 * page needs, so the browser fetches it as a static file.
 *
 * Why not next/image: each next/image request goes to /_next/image, which runs
 * the Cloudflare Worker to resize it. On the landing that was six Worker
 * requests a visit at 9 to 18 ms of CPU each, against the free plan's 10 ms
 * (measured with `wrangler tail`, 20 October 2026). A static file skips the
 * Worker entirely. The cost is that the sizes are made once, ahead of time
 * (see docs/patterns/asset-hosting.md), instead of on request.
 */
export default function StaticImage({ sources, alt, priority, loading, decoding = "async", ...rest }: StaticImageProps) {
  const srcSet =
    sources.length > 1 ? sources.map(({ src, width }) => `${encodeURI(src)} ${width}w`).join(", ") : undefined;

  return (
    <img
      src={encodeURI(sources[0].src)}
      alt={alt}
      srcSet={srcSet}
      loading={priority ? "eager" : (loading ?? "lazy")}
      fetchPriority={priority ? "high" : undefined}
      decoding={decoding}
      {...rest}
    />
  );
}
