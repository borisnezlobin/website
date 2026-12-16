import Link from "next/link";
import type { ReactNode } from "react";

/** A typeface in the /fonts list, laid out like an article in /writing: its name set in the face itself, then its tagline. */
export function FontListItem({ href, name, tagline }: { href: string; name: ReactNode; tagline: string }) {
    return (
        <Link href={href} className="group mt-10 block w-fit outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <h2 className="text-4xl text-muted transition-colors duration-300 group-hover:text-light group-focus-visible:text-light dark:text-muted-dark dark:group-hover:text-dark dark:group-focus-visible:text-dark sm:text-5xl">
                {name}
            </h2>
            <p className="mt-2 text-pretty">{tagline}</p>
        </Link>
    );
}
