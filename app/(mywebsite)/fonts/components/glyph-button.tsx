/** One character of a set, set in the page's face, which `onSelect` shows large. */
export function GlyphButton({
    glyph,
    selected,
    onSelect,
    feature,
}: {
    glyph: string;
    selected: boolean;
    onSelect: (glyph: string) => void;
    feature?: string;
}) {
    return (
        <button
            type="button"
            aria-pressed={selected}
            aria-label={`Show ${glyph} large`}
            onMouseEnter={() => onSelect(glyph)}
            onFocus={() => onSelect(glyph)}
            onClick={() => onSelect(glyph)}
            style={feature ? { fontFeatureSettings: feature } : undefined}
            className={`flex h-11 min-w-11 items-center justify-center rounded-md px-1.5 text-2xl outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary ${selected ? "bg-light-raised text-primary dark:bg-dark-raised" : "text-light hover:text-primary dark:text-dark"}`}
        >
            {glyph}
        </button>
    );
}
