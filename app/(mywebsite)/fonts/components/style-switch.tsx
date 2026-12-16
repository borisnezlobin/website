import type { FontStyle, FontStyleOption } from "../lib/face";

/** One of a face's styles, each label set in its own style. */
export function StyleSwitch({ styles, value, onChange }: { styles: FontStyleOption[]; value: FontStyle; onChange: (style: FontStyle) => void }) {
    return (
        <div role="radiogroup" aria-label="Style" className="inline-flex flex-wrap self-start rounded-md bg-light-raised p-1 dark:bg-dark-raised">
            {styles.map(({ label, style }) => {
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
