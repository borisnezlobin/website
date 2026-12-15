import localFont from "next/font/local";

/**
 * idolic Serif Regular and Italic, the approved builds from fonts-src/bn-text/round6/dist (copied here so the site
 * deploys without the font sources). There is no bold, so font-synthesis is off wherever this face is used (see
 * `.idolic-type` in globals.css) and the browser never fakes one.
 */
export const idolicSerif = localFont({
    src: [
        { path: "./idolic-serif-regular.woff2", weight: "400", style: "normal" },
        { path: "./idolic-serif-italic.woff2", weight: "400", style: "italic" },
    ],
    display: "swap",
    variable: "--font-idolic-serif",
});
