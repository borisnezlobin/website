"use client";

import { useState } from "react";
import { GLYPH_ROWS, LIGATURES } from "../content/specimen";
import type { FontStyle, FontStyleOption } from "../lib/face";
import { GlyphButton } from "./glyph-button";
import { StyleSwitch } from "./style-switch";

/**
 * An idolic face's character set as live text, in any of its styles. Pointing at, focusing or pressing a character shows
 * it large beside the set, so each letter can be looked at closely.
 */
const CHARACTERS = GLYPH_ROWS.flatMap((row) => Array.from(row));

/** `discretionaryLigature` is the face's one dlig ligature, shown after the default ones; idolic Sans has none. */
export function GlyphSet({ styles, discretionaryLigature }: { styles: FontStyleOption[]; discretionaryLigature?: string }) {
    const [shown, setShown] = useState("g");
    const [fontStyle, setFontStyle] = useState<FontStyle>(styles[0].style);
    const showsDiscretionary = discretionaryLigature !== undefined && shown === discretionaryLigature;
    const isLigature = LIGATURES.includes(shown) || showsDiscretionary;
    return (
        <div className="flex flex-col gap-6">
            <StyleSwitch styles={styles} value={fontStyle} onChange={setFontStyle} />
            <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12" style={fontStyle}>
                <div
                    aria-live="polite"
                    className="flex aspect-square items-center justify-center rounded-xl bg-light-raised text-[clamp(8rem,22vw,16rem)] leading-none text-light dark:bg-dark-raised dark:text-dark md:sticky md:top-20"
                    style={showsDiscretionary ? { fontFeatureSettings: '"dlig"' } : undefined}
                >
                    <span className="sr-only">Showing </span>
                    {shown}
                    {isLigature && <span className="sr-only"> ligature</span>}
                </div>
                <div className="flex flex-col gap-6">
                    <div className="flex flex-wrap">
                        {CHARACTERS.map((glyph) => (
                            <GlyphButton key={glyph} glyph={glyph} selected={glyph === shown} onSelect={setShown} />
                        ))}
                    </div>
                    <div>
                        <h3 className="text-lg text-muted dark:text-muted-dark">Ligatures</h3>
                        <div className="mt-2 flex flex-wrap">
                            {LIGATURES.map((glyph) => (
                                <GlyphButton key={glyph} glyph={glyph} selected={glyph === shown} onSelect={setShown} />
                            ))}
                            {discretionaryLigature && (
                                <GlyphButton
                                    glyph={discretionaryLigature}
                                    selected={showsDiscretionary}
                                    onSelect={setShown}
                                    feature={'"dlig"'}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
