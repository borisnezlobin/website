import type { FlockRelease } from "./hero-signal";

const SAMPLE_WIDTH = 160;
const OPAQUE_ALPHA = 64;

// Tail flukes to rostrum in uptotheright.webp, measured on the 1048×547 image.
const TAIL: [number, number] = [40, 515];
const HEAD: [number, number] = [1040, 25];

function headingOf(image: HTMLImageElement): [number, number] {
    const sx = image.getBoundingClientRect().width / image.naturalWidth;
    const sy = image.getBoundingClientRect().height / image.naturalHeight;
    const dx = (HEAD[0] - TAIL[0]) * sx;
    const dy = (HEAD[1] - TAIL[1]) * sy;
    const length = Math.hypot(dx, dy) || 1;
    return [dx / length, dy / length];
}

/** Every opaque spot of the hero whale, in page coordinates, for the flock to start from. */
export function flockFromWhale(image: HTMLImageElement): FlockRelease | null {
    const box = image.getBoundingClientRect();
    if (!box.width || !image.naturalWidth) return null;
    const width = SAMPLE_WIDTH;
    const height = Math.max(1, Math.round((SAMPLE_WIDTH * image.naturalHeight) / image.naturalWidth));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return null;
    context.drawImage(image, 0, 0, width, height);
    const alpha = context.getImageData(0, 0, width, height).data;

    const points: [number, number][] = [];
    for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
            if (alpha[(y * width + x) * 4 + 3] <= OPAQUE_ALPHA) continue;
            points.push([box.left + window.scrollX + ((x + 0.5) / width) * box.width, box.top + window.scrollY + ((y + 0.5) / height) * box.height]);
        }
    }
    if (!points.length) return null;
    const centre: [number, number] = [box.left + window.scrollX + box.width / 2, box.top + window.scrollY + box.height / 2];
    return { points, heading: headingOf(image), centre };
}
