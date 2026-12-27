import localFont from "next/font/local";

/** idolic Signature, copied here by fonts-src/bn-text/display-proto/script2/release.py. It covers weights 400 to 700 and has no italic. Only its own page loads it; the site's titles use the lighter Regular in globals.css. */
export const idolicSignature = localFont({
    src: [{ path: "./idolic-signature-variable.woff2", weight: "400 700", style: "normal" }],
    display: "swap",
    variable: "--font-idolic-signature",
    adjustFontFallback: false,
    fallback: ["cursive"],
});
