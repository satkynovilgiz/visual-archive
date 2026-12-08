# QA checklist

Run with `npm test`, `npm run typecheck`, `npm run lint` and `npm run build`. CI runs all four on every push.

## Automated (66 tests)

| Area | Covered |
|---|---|
| Filtering | live and deep search, accents, categories, subcategories, price bounds and "and above", all sort orders, no input mutation |
| Catalogue | unique ids and slugs, valid categories, dates, prices and image sizes; image files exist locally (skipped in clean clones) |
| Images | artworks with a missing image file are left out, so nothing renders broken |
| Sidebar | category toggle, subcategories, one checked sort option, Enter for deep search, Escape clears, no newlines |
| Price slider | 50-dollar steps, every press in a fast burst, thumbs never cross or leave the range |
| Newsletter | closes on Escape, the X or the backdrop; says nothing was sent; makes no network request |
| Newsletter frame | cells stay inside the viewport, centre stays clear, row order, transform maths |
| Archive | renders all, filters, empty state, detail open / arrows / Escape, tile hidden while open, newsletter, mobile menu, Escape closes drawer |
| About | links open in a new tab, gallery link, copy email, newsletter |
| Focus trap | Tab and Shift+Tab wrap, focus pulled back in, inactive when closed |
| Columns | wave stagger matches the CSS breakpoints |

## Manual (Chrome, production build)

- [x] Grid matches the reference at 1470px: 162px tiles starting at x=288, y=32, with 36px column and 18px row gaps
- [x] Hover: image lifts 8px and the label rises in below
- [x] Loading: grey pulse until each image loads, then a fade-in
- [x] Detail: image flies in from its tile, text fades in, arrows cross-fade, Escape and outside clicks close it, scroll position kept, focus goes back to the tile
- [x] Newsletter: sidebar slides out, tiles fly into a frame of 7 columns × 5 rows around the card, everything returns on close
- [x] Mobile (under 768px): 3 columns, drawer opens and closes from the button, by tapping outside and with Escape
- [x] `/`, `/about`, `/robots.txt` and `/icon.svg` return 200; unknown routes show the 404 page
- [x] A clean clone builds; artworks without image files are left out rather than shown broken

## Known gaps

- The font is Geist Mono, standing in for the reference's commercial Berkeley Mono.
- The newsletter doesn't send anything yet. Connect a mailing service before relying on it.
