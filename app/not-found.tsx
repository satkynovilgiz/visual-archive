import Link from "next/link";
import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="flex h-dvh flex-col justify-between px-5 py-6 md:px-8 md:py-8">
      <Link href="/" className="w-fit text-base font-semibold tracking-tight text-zinc-900">
        {SITE.name}
      </Link>
      <div className="flex flex-col gap-3">
        <p className="text-xs text-zinc-400">404</p>
        <h1 className="text-lg leading-snug font-semibold tracking-tight text-zinc-900">This page isn’t in the archive.</h1>
      </div>
      <Link href="/" className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
        Gallery →
      </Link>
    </div>
  );
}
