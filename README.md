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

- `src/content/` — page copy: English in `draft.ts`, Thai in `th.ts`, both typed by `types.ts`
- `src/components/` — page sections, header, and footer
- `src/components/providers/` — theme and language state
- `src/app/` — Next.js layout, page, and styles
- `src/app/fonts/` — self-hosted fonts. Swap the Thai font (IBM Plex Sans Thai) in `src/app/fonts-thai.css`
- `public/images/` — hero still and animation, porcelain backgrounds, work images, photos, and company logos

To add a carousel card, append an entry to `projects` in `src/content/draft.ts`, add its Thai copy in `src/content/th.ts`, and put its image in `public/images/work/`.

The hero wordmark is live text in Elsie Swash Caps (Google Fonts, SIL Open Font License; see `src/app/fonts/elsie-swash-caps-OFL.txt`), stretched 2x vertically inside an SVG in `src/components/hero-section.tsx`. If `heroName` changes, adjust that SVG's `viewBox`.

The hero animation is set in `heroAnimation` in `src/content/draft.ts`: looping animated WebP files with alpha, 480px wide on phones and 600px wide elsewhere, at 20 fps. `heroStill` uses the same first frame and framing. It is preloaded and stays visible while the animation downloads, if it fails, and under reduced motion. Per-theme color grading is a CSS filter on `.hero-portrait`.

The language defaults to Thai when the browser's preferred language is Thai and to English otherwise. A choice made with the header switcher is saved in localStorage.

Photos are 720x900 WebP files in `public/images/photos/`, listed in `aboutPhotos`. The Contact map is a keyless Google Maps embed set in `contactMap`, pinned at district level only.
