import type { InkCloud } from "./ink-cloud";
import { fillNeighbourhood } from "./ink-neighbours";

const OPAQUE_ALPHA = 64;
const NO_FIN = 255;

type MaskCloudOptions = {
    name: string;
    spacing: number;
    /** Room around the mask, across and down, in mask pixels. */
    margin: number | [number, number];
    seed: number;
};

function seededRandom(seed: number) {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function luminance(pixels: Uint8ClampedArray, at: number) {
    return (0.2126 * pixels[at] + 0.7152 * pixels[at + 1] + 0.0722 * pixels[at + 2]) / 255;
}

type Pick = { x: number; y: number; pale: number };

// One opaque pixel per cell, chosen uniformly, so thin strokes such as
// letterforms get points as reliably as a filled body does.
function pickPerCell(mask: ImageData, spacing: number, random: () => number): Pick[] {
    const { width, height, data } = mask;
    const columns = Math.ceil(width / spacing);
    const rows = Math.ceil(height / spacing);
    const chosen = new Int32Array(columns * rows).fill(-1);
    const seen = new Uint32Array(columns * rows);
    for (let y = 0; y < height; y += 1) {
        const row = Math.floor(y / spacing) * columns;
        for (let x = 0; x < width; x += 1) {
            const at = (y * width + x) * 4;
            if (data[at + 3] <= OPAQUE_ALPHA) continue;
            const cell = row + Math.floor(x / spacing);
            seen[cell] += 1;
            if (random() * seen[cell] < 1) chosen[cell] = y * width + x;
        }
    }
    const picks: Pick[] = [];
    chosen.forEach((pixel) => {
        if (pixel < 0) return;
        picks.push({ x: pixel % width, y: Math.floor(pixel / width), pale: luminance(data, pixel * 4) });
    });
    return picks;
}

/**
 * Turns any alpha mask (a picture, a line of text) into the same kind of
 * point cloud the whale clips are drawn from, one frame long, so the ink
 * drawer can scribble it.
 */
export function cloudFromMask(mask: ImageData, { name, spacing, margin, seed }: MaskCloudOptions): InkCloud {
    const picks = pickPerCell(mask, spacing, seededRandom(seed));
    const [marginX, marginY] = typeof margin === "number" ? [margin, margin] : margin;
    const count = picks.length;
    const points = new Float32Array(count * 2);
    const pale = new Uint8Array(count);
    picks.forEach((pick, index) => {
        points[index * 2] = pick.x + marginX;
        points[index * 2 + 1] = pick.y + marginY;
        pale[index] = Math.round(pick.pale * 255);
    });
    const cloud: InkCloud = {
        behavior: name,
        frames: 1,
        count,
        points,
        eye: new Float32Array([NaN, NaN]),
        pale,
        fin: new Uint8Array(count).fill(NO_FIN),
        size: [mask.width + marginX * 2, mask.height + marginY * 2],
        bodyOrigin: [marginX, marginY],
    };
    fillNeighbourhood(cloud);
    return cloud;
}
