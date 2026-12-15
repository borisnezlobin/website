import Image from "next/image";
import type { Poster } from "../content/posters";

/** One launch poster at its own 4:5 shape. `sizes` is the share of the viewport it fills at each breakpoint. */
export function PosterFigure({ poster, sizes, className = "", priority = false }: { poster: Poster; sizes: string; className?: string; priority?: boolean }) {
    return (
        <Image
            src={poster.src}
            alt={poster.alt}
            width={1080}
            height={1350}
            sizes={sizes}
            priority={priority}
            className={`h-auto w-full rounded-md ${className}`}
        />
    );
}
