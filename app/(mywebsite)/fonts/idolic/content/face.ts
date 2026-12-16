import type { IdolicFace } from "../../lib/face";
import { filmCuts } from "../../lib/film";
import { POSTERS } from "./posters";

export const IDOLIC_SERIF: IdolicFace = {
    name: "idolic Serif",
    kind: "Serif",
    path: "/fonts/idolic",
    typeClass: "idolic-type",
    tagline: "A flow-modelled serif font for the boldest prose.",
    description:
        "idolic Serif is a free serif font by Boris Nezlobin. Download the idolic font in Regular, Italic, Bold and Bold Italic, with variable TTF and WOFF2 files.",
    alternateNames: ["idolic", "idolic font", "idolic Serif font"],
    keywords: ["idolic", "idolic font", "idolic Serif", "idolic Serif font", "free serif font", "variable serif font"],
    genre: "Serif typeface",
    languages: ["en", "fr", "de", "es"],
    released: "2026-12-14T19:13:47-08:00",
    updated: "2026-12-15T17:24:49-08:00",
    styles: [
        { label: "Regular", style: { fontStyle: "normal", fontWeight: 400 } },
        { label: "Italic", style: { fontStyle: "italic", fontWeight: 400 } },
        { label: "Bold", style: { fontStyle: "normal", fontWeight: 700 } },
        { label: "Bold Italic", style: { fontStyle: "italic", fontWeight: 700 } },
    ],
    discretionaryLigature: "Th",
    download: { zip: "/type/idolic/idolic-serif.zip", license: "/type/idolic/LICENSE.txt", formats: ["font/ttf", "font/woff2"] },
    wordmarkDot: {
        left: 65,
        right: 201,
        bottom: 589,
        top: 731,
        dotlessAdvance: 270,
        path: "M139 -592Q136 -589 133 -589Q130 -589 127 -592L68 -654Q65 -656 65 -660Q65 -664 68 -666L127 -728Q130 -731 133 -731Q136 -731 139 -728L198 -666Q201 -664 201 -660Q201 -656 198 -654Z",
    },
    film: {
        cuts: filmCuts("/type/idolic/idolic-film"),
        fit: "contain",
        label: "The idolic launch film: a caret types lines that lasted, from Hamlet to Kennedy, and ends on “A typeface for the words that haven’t been written yet.”",
        description: "The launch film for idolic Serif, a free serif font by Boris Nezlobin.",
    },
    posters: Object.values(POSTERS),
};
