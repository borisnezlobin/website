import { READING_SAMPLE } from "../content/specimen";

/** idolic Serif's reading sample at the blog's reading size (19 px, 1.8), ending in the Italic. */
export function ReadingPassage({ className = "" }: { className?: string }) {
    return (
        <p className={`max-w-[36em] text-light dark:text-dark ${className}`} style={{ fontSize: 19, lineHeight: 1.8 }}>
            {READING_SAMPLE.roman}
            <em>{READING_SAMPLE.italic}</em>
        </p>
    );
}
