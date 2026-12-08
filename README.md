# Visual Archive

A local prototype of a minimal visual archive: a filterable square-tile gallery, with a full-screen view for each work. Built with Next.js (App Router), TypeScript and Tailwind CSS. It has no backend.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Checks

```bash
npm test           # unit tests (Vitest): filtering, sorting, catalogue integrity
npm run typecheck
npm run lint
npm run build
```

The catalogue test also confirms that every image in `lib/artworks.ts` exists in `public/artworks/`. It only runs that check when the images are present locally, since they're git-ignored.

## Structure

- `lib/artworks.ts` holds the typed catalogue: categories and artworks.
- `lib/filter.ts` handles search, category, price filtering and sorting.
- `components/` holds the sidebar, grid, detail view, newsletter overlay and price slider.
- `public/artworks/` holds the image files.

## Deploying

The real images in `public/artworks/` are git-ignored. A deployment built from the repository (Vercel, for example) uses the placeholder art in `public/placeholders/` in their place. Titles and other details are unchanged. To show real images online, commit image files you have the rights to publish.

## Customising

1. Add your images to `public/artworks/`.
2. Edit `lib/artworks.ts`. Each entry needs a title, year, category, medium, price, description and image (`src`, `width`, `height`).
3. Set the site name, links and contact email in `lib/site.ts`.

The newsletter form doesn't send anything. Connect a mailing service before relying on it.
