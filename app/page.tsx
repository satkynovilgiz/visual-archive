import { existsSync } from "node:fs";
import { join } from "node:path";
import Archive from "@/components/Archive";
import { artworks, categories } from "@/lib/artworks";
import { withExistingImages } from "@/lib/images";

// Checked at build time: artworks whose image file is missing are left out,
// so the grid never shows a broken image.
const publicFile = (src: string) => existsSync(join(process.cwd(), "public", decodeURIComponent(src)));

export default function Home() {
  return <Archive artworks={withExistingImages(artworks, publicFile)} categories={categories} />;
}
