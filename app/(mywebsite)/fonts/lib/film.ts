import type { FilmCuts, FilmShape, FilmTheme } from "./face";

const cut = (base: string, shape: FilmShape, theme: FilmTheme, width: number, height: number) => ({
    video: `${base}-${shape}-${theme}.mp4`,
    poster: `${base}-${shape}-${theme}.jpg`,
    width,
    height,
});

/**
 * A launch film in the website's two themes and two shapes: the 16:9 cut for landscape screens and the 4:5 feed cut
 * for portrait ones. Each is recoloured onto that theme's page colour, so the frame meets the page with no edge.
 */
export function filmCuts(base: string): FilmCuts {
    return {
        wide: { light: cut(base, "wide", "light", 1920, 1080), dark: cut(base, "wide", "dark", 1920, 1080) },
        feed: { light: cut(base, "feed", "light", 1080, 1350), dark: cut(base, "feed", "dark", 1080, 1350) },
    };
}
