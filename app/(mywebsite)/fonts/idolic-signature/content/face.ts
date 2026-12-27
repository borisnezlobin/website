import type { IdolicFace } from "../../lib/face";
import { POSTERS } from "./posters";

export const IDOLIC_SIGNATURE: IdolicFace = {
    name: "idolic Signature",
    kind: "Signature",
    path: "/fonts/idolic-signature",
    typeClass: "idolic-signature-type",
    tagline: "A fast handwritten face for names and titles.",
    description:
        "idolic Signature is a free handwritten display font by Boris Nezlobin, drawn by simulating a pen in motion. It joins its letters and covers Latin, Russian and Ukrainian. Download it in Regular, Semibold and Bold, with variable TTF and WOFF2 files.",
    alternateNames: ["idolic Signature font"],
    keywords: ["idolic Signature", "idolic Signature font", "idolic font", "free handwriting font", "signature font", "variable handwriting font", "Cyrillic handwriting font"],
    genre: "Handwritten typeface",
    languages: ["en", "fr", "de", "es", "pl", "cs", "ru", "uk"],
    released: "2026-12-22T18:00:00-08:00",
    updated: "2026-12-27T12:00:00-08:00",
    styles: [
        { label: "Regular", style: { fontStyle: "normal", fontWeight: 400 } },
        { label: "Semibold", style: { fontStyle: "normal", fontWeight: 600 } },
        { label: "Bold", style: { fontStyle: "normal", fontWeight: 700 } },
    ],
    download: { zip: "/type/idolic-signature/idolic-signature.zip", license: "/type/idolic-signature/LICENSE.txt", formats: ["font/ttf", "font/otf", "font/woff2"] },
    posters: Object.values(POSTERS),
};
