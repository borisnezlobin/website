/**
 * idolic Sans's launch posters (fonts-src/bn-text/sans-proto/A/posters, 1080 × 1350) in the carousel's order, the
 * name poster last, and the 1800 × 720 sheet of the names swapping faces from the end of the launch film.
 */
import type { Poster } from "../../lib/face";

type PosterId = "penCut" | "agentEvals" | "terrain" | "name" | "nameSwap";

const poster = (id: PosterId, file: string, alt: string): Poster => ({ id, src: `/type/idolic-sans/posters/${file}.png`, alt, width: 1080, height: 1350 });

export const POSTERS: Record<PosterId, Poster> = {
    penCut: poster("penCut", "01-pen-cut", "“a pen-cut sans” set in idolic Sans Bold, stepping diagonally down the page. Every 33° cut in the letters runs on across the sheet as a slit, and the strips slide slightly apart with red showing through."),
    agentEvals: poster("agentEvals", "02-agent-evals", "An AI agent evals poster in the style of Müller-Brockmann’s Beethoven poster: graphite arcs on grey radiate from the top right corner, one per model, each drawn to the length of task it finishes half the time on METR’s time horizons, out to Claude Mythos Preview’s 17.4 hours in orange."),
    terrain: poster("terrain", "03-terrain", "A terrain of ridges made of text, the first chapter of Anna Karenina set in idolic Sans, growing bolder on the crests, with “Happy families are all alike” on the nearest ridge and a red sun half hidden behind the far hills."),
    name: poster("name", "04-name", "The name “idolic Sans” in white on red."),
    nameSwap: {
        id: "nameSwap",
        src: "/type/idolic-sans/posters/05-name-swap.webp",
        alt: "Nine pairs of “idolic Serif” over “idolic Sans” in white on red, each name scratching apart and redrawing itself in its own face.",
        width: 1800,
        height: 720,
    },
};
