export type FontStyle = "normal" | "italic";

const STYLES: { value: FontStyle; label: string }[] = [
    { value: "normal", label: "Regular" },
    { value: "italic", label: "Italic" },
];

/** Regular or Italic, each label set in its own style. */
export function StyleSwitch({ value, onChange }: { value: FontStyle; onChange: (style: FontStyle) => void }) {
    return (
        <div role="radiogroup" aria-label="Style" className="inline-flex self-start rounded-md bg-light-raised p-1 dark:bg-dark-raised">
            {STYLES.map((style) => {
                const selected = style.value === value;
                return (
                    <button
                        key={style.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onChange(style.value)}
                        style={{ fontStyle: style.value }}
                        className={`h-9 rounded px-4 text-lg outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary ${selected ? "bg-light-background text-primary dark:bg-dark-background" : "text-muted hover:text-light dark:text-muted-dark dark:hover:text-dark"}`}
                    >
                        {style.label}
                    </button>
                );
            })}
        </div>
    );
}
