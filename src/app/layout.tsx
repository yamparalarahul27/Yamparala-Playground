import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import ImageFallbackProvider from "../components/ImageFallbackProvider";
import ImageZoomProvider from "../components/ImageZoomProvider";
import NavigationHistoryProbe from "../components/NavigationHistoryProbe";
import OutboundConfirmGuard from "../components/OutboundConfirmGuard";
import AskRahul from "../components/ask-rahul/AskRahul";
import Settings from "../components/Settings";
import { MinimalNavigation } from "@/components/minimal/MinimalNavigation";
import TitleAnimator from "../components/TitleAnimator";
import UiSoundProvider from "../components/UiSoundProvider";
import { HOME_CARD_ALT, HOME_CARD_URL } from "../lib/og";
import { VISITOR_PATH_SCRIPT } from "../lib/visitor-path";
import "./globals.css";

/*
 * The Playground's root layout: the portfolio's (hirahul.xyz) with what these
 * pieces need and nothing they do not. Same fonts, theme script and site-wide
 * providers, so a piece looks and behaves here as it did on the portfolio.
 * Left out: translations, the Person structured data, the llms.txt links and
 * the portfolio's dev-only tools.
 */

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/* Handwriting, for the arc names on the previous homepage's experience stamps.
   `display: swap` so a slow fetch never blocks the text from being readable. */
const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://exp.hirahul.xyz";
const description =
  "Interaction pieces I am trying out, each one you can try, with where it stands: parked, exploring or shipped.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "128x128" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  title: "Playground · Yamparala Rahul",
  description,
  openGraph: {
    title: "Playground · Yamparala Rahul",
    description,
    siteName: "Yamparala Rahul",
    locale: "en_US",
    type: "website",
    images: [{ url: HOME_CARD_URL, width: 1200, height: 630, alt: HOME_CARD_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Playground · Yamparala Rahul",
    description,
    creator: "@yamparalarahul",
    images: [{ url: HOME_CARD_URL, alt: HOME_CARD_ALT }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#F8F9FA" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var preferenceKey="theme-preference";var legacyKey="theme";var colors={day:"#F8F9FA",night:"#050505"};function normalize(v){if(v==="auto"||v==="day"||v==="night")return v;if(v==="light"||v==="afternoon")return"day";if(v==="dark"||v==="evening")return"night";return"auto"}function autoTheme(){var h=new Date().getHours();return h>=5&&h<16?"day":"night"}var stored=localStorage.getItem(preferenceKey);var preference=normalize(stored||localStorage.getItem(legacyKey));if(stored!==preference)localStorage.setItem(preferenceKey,preference);var theme=preference==="auto"?autoTheme():preference;document.documentElement.setAttribute("data-theme",theme);document.documentElement.style.colorScheme=theme==="night"?"dark":"light";var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",colors[theme]||colors.day)})()`,
          }}
        />
        {/* Who is visiting, set before first paint like the theme, so the
            previous homepage never rearranges after load (src/lib/visitor-path.ts). */}
        <script dangerouslySetInnerHTML={{ __html: VISITOR_PATH_SCRIPT }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} antialiased`}
      >
        <TitleAnimator />
        <UiSoundProvider />
        <ImageZoomProvider />
        <ImageFallbackProvider />
        <NavigationHistoryProbe />
        <OutboundConfirmGuard />
        <MinimalNavigation>
          {children}
          <Settings />
        </MinimalNavigation>
        <AskRahul />
      </body>
    </html>
  );
}
