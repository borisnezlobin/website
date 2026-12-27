import type { IdolicFace } from "../lib/face";

const em = (fontUnits: number) => `${fontUnits / 1000}em`;

/** The face's full name with the wordmark: "idolic" and then its kind. */
export function IdolicName({ face }: { face: IdolicFace }) {
    return (
        <span className={face.typeClass}>
            <IdolicWordmark face={face} /> {face.kind}
        </span>
    );
}

/**
 * "idolic" set in `face`, with its i-dot in the film's crimson. The text is set with a dotless ı, and the dot is the
 * face's own i-dot outline (font units, from its "i" glyph) drawn as an inline SVG: `vertical-align` lifts its
 * bottom to the dot's height above the baseline, and the margins pull it back over the ı and leave the advance unchanged.
 */
export function IdolicWordmark({ face, className = "" }: { face: IdolicFace; className?: string }) {
    const dot = face.wordmarkDot;
    if (!dot) return <span className={`${face.typeClass} ${className}`}>idolic</span>;
    return (
        <span className={`${face.typeClass} ${className}`} aria-label="idolic" role="img">
            <span aria-hidden="true">
                ı
                <svg
                    viewBox={`${dot.left} ${-dot.top} ${dot.right - dot.left} ${dot.top - dot.bottom}`}
                    className="inline-block fill-idolic-caret"
                    style={{
                        width: em(dot.right - dot.left),
                        height: em(dot.top - dot.bottom),
                        verticalAlign: em(dot.bottom),
                        marginLeft: em(dot.left - dot.dotlessAdvance),
                        marginRight: em(dot.dotlessAdvance - dot.right),
                    }}
                >
                    <path d={dot.path} />
                </svg>
                dolic
            </span>
        </span>
    );
}
