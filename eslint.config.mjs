import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Cloudflare adapter build output. Bundled and minified, and large enough
    // that linting it buried the real src/ findings under ~24k reports.
    ".open-next/**",
    // Preserved Satori template, deliberately outside the app. See
    // scripts/og-source/README.md.
    "scripts/og-source/**",
    // Archived code, kept as it was when it came off the site. See
    // docs/archive/mello/README.md.
    "docs/archive/**",
    // Copies that a video project's prepare:assets script makes, minified GSAP
    // among them. Git ignores them too. See videos/home-preview/README.md.
    "videos/*/assets/**",
  ]),
  {
    // Vendored: evilrabbit/lifeline and the Anatomy kit in src/components/iso
    // (wheresryan22/anatomy), both MIT. Upstream predates the
    // React Compiler-era react-hooks rules; keep the diff against
    // upstream reviewable instead of restructuring its internals.
    files: ["src/components/lifeline/**", "src/components/iso/**"],
    rules: {
      "react-hooks/refs": "off",
      "react-hooks/immutability": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/exhaustive-deps": "off",
    },
  },
]);

export default eslintConfig;
