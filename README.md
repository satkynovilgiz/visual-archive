# Visual Archive

A local prototype of a minimal visual archive: a filterable square-tile gallery, with a full-screen view for each work. Built with Next.js (App Router), TypeScript and Tailwind CSS. It has no backend.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

- `lib/artworks.ts` holds the typed catalogue: categories and artworks.
- `lib/filter.ts` handles search, category, price filtering and sorting.
- `components/` holds the sidebar, grid, detail view, newsletter overlay and price slider.
- `public/artworks/` holds the image files.
