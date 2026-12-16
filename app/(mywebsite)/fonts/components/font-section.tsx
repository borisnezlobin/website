import type { ReactNode } from "react";

/** The column every idolic page's content sits in. */
export const FONT_COLUMN = "mx-auto w-full max-w-6xl px-4 sm:px-8";

/** A section of an idolic page under its own heading. `spacing` is its top margin, which the page sets by rhythm. */
export function FontSection({ id, title, spacing = "mt-28 md:mt-40", children }: { id: string; title: string; spacing?: string; children: ReactNode }) {
    return (
        <section aria-labelledby={id} className={`${FONT_COLUMN} ${spacing}`}>
            <h2 id={id} className="text-3xl text-light dark:text-dark sm:text-4xl">{title}</h2>
            {children}
        </section>
    );
}

/** The short paragraph under a section heading. */
export function FontSectionNote({ children }: { children: ReactNode }) {
    return <p className="mt-3 max-w-[34em] text-lg leading-relaxed text-muted dark:text-muted-dark">{children}</p>;
}
