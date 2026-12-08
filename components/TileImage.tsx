"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  alt: string;
  priority: boolean;
  /** Stagger for the loading pulse, like the reference's 35ms skeleton wave. */
  index: number;
}

/** Grid image: pulsing grey square until loaded, then a short fade-in. */
export default function TileImage({ src, alt, priority, index }: Props) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // Cached images can finish before hydration, so onLoad never fires.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <>
      <div
        aria-hidden
        className={`absolute inset-0 bg-zinc-100 transition-opacity duration-300 ${
          loaded ? "opacity-0" : "animate-pulse opacity-100"
        }`}
        style={{ animationDelay: `${(index % 18) * 35}ms` }}
      />
      <Image
        ref={ref}
        src={src}
        alt={alt}
        fill
        unoptimized={src.endsWith(".svg")}
        priority={priority}
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className={`tile-media-img object-contain ${loaded ? "is-loaded" : ""}`}
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </>
  );
}
