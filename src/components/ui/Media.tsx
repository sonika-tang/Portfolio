import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface MediaProps {
  src?: string;
  alt: string;
  pending?: boolean;
  caption?: string;
  className?: string;
  aspect?: string;
}

/**
 * Image, or a quiet editorial placeholder when the asset is missing.
 *
 * The `src` for every slot is already wired to its final path. Until you drop
 * the real file into /public, that path 404s — so the <img> onError handler
 * quietly falls back to the framed placeholder instead of showing a broken
 * image. Once the correctly-named file exists, the photo appears with no code
 * change. (`pending: true` forces the placeholder regardless.)
 */
export function Media({ src, alt, pending, caption, className, aspect = "aspect-[4/3]" }: MediaProps) {
  const [failed, setFailed] = useState(false);

  // Reset the failed flag if the src changes (e.g. HMR while editing).
  useEffect(() => setFailed(false), [src]);

  const showPlaceholder = pending || !src || failed;

  if (showPlaceholder) {
    return (
      <figure className={cn("flex items-end bg-paper-2 p-5", aspect, className)} role="img" aria-label={`${alt} (image to be added)`}>
        <figcaption className="text-[0.78rem] leading-snug text-ink-3">
          {caption ?? alt}
          <span className="mt-1 block text-[0.68rem] uppercase tracking-[0.16em] text-ink-3/70">
            Photograph to add
          </span>
        </figcaption>
      </figure>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", aspect, className)}
    />
  );
}
