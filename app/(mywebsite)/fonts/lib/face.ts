import type { CSSProperties } from "react";

export type FontStyle = Pick<CSSProperties, "fontStyle" | "fontWeight">;
export type FontStyleOption = { label: string; style: FontStyle };

export type Poster = { id: string; src: string; alt: string; width: number; height: number };

export type FilmTheme = "light" | "dark";
export type FilmShape = "wide" | "feed";
export type FilmCut = { video: string; poster: string; width: number; height: number };
export type FilmCuts = Record<FilmShape, Record<FilmTheme, FilmCut>>;
/**
 * `fit` is how the film meets a box of another shape: "contain" letterboxes onto the page colour, for a film whose
 * edges are the page; "cover" crops, for a film whose picture runs to its edges.
 */
export type Film = { cuts: FilmCuts; fit: "contain" | "cover"; label: string; description: string };

/** The i-dot drawn over a dotless ı in the wordmark: its bounding box and outline in font units, y flipped. */
export type WordmarkDot = { left: number; right: number; bottom: number; top: number; dotlessAdvance: number; path: string };

/** Everything the site says about one idolic typeface: its page, its specimen, its download and how search engines see it. */
export type IdolicFace = {
    name: string;
    /** The word after "idolic" in the name. */
    kind: string;
    path: string;
    typeClass: string;
    tagline: string;
    description: string;
    alternateNames: string[];
    keywords: string[];
    genre: string;
    languages: string[];
    released: string;
    updated: string;
    styles: FontStyleOption[];
    discretionaryLigature?: string;
    download: { zip: string; license: string; formats: string[] };
    /** Absent when the face joins its letters: a dot drawn apart would break the join after the ı. */
    wordmarkDot?: WordmarkDot;
    film?: Film;
    posters: Poster[];
};
