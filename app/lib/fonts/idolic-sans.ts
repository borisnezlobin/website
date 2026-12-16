import localFont from "next/font/local";

/**
 * idolic Sans as the variable build from fonts-src/bn-text/sans-proto/A/dist (copied here so the site deploys without
 * the font sources). It covers weights 400 to 700 and has no italic.
 */
export const idolicSans = localFont({
    src: [{ path: "./idolic-sans-variable.woff2", weight: "400 700", style: "normal" }],
    display: "swap",
    variable: "--font-idolic-sans",
    adjustFontFallback: "Arial",
    fallback: ["system-ui", "Helvetica", "sans-serif"],
});
