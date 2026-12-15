/**
 * The launch film in the website's two themes and two shapes: the 16:9 cut for landscape screens and the 4:5
 * feed cut for portrait ones. Each is recoloured onto that theme's page colour (scene-lab/idolic-film/lib/theme.ts),
 * so the frame meets the page with no edge.
 */
export type FilmTheme = "light" | "dark";
export type FilmShape = "wide" | "feed";
export type FilmCut = { video: string; poster: string; width: number; height: number };

const cut = (shape: FilmShape, theme: FilmTheme, width: number, height: number): FilmCut => ({
    video: `/type/idolic/idolic-film-${shape}-${theme}.mp4`,
    poster: `/type/idolic/idolic-film-${shape}-${theme}.jpg`,
    width,
    height,
});

export const FILM_CUTS: Record<FilmShape, Record<FilmTheme, FilmCut>> = {
    wide: { light: cut("wide", "light", 1920, 1080), dark: cut("wide", "dark", 1920, 1080) },
    feed: { light: cut("feed", "light", 1080, 1350), dark: cut("feed", "dark", 1080, 1350) },
};
