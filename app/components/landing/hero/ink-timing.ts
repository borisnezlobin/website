/** The writing page's whale redraws its scribble this many times a second. */
export const INK_BEATS_PER_SECOND = 15;

export function inkBeat(elapsedMs: number) {
    return Math.floor((elapsedMs / 1000) * INK_BEATS_PER_SECOND);
}

export function eased(fraction: number) {
    if (fraction >= 1) return 1;
    if (fraction < 0.5) return 4 * fraction * fraction * fraction;
    return 1 - Math.pow(-2 * fraction + 2, 3) / 2;
}
