import type { Config } from "tailwindcss";
import { SPOTLIGHT_MEDIA } from "./app/(mywebsite)/projects/spotlight-media";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    future: {
        hoverOnlyWhenSupported: true,
    },
    theme: {
        extend: {
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
            colors: {
                // `--primary` already swaps with the theme, so DEFAULT covers most cases.
                // The explicit light/dark stops exist for surfaces that are pinned to one
                // theme regardless of the page (the lightbox scrim, exported canvases).
                primary: {
                    DEFAULT: "var(--primary)",
                    light: "#cc2a26",
                    dark: "#e96457",
                    "light-bg": "#fae5e4",
                    "dark-bg": "#3b1c19",
                },
                muted: {
                    DEFAULT: "#707070",
                    dark: "#949494",
                },
                dark: {
                    DEFAULT: "#d0d0d0",
                    background: "#1a1714",
                    foreground: "#d0d0d0",
                    raised: "#27231f",
                },
                light: {
                    DEFAULT: "#3c3c3c",
                    background: "#f5f5f5",
                    foreground: "#3c3c3c",
                    raised: "#ffffff",
                },
                // idolic's caret and i-dot: the crimson of the launch film, the same in both themes.
                idolic: {
                    caret: "#c8405a",
                },
            },
            animation: {
                scroll: 'scroll 20s linear infinite',
                "fade-in": 'fade-in 240ms ease-out',
                // idolic's caret: on for half a second, off for half a second.
                "caret-blink": 'caret-blink 1s step-end infinite',
                // One segment of the Projects spotlight's progress; the panel sets the duration per item.
                "segment-fill": 'segment-fill linear forwards',
            },
            keyframes: {
                "caret-blink": {
                    "0%, 100%": { opacity: '1' },
                    "50%": { opacity: '0' },
                },
                "fade-in": {
                    from: { opacity: '0' },
                    to: { opacity: '1' },
                },
                "segment-fill": {
                    from: { transform: 'scaleX(0)' },
                    to: { transform: 'scaleX(1)' },
                },
                scroll: {
                    '0%': {
                        // left: '100%'
                        transform: 'translateX(0%)'
                    },
                    '100%': {
                        // left: '-20%'
                        transform: 'translateX(-50%)'
                    },
                },
            },
            transitionTimingFunction: {
                // Slow out of rest, slow into place: an opening row on the Projects page.
                settle: 'cubic-bezier(0.65, 0, 0.35, 1)',
            },
            screens: {
                screen: { raw: 'screen' },
                spotlight: { raw: SPOTLIGHT_MEDIA },
            }
        },
    },
    plugins: [],
};
export default config;
