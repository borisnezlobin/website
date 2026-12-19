import localFont from "next/font/local";

/**
 * idolic Serif, roman and italic, as the variable builds from fonts-src/bn-text/cyr-proto/dist-upright and dist-italic
 * (copied here so the site deploys without the font sources), which add Cyrillic to the round6 release. Each file
 * covers weights 400 to 700, so `font-weight` picks a real instance.
 */
export const idolicSerif = localFont({
    src: [
        { path: "./idolic-serif-variable.woff2", weight: "400 700", style: "normal" },
        { path: "./idolic-serif-italic-variable.woff2", weight: "400 700", style: "italic" },
    ],
    display: "swap",
    variable: "--font-idolic-serif",
    // Characters idolic doesn't have (outside Latin, Latin Extended-A and Cyrillic) fall to a serif, not to next/font's default Arial.
    adjustFontFallback: "Times New Roman",
    fallback: ["Iowan Old Style", "Charter", "Georgia", "serif"],
});
