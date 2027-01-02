# Raphatsak Sriwatanaworachai

Static bilingual portfolio sample. Porcelain theme, December 2026.

## Run locally

1. Install [pnpm](https://pnpm.io/) if you do not already have it.
2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Useful scripts

- `pnpm lint` — lint the project
- `pnpm build` — create a production build
- `pnpm start` — serve the production build

## Where the code lives

- `src/content/` — page copy
- `src/components/` — page sections, header, and footer
- `src/components/providers/` — theme and language state
- `src/app/` — Next.js layout, page, and styles
- `src/app/fonts/` — self-hosted fonts
- `public/images/` — hero still, porcelain backgrounds, work images, photos, and company logos
- `public/videos/` — hero turnaround clips

To add a carousel card, append an entry to `projects` in `src/content/draft.ts` and put its image in `public/images/work/`.

The hero wordmark is live text in Elsie Swash Caps (Google Fonts, SIL Open Font License; see `src/app/fonts/elsie-swash-caps-OFL.txt`), stretched 2x vertically inside an SVG in `src/components/hero-section.tsx`. If `heroName` changes, adjust that SVG's `viewBox`.

The hero clip is set in `heroVideo` in `src/content/draft.ts`. `webm` is VP9 with alpha. `packed` is an H.264 file with color on the left and the alpha matte on the right, which Safari draws to a WebGL canvas. The clip is a ping-pong loop that starts and ends on the front view. `heroStill` uses that same frame and framing (832x716, 24 fps) and serves as the poster while loading, on failure, and under reduced motion. An inline script in `src/components/hero-video-boot.ts` starts loading the right clip before hydration. Per-theme color grading is a CSS filter on `.hero-portrait`.

Photos are 720x900 WebP files in `public/images/photos/`, listed in `aboutPhotos`. The Contact map is a keyless Google Maps embed set in `contactMap`, pinned at district level only.
