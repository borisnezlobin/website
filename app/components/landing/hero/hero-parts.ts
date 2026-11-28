export const INK_PART = "data-hero-ink";

export function visibleParts(root: HTMLElement) {
    return Array.from(root.querySelectorAll<HTMLElement>(`[${INK_PART}]`)).filter((part) => part.getBoundingClientRect().width > 0);
}

export function unionOf(parts: HTMLElement[]) {
    const boxes = parts.map((part) => part.getBoundingClientRect());
    const left = Math.min(...boxes.map((box) => box.left));
    const top = Math.min(...boxes.map((box) => box.top));
    const right = Math.max(...boxes.map((box) => box.right));
    const bottom = Math.max(...boxes.map((box) => box.bottom));
    return new DOMRect(left, top, right - left, bottom - top);
}

function fontsFor(parts: HTMLElement[]) {
    if (!document.fonts) return Promise.resolve();
    const fonts = parts.filter((part) => !(part instanceof HTMLImageElement)).map((part) => getComputedStyle(part).font);
    return Promise.all(fonts.map((font) => document.fonts.load(font).catch(() => []))).then(() => undefined);
}

function imagesIn(parts: HTMLElement[]) {
    const images = parts.filter((part): part is HTMLImageElement => part instanceof HTMLImageElement);
    return Promise.all(images.map((image) => image.decode().catch(() => undefined))).then(() => undefined);
}

/** Resolves when every font and picture in the hero is ready, or when waiting any longer would cost more than a late reveal. */
export function partsReady(parts: HTMLElement[], longestWaitMs: number) {
    const ready = Promise.all([fontsFor(parts), imagesIn(parts)]);
    const giveUp = new Promise((resolve) => setTimeout(resolve, Math.max(0, longestWaitMs - performance.now())));
    return Promise.race([ready, giveUp]);
}

function paintText(context: CanvasRenderingContext2D, part: HTMLElement, box: DOMRect, unitsPerPixel: number) {
    const style = getComputedStyle(part);
    const at = part.getBoundingClientRect();
    context.font = style.font;
    context.textBaseline = "alphabetic";
    const text = part.textContent ?? "";
    const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = context.measureText(text);
    const baseline = at.top + (at.height - ascent - descent) / 2 + ascent;
    context.save();
    context.scale(unitsPerPixel, unitsPerPixel);
    context.fillText(text, at.left - box.left, baseline - box.top);
    context.restore();
}

/** Paints the hero's pictures and words into one mask, in ink units, laid out as they sit on the page. */
export function paintMask(parts: HTMLElement[], box: DOMRect, unitsPerPixel: number) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(box.width * unitsPerPixel);
    canvas.height = Math.ceil(box.height * unitsPerPixel);
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return null;
    context.fillStyle = "#000";
    parts.forEach((part) => {
        if (!(part instanceof HTMLImageElement)) return paintText(context, part, box, unitsPerPixel);
        const at = part.getBoundingClientRect();
        context.drawImage(part, (at.left - box.left) * unitsPerPixel, (at.top - box.top) * unitsPerPixel, at.width * unitsPerPixel, at.height * unitsPerPixel);
    });
    return context.getImageData(0, 0, canvas.width, canvas.height);
}
