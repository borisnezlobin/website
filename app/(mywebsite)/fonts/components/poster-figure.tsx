import Image from "next/image";
import type { Poster } from "../lib/face";

/** One launch poster at its own shape. `sizes` is the share of the viewport it fills at each breakpoint. */
export function PosterFigure({ poster, sizes, className = "", priority = false }: { poster: Poster; sizes: string; className?: string; priority?: boolean }) {
    return (
        <Image
            src={poster.src}
            alt={poster.alt}
            width={poster.width}
            height={poster.height}
            sizes={sizes}
            priority={priority}
            className={`h-auto w-full rounded-md ${className}`}
        />
    );
}
