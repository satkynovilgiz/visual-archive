"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import Newsletter from "./Newsletter";

/**
 * Secondary page, laid out like the reference's list page: links in the
 * sidebar column, Gallery / Newsletter at the bottom, contact bottom-right.
 */
export default function AboutView() {
  const [newsletter, setNewsletter] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.contactEmail);
      setCopied(true);
    } catch {
      // Clipboard blocked (e.g. insecure context): fall back to the mail app.
      window.location.href = `mailto:${SITE.contactEmail}`;
    }
  };

  return (
    <div className="flex h-dvh flex-col justify-between px-5 py-6 md:px-8 md:py-8">
      <div className="flex flex-col gap-6" inert={newsletter}>
        <Link href="/" className="w-fit text-base font-semibold tracking-tight text-zinc-900">
          {SITE.name}
        </Link>
        <ul className="flex flex-col text-xs leading-5">
          {SITE.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 transition-colors hover:text-zinc-900"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-end justify-between gap-6" inert={newsletter}>
        <div className="flex flex-col gap-8">
          <Link href="/" className="text-sm text-zinc-500 transition-colors hover:text-zinc-900">
            Gallery →
          </Link>
          <button
            type="button"
            onClick={() => setNewsletter(true)}
            className="text-left text-sm text-zinc-500 transition-colors hover:text-zinc-900"
          >
            Newsletter →
          </button>
        </div>
        <button
          type="button"
          onClick={copyEmail}
          aria-label={`Copy ${SITE.contactEmail}`}
          className="text-right text-xs leading-5 text-zinc-400 transition-colors hover:text-zinc-900"
        >
          <span aria-live="polite">{copied ? "Copied" : "Get in touch at"}</span>
          <br />
          {SITE.contactEmail}
        </button>
      </div>

      <Newsletter open={newsletter} onClose={() => setNewsletter(false)} />
    </div>
  );
}
