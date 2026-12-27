/** What fonts-src/bn-text/display-proto/script2/export_writing.py says about a piece of text: its finished outline, and how the pen wrote it. */
export type PenStroke = {
    line: string;
    width: number;
    start: number;
    duration: number;
    /** The share of the line covered at even steps of its duration. */
    pace: number[];
};
export type Writing = {
    text: string;
    outline: string;
    box: [number, number, number, number];
    strokes: PenStroke[];
    /** Where the pen was every 12 milliseconds. */
    ticks?: [number, number][];
};
