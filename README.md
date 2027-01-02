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
