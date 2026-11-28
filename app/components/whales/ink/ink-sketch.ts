import type { InkCloud } from "./ink-cloud";
import { makeDrawer } from "./ink-draw";
import { makeCompositor } from "./ink-effects";
import { atScale, type InkStyle } from "./ink-style";

export type InkSketch = {
    /** Draws one beat of scribble over the whole of `out`, `reveal` of the strokes showing. */
    paint(out: CanvasRenderingContext2D, beat: number, reveal: number): boolean;
};

/** The writing page's inked whale, drawn from any still cloud instead of an animated clip. */
export function makeInkSketch(cloud: InkCloud, style: InkStyle): InkSketch {
    const drawer = makeDrawer(cloud);
    const strokes = document.createElement("canvas");
    const strokeContext = strokes.getContext("2d");
    let compose: ReturnType<typeof makeCompositor> | null = null;

    const fitTo = (w: number, h: number) => {
        if (compose && strokes.width === w && strokes.height === h) return;
        strokes.width = w;
        strokes.height = h;
        compose = makeCompositor(w, h, atScale(style, w / cloud.size[0]));
    };

    return {
        paint(out, beat, reveal) {
            if (!strokeContext) return false;
            const { width, height } = out.canvas;
            fitTo(width, height);
            strokeContext.clearRect(0, 0, width, height);
            if (!drawer.strokes(strokeContext, 0, width / cloud.size[0], style, beat, reveal)) return false;
            compose?.(out, strokes, null, [0, 0, 0, 0], drawer.random);
            return true;
        },
    };
}
