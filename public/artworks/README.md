# Artwork images

Put your artwork files here and list them in `lib/artworks.ts`.

The `.webp` files used during prototyping are local reference images. They're third-party photos, so they're git-ignored and must not be published.

To fill the gallery with original placeholder shapes, run `npm run placeholders`. It writes `artwork-NN.svg` files to `public/placeholders/`, which the site uses for any image that is missing.
