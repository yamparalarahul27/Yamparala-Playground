# Yamparala Playground

The interaction pieces I am trying out, each one you can try, with where it stands: parked, exploring or shipped. They lived on my portfolio, [hirahul.xyz](https://www.hirahul.xyz), until 14 December 2026, when they moved here. The site is served at **[exp.hirahul.xyz](https://exp.hirahul.xyz)**.

## The pieces

| Path | Piece | Where it stands |
| --- | --- | --- |
| `/` | The Playground: every piece, with a still and a link to try it | |
| `/design-studies` | Independent interface studies | Exploring |
| `/netflix` | Netflix · 26 mobile design study screens | Exploring |
| `/apple-fitness` | Apple Fitness and Fitness+ UI study | Exploring |
| `/uber` | Uber rider and driver UI study | Exploring |
| `/synclo-patient` | Synclo Patient mobile demo · 63 screens and a scan overlay | Exploring |
| `/synclo-qms` | Synclo QMS tablet queue and consultation demo | Exploring |
| `/synclo-doctor` | Synclo Doctor mobile workspace · 44 screens and 3 overlays | Exploring |
| `/synclo-checkin` | Synclo CheckIn · 67 mobile views and 2 tablet views covering visits, health tracking and appointments | Exploring |
| `/realms` | Realms UI · nine DAO member screens | Exploring |
| `/telecom-ai` | Telecom AI dashboard and guided assistant | Exploring |
| `/embark` | Embark mobile coding course profile, plans and settings | Exploring |
| `/cryptopool` and `/cryptopool/mobile` | CryptoPool wallets, checkout and merchant flows | Exploring |
| `/viggify` | Viggify desktop coaching marketplace and wireframes | Exploring |
| `/inveso` | Inveso mobile portfolio and asset charts | Exploring |
| `/daxp` | DaxP mobile healthcare prototype | Exploring |
| `/teampuzzle` | Team Puzzle task boards, dialogs and calendars | Exploring |
| `/freightquote` | FreightQuote guest flow and quote request | Exploring |
| `/finfold` | FinFold portfolio dashboard and Jin assistant | Exploring |
| `/pubkey` | PubKey desktop design showcase with 60 linked screens | Exploring |
| `/previous-homepage` | My previous homepage, preserved as it was | Shipped |
| `/interactive` | My site as a design canvas, on a green cutting mat | Exploring, and a demo here |
| `/blossom` | A pixel blossom tree, inspired by Bangalore's pink trumpet trees | Exploring |
| `/mello` | Mello's playground: John Phamous's pixel dog, with my ball, food and kennel | Parked |
| `/gallery-wall` | An AgentUX experiment in browsing a catalogue by eye | Parked |
| `/htmls/home-lines.html` | The 3D room | Exploring |
| `/htmls/dot-wave.html` | Dot wave background | Exploring |
| `/htmls/notes-signpost.html` | Notes, as a 3D signpost | Parked |
| `/htmls/finger-cursor.html` | A finger that taps | Parked |
| `/htmls/stamp-fold.html` | A stamp that folds | Shipped |

The list, with each piece's words, is `src/lib/experiments.ts`. Bengaluru Metro is listed too; it is its own app, at [bengaluru-metro.vercel.app](https://bengaluru-metro.vercel.app/).

## How it relates to the portfolio

The pieces came out of the portfolio with its components, so they look and behave as they did there.

- **Links to the portfolio.** The previous homepage and the interactive version link to pages such as `/cv` and `/agentux`, which live on the portfolio. `src/proxy.ts` sends any path that is not a page here to the same path on hirahul.xyz. Add a new page's path to `PAGES` there, or it will redirect away.
- **Old addresses.** `/experiments`, `/experiments/<piece>` and `/h2` redirect to their pages here (`next.config.ts`). The portfolio redirects its old addresses here too.
- **Demos.** The interactive version's postcard is not posted, and the Ask Rahul panel answers only the questions it offers: typed questions need the portfolio's `/api/ask`. Both say so when used.
- **Location.** The postcard's PIN comes from `/api/where`, which reads Vercel's `x-vercel-ip-*` headers. It is empty under `next dev`.
- **Social cards.** Every page shares the portfolio's home card (`src/lib/og.ts`).

## Run it

```sh
pnpm install
pnpm dev
```

`pnpm build`, `pnpm lint` and `pnpm typecheck` check it. It deploys to Vercel as a standard Next.js app (Next.js 16, React 19, Tailwind v4), with no environment variables.

## Licence

The code is MIT (see `LICENSE`). The licence does not cover:

- Mello's art and John Phamous's picture are John's, and they are not in this repo: Mello's playground loads them from www.hirahul.xyz (`src/lib/mello-assets.ts`).
- Product screenshots, illustrations, photos and logos under `public/`: they belong to their owners, and are here only to show my work.
- The Allo font (`src/app/interactive/allo/`), under the SIL Open Font License (`OFL.txt` beside it).


## PubKey

The screen picker and left/right arrow keys step through the original desktop frames. Esc hides or restores the controls. Use 100% to inspect details at native size and Fit to see the whole layout. Each state has a shareable URL, for example `/pubkey#admin-dashboard`.

The screen registry in `src/app/pubkey/screens.tsx` maps Figma frame IDs to React views. Shared compositions live in Common.tsx and the individual flows live in Discovery, Community, NFT, Admin and Profile. Artwork is local to `public/pubkey`. This is a visual prototype with selected links between states. No account, blockchain, Discord or admin operations are performed.

## FinFold

Open `/finfold` to view the five desktop states. Select the allocation chart to see the sector breakdown, then select it again to open stock insights. Select Jin in the sidebar and double-click the allocation panel to open the assistant. The figures and prompts are static.

The views and screen registry live in `src/app/finfold`, with local artwork in `public/finfold`. FinFold and PubKey share the screen controls in `src/components/showcase`.

## FreightQuote

Open `/freightquote` and choose **Get a Quote Now** and **Continue as Guest**. The seven views use the shared screen controls. Shipment entries stay in memory for the current visit. The map, prices, sign-in screens and carrier offers are design examples. No credentials are collected and no shipment is booked.

## Inveso

Open `/inveso` and select the avatar, either View more button, or the Ethereum and Monero rows. Select See more details in an analysis panel to open its chart. The screen picker includes all six screens and three panels. Prices and charts are static. Trading and account actions are visual only.

## DaxP

Open `/daxp` for the mobile healthcare prototype. Click through the linked screens, swipe horizontally or choose a view from the desktop selector. On a phone, tap the top left corner to show the selector. Each screen has its own URL, including `/daxp#home`. Forms, health services, camera access and payments are simulated.

The shared MobileShowcase component provides Canvas and Device views. For local QR testing set `NEXT_PUBLIC_PREVIEW_HOST` to your computer’s LAN address before running the server or building. Hosted previews use the current URL.

## Team Puzzle

Open `/teampuzzle` to browse seven desktop views. Select Core Product Tasks for the project board, Timeline for the schedule or Pro for the subscription preview. Task drafts are local to the current visit. The filter checkboxes illustrate selection states. Upload and payment screens are simulations.

## Viggify

Open `/viggify` for 13 desktop screens and five wireframes. Use Explore to find a coach, or choose a game on Home to browse workshops. The viewer fits the width of the design and scrolls vertically. The original Figma page uses flattened artwork. Profile, course, checkout, blog and about sections retain that artwork with linked controls. Forms are local demonstrations. No accounts, messages or payments are created.

## CryptoPool

Use Mobile in the desktop toolbar to open checkout, or the monitor icon in the mobile viewer to return. The picker includes 13 desktop screens and 35 mobile screens and panels. Select Available Wallets on desktop or Pay in Cryptocurrency on mobile to begin. Payment QR codes contain demo text. Forms and transaction steps are illustrative, with no account access, payment processing or data submission.

## Embark

Open `/embark` to view the profile, then select the gear for settings, Upgrade to Pro for membership, or Continue Learning for the learner picker. Tap the side cards or swipe to change a selection. Membership prices follow the selected card. Account actions and purchases are simulated and selections reset when leaving a screen.

## Design Studies

The home grid opens on Originals. The Design Studies tab opens `/design-studies`. The Uber study reproduces 53 mobile screens from Rahul’s Figma study of Uber’s rider and driver apps. Original product design by Uber. This independent exercise has no affiliation with Uber.

Apple Fitness reproduces 28 screens from Rahul’s independent Figma study of Apple’s interface. Jump to `/apple-fitness#summary` or `/apple-fitness#jamie-ray`. The landscape player simulates a countdown. No video, health data access or invitations are involved.

Use the Rider/Driver switch or jump to `/uber#home` and `/uber#go`. On phones tap the upper left to show the controls. Tap through waiting states or use the screen picker. Maps and form fields are illustrative. No rides, authentication, location access or payments take place.

## Telecom AI

Open `/telecom-ai` and select Sure to start the 19-screen prototype. Follow the assistant with Next, Send or Enter. The search field jumps to a screen by title or group. All responses, analytics and plan changes are scripted. The demo has no network management or live AI connection.
