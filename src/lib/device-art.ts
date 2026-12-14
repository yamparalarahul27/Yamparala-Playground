/**
 * Real device art for the "What I shipped" covers (Rahul, 4 November 2026:
 * official device images, not devices drawn in code). Each is the maker's
 * own render with a transparent screen; a screen picture goes under it, at
 * `screen`, in the art's own pixels.
 *
 * - pixel-9a: Google's Pixel 9a device art, from Android Studio's emulator
 *   skins (sdk/skins/pixel_9a/back.webp, 1224 x 2570, screen 1080 x 2424 at
 *   69, 73, radius 87), halved. The local SDK has no Pixel 10a art; the 10a's
 *   front matches the 9a's, and its screen is the same 1080 x 2424 as the
 *   clip Rahul recorded on his 10a.
 * - apple-watch-s11, ipad-pro-11, iphone-17-pro, imac-24: Apple's own
 *   product bezels, from Apple Design Resources (the Watch Series 11, iPad
 *   Pro (M5), iPhone 17 and iMac (M4) files, downloaded 4 November 2026;
 *   Rahul accepted Apple's licence). The Watch is the 46 mm Titanium Natural
 *   on a Stone Gray Sport Band, the iPad the 11-inch Space Black in
 *   landscape, the iPhone the 17 Pro in Silver, the iMac the 24-inch in
 *   Silver.
 *
 * Trade Lab uses a 12.9-inch iPad preview alongside its Pixel capture,
 * at Rahul's request on 14 November 2026. Its A12X–M2 frame comes from
 * Meta's device frames via jamesjingyi/mockup-device-frames; the source
 * PNG and source URL are archived in portfolio-originals.
 */
export type DeviceArtKey = "pixel-10a" | "ipad-pro-12-9" | "pixel-9a" | "apple-watch-s11" | "ipad-pro-11" | "iphone-17-pro" | "imac-24";

export type DeviceArt = {
  src: string;
  width: number;
  height: number;
  /** The screen's box in the art's pixels, and its corner radius. */
  screen: { x: number; y: number; width: number; height: number; radius: number };
};

export const DEVICE_ART: Record<DeviceArtKey, DeviceArt> = {
  // Pixel 10a uses the same display geometry as the 9a. Google's 9a
  // emulator bezel remains the stand-in. Layout scales its width relative
  // to the tablet using the 10a's 73mm width (Google Store specs), while
  // retaining the bezel image's own aspect ratio for exact screen alignment.
  "pixel-10a": {
    src: "/portfolio/Devices/pixel-9a-frame.webp",
    width: 612,
    height: 1285,
    screen: { x: 34.5, y: 36.5, width: 540, height: 1212, radius: 43.5 },
  },
  "pixel-9a": {
    src: "/portfolio/Devices/pixel-9a-frame.webp",
    width: 612,
    height: 1285,
    screen: { x: 34.5, y: 36.5, width: 540, height: 1212, radius: 43.5 },
  },
  "apple-watch-s11": {
    src: "/portfolio/Devices/apple-watch-s11-46-natural-stone.webp",
    width: 520,
    height: 817,
    screen: { x: 66.9, y: 178.3, width: 386.3, height: 460.6, radius: 64 },
  },
  // 12.9-inch A12X–M2 bezel from Meta's device frames, via
  // jamesjingyi/mockup-device-frames (A12X to M2/13, rounded folder name).
  // Transparent outer padding removed; original 2930 × 2245, screen
  // 2732 × 2048 at (102, 101). Archived with the original source URL.
  "ipad-pro-12-9": {
    src: "/portfolio/Devices/ipad-pro-12-9-space-grey-landscape.webp",
    width: 1200,
    height: 919,
    screen: { x: 41.77, y: 41.35, width: 1118.91, height: 838.38, radius: 14 },
  },
  "ipad-pro-11": {
    src: "/portfolio/Devices/ipad-pro-11-space-black-landscape.webp",
    width: 1200,
    height: 855,
    screen: { x: 50, y: 48.2, width: 1100, height: 758.2, radius: 25.5 },
  },
  /* The screen's corner radius is the 17 Pro's, about 13% of its width;
     the render's own corner could not be measured, since the phone's
     outside is transparent too. */
  "iphone-17-pro": {
    src: "/portfolio/Devices/iphone-17-pro-silver.webp",
    width: 620,
    height: 1268,
    screen: { x: 33.1, y: 32, width: 553.9, height: 1204, radius: 72 },
  },
  "imac-24": {
    src: "/portfolio/Devices/imac-24-silver.webp",
    width: 1200,
    height: 1021,
    screen: { x: 35.3, y: 37.8, width: 1129.4, height: 635.3, radius: 0 },
  },
};
