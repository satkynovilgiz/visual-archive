import { existsSync } from "node:fs";
import { join } from "node:path";
import Archive from "@/components/Archive";
import { artworks, categories } from "@/lib/artworks";
import { withFallbackImages } from "@/lib/images";

// Checked at build time: missing image files fall back to placeholder art.
const publicFile = (src: string) => existsSync(join(process.cwd(), "public", decodeURIComponent(src)));

export default function Home() {
  return <Archive artworks={withFallbackImages(artworks, publicFile)} categories={categories} />;
}
