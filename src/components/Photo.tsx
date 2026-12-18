import Image from "next/image";
import { ImageIcon } from "lucide-react";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  /** cover = fill and crop (default); contain = show the whole photo */
  fit?: "cover" | "contain";
};

/**
 * Shows a real photo when `src` is set, otherwise a tidy placeholder.
 * The parent decides the size — this fills it.
 * Inside any element with the `group` class, the photo zooms gently on hover.
 */
export function Photo({ src, alt, className = "", sizes = "100vw", preload, fit = "cover" }: Props) {
  const zoom = fit === "cover" ? "transition-transform duration-700 ease-out group-hover:scale-105" : "";
  return (
    <div className={`relative overflow-hidden ${src && fit === "contain" ? "" : "bg-sand"} ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className={`${fit === "cover" ? "object-cover" : "object-contain"} ${zoom}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`absolute inset-0 grid place-items-center bg-gradient-to-br from-sand to-sand-dark text-muted ${zoom}`}
        >
          <div className="flex flex-col items-center gap-2 px-4 text-center">
            <ImageIcon className="size-8 opacity-60" aria-hidden />
            <span className="text-xs font-medium tracking-wide uppercase opacity-70">{alt}</span>
          </div>
        </div>
      )}
    </div>
  );
}
