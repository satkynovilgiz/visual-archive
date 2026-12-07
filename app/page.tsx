import Archive from "@/components/Archive";
import { artworks, categories } from "@/lib/artworks";

export default function Home() {
  return <Archive artworks={artworks} categories={categories} />;
}
