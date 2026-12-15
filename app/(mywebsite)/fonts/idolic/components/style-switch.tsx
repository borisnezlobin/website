import type { CSSProperties } from "react";

export type FontStyle = Pick<CSSProperties, "fontStyle" | "fontWeight">;

export const FONT_STYLES: { label: string; style: FontStyle }[] = [
    { label: "Regular", style: { fontStyle: "normal", fontWeight: 400 } },
    { label: "Italic", style: { fontStyle: "italic", fontWeight: 400 } },
    { label: "Bold", style: { fontStyle: "normal", fontWeight: 700 } },
    { label: "Bold Italic", style: { fontStyle: "italic", fontWeight: 700 } },
];

/** One of idolic's four styles, each label set in its own style. */
export function StyleSwitch({ value, onChange }: { value: FontStyle; onChange: (style: FontStyle) => void }) {
    return (
        <div role="radiogroup" aria-label="Style" className="inline-flex flex-wrap self-start rounded-md bg-light-raised p-1 dark:bg-dark-raised">
            {FONT_STYLES.map(({ label, style }) => {
                const selected = style === value;
                return (
                    <button
                        key={label}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onChange(style)}
                        style={style}
                        className={`h-9 rounded px-4 text-lg outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary ${selected ? "bg-light-background text-primary dark:bg-dark-background" : "text-muted hover:text-light dark:text-muted-dark dark:hover:text-dark"}`}
                    >
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
