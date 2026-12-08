"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_NAME } from "@/lib/format";
import { useFocusTrap } from "@/lib/useFocusTrap";

interface Props {
  open: boolean;
  onClose: () => void;
}

/**
 * Newsletter overlay. There is no backend in this prototype: submitting only
 * validates the address and says plainly that nothing was sent.
 */
export default function Newsletter({ open, onClose }: Props) {
  const [notice, setNotice] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  useFocusTrap(rootRef, open);

  // Remember what opened the overlay and give focus back when it closes.
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
    } else if (returnFocus.current) {
      returnFocus.current.focus({ preventScroll: true });
      returnFocus.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 300);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      ref={rootRef}
      aria-hidden={!open}
      role="dialog"
      aria-modal={open}
      aria-label="Newsletter"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`fixed inset-0 z-[60] flex items-center justify-center transition-opacity duration-500 ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <button
        type="button"
        aria-label="Close newsletter"
        onClick={onClose}
        className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center text-zinc-400 transition-colors hover:text-zinc-900"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div
        className={`flex max-w-[26rem] flex-col items-center px-8 text-center transition-all duration-700 ease-out ${
          open ? "translate-y-0 scale-100" : "pointer-events-none translate-y-2 scale-95"
        }`}
      >
        <span className="hidden text-[11px] uppercase tracking-[0.2em] text-zinc-400 md:inline">{SITE_NAME}</span>
        <h2 className="text-2xl leading-7 font-semibold tracking-tight text-zinc-900 md:mt-4">New work, occasionally</h2>
        <p className="mt-3 text-sm leading-5 text-zinc-500">A short note when new pieces join the archive.</p>
        <form
          className="relative mt-8 flex w-full items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setNotice("Prototype only: no email was sent or stored. Connect a mailing service to enable sign-ups.");
          }}
        >
          <input
            ref={inputRef}
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            tabIndex={open ? 0 : -1}
            onChange={() => setNotice(null)}
            className="h-9 flex-1 border border-zinc-200 bg-white px-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none"
          />
          <button
            type="submit"
            tabIndex={open ? 0 : -1}
            className="h-9 shrink-0 bg-zinc-900 px-4 text-xs font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Subscribe
          </button>
        </form>
        <p aria-live="polite" className="mt-3 min-h-4 text-xs leading-4 text-zinc-400">
          {notice}
        </p>
      </div>
    </div>
  );
}
