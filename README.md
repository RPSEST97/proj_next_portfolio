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
- `public/images/` — portrait, porcelain backgrounds, work images, and company logos

To add a carousel card, append an entry to `projects` in `src/content/draft.ts` and put its image in `public/images/work/`.

To use a transparent hero video, set `heroVideo` in `src/content/draft.ts` to a VP9 alpha WebM and an HEVC alpha file, and replace `heroStill` with the clip's last frame in the same framing. The still is shown while loading, on failure, and under reduced motion.

Recommended hero clip: about 1280x1100 (the current 7:6 framing), 4-6 seconds, 24-30 fps, no audio, transparent background, subject centered and cropped at the chest on the bottom edge. It plays once and holds the last frame. Put `hero-turn.webm` (VP9 with alpha) and `hero-turn.mov` (HEVC with alpha, `hvc1`) in `public/videos/`.
