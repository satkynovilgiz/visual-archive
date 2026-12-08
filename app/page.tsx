import { existsSync } from "node:fs";
import { join } from "node:path";
import Archive from "@/components/Archive";
import { artworks, categories } from "@/lib/artworks";
import { withExistingImages } from "@/lib/images";

// Checked at build time: artworks whose image file is missing are left out,
// so the grid never shows a broken image.
const publicFile = (src: string) => existsSync(join(process.cwd(), "public", decodeURIComponent(src)));

export default function Home() {
  const shown = withExistingImages(artworks, publicFile);
  if (shown.length < artworks.length) {
    const missing = artworks.filter((a) => !shown.includes(a)).map((a) => a.image.src);
    console.warn(
      `[gallery] ${missing.length} of ${artworks.length} artworks left out: image file not found in public/. ` +
        `Is it committed to git? Missing: ${missing.join(", ")}`,
    );
  }
  return <Archive artworks={shown} categories={categories} />;
}
