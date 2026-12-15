/** What the page sets in idolic itself, taken from the glyph-set and sizes posters (round6/instagram 02 and 03). */
export const GLYPH_ROWS = [
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "abcdefghijklmnopqrstuvwxyz",
    "0123456789",
    "ÀÁÂÄÅÆÇÉÊÑÖŒÜ",
    "àáâäåæçéêñöœüß",
    ".,:;…!?¡¿‘’“”'\"-–—()[]/&@*%$€£#+=<>«»§©",
];

/** The ligatures idolic sets by default; Th is discretionary (dlig). */
export const LIGATURES = ["fi", "fl", "ff", "ffi", "ffl", "ft", "fj", "fb", "fh", "fk", "ffb", "ffh", "ffk"];
export const DISCRETIONARY_LIGATURE = "Th";

export const PANGRAM = "Sphinx of black quartz, judge my vow.";
export const WATERFALL = [
    { size: 50, text: PANGRAM },
    { size: 38, text: PANGRAM },
    { size: 27, text: `${PANGRAM} The five boxing wizards jump quickly.` },
    { size: 19, text: `${PANGRAM} The five boxing wizards jump quickly (2026). Sphinx of black quartz.` },
    { size: 14, text: `${PANGRAM} The five boxing wizards jump quickly (2026). Sphinx of black quartz, judge my vow.` },
];

export const READING_SAMPLE = { roman: "Then she crept past the dark beech and sat on the bench by the creek – the stream kept moving, and nobody spoke. It was this, ", italic: "the high life…" };
