import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/format";

export const metadata: Metadata = { title: `About · ${SITE_NAME}` };

// Stands in for the reference site's secondary page. Its own content is
// not reproduced; replace this placeholder text with your own.
export default function About() {
  return (
    <div className="min-h-screen px-5 py-6 md:px-8 md:py-8">
      <Link href="/" className="text-base font-semibold tracking-tight text-zinc-900">
        {SITE_NAME}
      </Link>
      <div className="mt-16 max-w-md">
        <h1 className="text-lg leading-snug font-semibold tracking-tight text-zinc-900">About</h1>
        <p className="mt-3 text-xs leading-relaxed text-zinc-500">
          Placeholder text. Describe the archive, the artist and how to get in touch.
        </p>
        <Link href="/" className="mt-8 inline-block text-sm text-zinc-500 transition-colors hover:text-zinc-900">
          ← Back to archive
        </Link>
      </div>
    </div>
  );
}
