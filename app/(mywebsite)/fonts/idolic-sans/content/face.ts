import type { IdolicFace } from "../../lib/face";
import { filmCuts } from "../../lib/film";
import { POSTERS } from "./posters";

const FILM_DESCRIPTION =
    "A sea of type that flickers between idolic Serif and idolic Sans settles into a magazine page when a red sun drops into it, then the camera moves in close as the serifs are cut off the word idolic letter by letter until it is the Sans, and dives into the red, where the two names swap into their own faces.";

export const IDOLIC_SANS: IdolicFace = {
    name: "idolic Sans",
    kind: "Sans",
    path: "/fonts/idolic-sans",
    typeClass: "idolic-sans-type",
    tagline: "A pen-cut humanist sans for the titles and interface around idolic Serif.",
    description:
        "idolic Sans is a free humanist sans-serif font by Boris Nezlobin and the companion to idolic Serif. Download it in Regular and Bold, with variable TTF and WOFF2 files.",
    alternateNames: ["idolic Sans font"],
    keywords: ["idolic Sans", "idolic Sans font", "idolic font", "free sans serif font", "humanist sans serif font", "variable sans serif font"],
    genre: "Sans-serif typeface",
    languages: ["en", "fr", "de", "es"],
    released: "2026-12-15T21:30:00-08:00",
    updated: "2026-12-15T21:45:00-08:00",
    styles: [
        { label: "Regular", style: { fontStyle: "normal", fontWeight: 400 } },
        { label: "Bold", style: { fontStyle: "normal", fontWeight: 700 } },
    ],
    download: { zip: "/type/idolic-sans/idolic-sans.zip", license: "/type/idolic-sans/LICENSE.txt", formats: ["font/ttf", "font/woff2"] },
    wordmarkDot: { left: 68, right: 176, bottom: 612, top: 728, dotlessAdvance: 248, path: "M122 -612L68 -670L122 -728L176 -670Z" },
    film: {
        cuts: filmCuts("/type/idolic-sans/idolic-film"),
        fit: "cover",
        label: `The idolic Sans launch film: ${FILM_DESCRIPTION.charAt(0).toLowerCase()}${FILM_DESCRIPTION.slice(1)}`,
        description: FILM_DESCRIPTION,
    },
    posters: Object.values(POSTERS),
};
