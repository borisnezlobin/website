/**
 * "idolic" with its i-dot in the film's crimson. The text is set with a dotless ı, and the dot is idolic Serif's
 * own i-dot outline (font units, from the "i" glyph) drawn as an inline SVG: `vertical-align` lifts its bottom
 * to the dot's height above the baseline, and the margins pull it back over the ı and leave the advance unchanged.
 */
const DOT = { left: 65, right: 201, bottom: 589, top: 731 };
const DOTLESS_I_ADVANCE = 270;
const em = (fontUnits: number) => `${fontUnits / 1000}em`;
const DOT_PATH = "M139 -592Q136 -589 133 -589Q130 -589 127 -592L68 -654Q65 -656 65 -660Q65 -664 68 -666L127 -728Q130 -731 133 -731Q136 -731 139 -728L198 -666Q201 -664 201 -660Q201 -656 198 -654Z";

export function IdolicWordmark({ className = "" }: { className?: string }) {
    return (
        <span className={`idolic-type ${className}`} aria-label="idolic" role="img">
            <span aria-hidden="true">
                ı
                <svg
                    viewBox={`${DOT.left} ${-DOT.top} ${DOT.right - DOT.left} ${DOT.top - DOT.bottom}`}
                    className="inline-block fill-idolic-caret"
                    style={{
                        width: em(DOT.right - DOT.left),
                        height: em(DOT.top - DOT.bottom),
                        verticalAlign: em(DOT.bottom),
                        marginLeft: em(DOT.left - DOTLESS_I_ADVANCE),
                        marginRight: em(DOTLESS_I_ADVANCE - DOT.right),
                    }}
                >
                    <path d={DOT_PATH} />
                </svg>
                dolic
            </span>
        </span>
    );
}
