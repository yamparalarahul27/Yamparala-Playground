import type { NextConfig } from "next";

/**
 * Old addresses. The pieces lived under /experiments on the portfolio, and
 * the previous homepage at /h2; a link that kept the old path still lands on
 * the piece here. Gated Equicom images are not in this repo: they stay behind
 * the portfolio's NDA gate.
 */
const nextConfig: NextConfig = {
  /* Mello's art is John Phamous's and stays on the portfolio, out of this
     public repo (src/lib/mello-assets.ts). next/image may fetch it there. */
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.hirahul.xyz", pathname: "/sprites/**" },
      { protocol: "https", hostname: "www.hirahul.xyz", pathname: "/credits/**" },
    ],
  },
  async redirects() {
    return [
      { source: "/experiments", destination: "/", permanent: true },
      { source: "/experiments/:slug", destination: "/:slug", permanent: true },
      { source: "/h2", destination: "/previous-homepage", permanent: true },
      {
        source: "/:dir(sprites|credits)/:path*",
        destination: "https://www.hirahul.xyz/:dir/:path*",
        permanent: false,
      },
      {
        source: "/portfolio/Equicom/:path*",
        destination: "https://www.hirahul.xyz/portfolio/Equicom/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
