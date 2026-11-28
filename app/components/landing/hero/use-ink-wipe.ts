"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { cloudFromMask } from "@/app/components/whales/ink/ink-mask-cloud";
import { makeInkSketch, type InkSketch } from "@/app/components/whales/ink/ink-sketch";
import { INK_STYLES, type InkStyle } from "@/app/components/whales/ink/ink-style";
import { paintMask } from "./hero-parts";
import { eased, inkBeat } from "./ink-timing";

export const WIPE_MS = 1875;
export const WIPE_PAD_X = 40;
export const WIPE_PAD_Y = 24;
/** Width of the soft edge where old words fade out and new ones fade in. */
export const WIPE_EDGE_PX = 24;
/** Where the wipe front parks when no wipe is running: far past the words' right end, so only the new words show. */
export const WIPE_IDLE_FRONT = "100000px";

const SCRIBBLE_LEAD_PX = 16;
const SCRIBBLE_TRAIL_PX = 120;
const POINT_SPACING_PX = 4;

const QUOTE_INK: InkStyle = {
    ...INK_STYLES.ranting,
    lineWidth: 0.7, accentChance: 0.3, degree: 2, nearPool: 12, longChance: 0.03, maxSpan: 60,
    scatter: 2.5, density: 0.7, paleRelief: 0, flashCount: 8, flashChance: 0.5, flashDistance: 16,
    nodeChance: 0.04, nodeRadius: 1.2, symbolCount: 5, symbolSize: [6, 12], symbolWeight: 1.2,
    displace: 1, eyeSize: 0, chromatic: 1, bandChance: 0.3, bandCount: 1, bandThickness: [2, 8],
    bandShift: 4, smearChance: 0, smearCount: 0, smearLength: 0, seed: 83,
};

type Wipe = { sketch: InkSketch; scribble: HTMLCanvasElement; out: CanvasRenderingContext2D; startX: number; endX: number };

function prepareWipe(stack: HTMLElement, canvas: HTMLCanvasElement): Wipe | null {
    const out = canvas.getContext("2d");
    const scribble = document.createElement("canvas");
    const words = Array.from(stack.querySelectorAll<HTMLElement>("[data-wipe-words]")).filter((words) => words.textContent);
    const stackBox = stack.getBoundingClientRect();
    if (!out || !words.length || !stackBox.width) return null;
    const mask = paintMask(words, stackBox, 1);
    if (!mask) return null;
    const cloud = cloudFromMask(mask, { name: "quote", spacing: POINT_SPACING_PX, margin: [WIPE_PAD_X, WIPE_PAD_Y], seed: QUOTE_INK.seed });
    const ratio = window.devicePixelRatio || 1;
    canvas.width = scribble.width = Math.round(cloud.size[0] * ratio);
    canvas.height = scribble.height = Math.round(cloud.size[1] * ratio);
    return { sketch: makeInkSketch(cloud, QUOTE_INK), scribble, out, startX: -SCRIBBLE_LEAD_PX, endX: stackBox.width + SCRIBBLE_TRAIL_PX };
}

// The scribble lives only in a band just behind (left of) the front, so the
// old words are eaten at the front and the new ones come out of the ink behind it.
function maskToBand(out: CanvasRenderingContext2D, front: number) {
    const { width, height } = out.canvas;
    const ratio = window.devicePixelRatio || 1;
    const at = (px: number) => (front + WIPE_PAD_X + px) * ratio;
    const band = out.createLinearGradient(at(-SCRIBBLE_TRAIL_PX), 0, at(SCRIBBLE_LEAD_PX), 0);
    band.addColorStop(0, "rgba(0,0,0,0)");
    band.addColorStop(0.4, "rgba(0,0,0,1)");
    band.addColorStop(0.75, "rgba(0,0,0,1)");
    band.addColorStop(1, "rgba(0,0,0,0)");
    out.save();
    out.globalCompositeOperation = "destination-in";
    out.fillStyle = band;
    out.fillRect(0, 0, width, height);
    out.restore();
}

function paintWipe(wipe: Wipe, elapsed: number, lastBeat: number) {
    const beat = inkBeat(elapsed);
    const scribble = wipe.scribble.getContext("2d");
    if (beat !== lastBeat && scribble) wipe.sketch.paint(scribble, beat, 1);
    const front = wipe.startX + (wipe.endX - wipe.startX) * eased(Math.min(1, elapsed / WIPE_MS));
    wipe.out.clearRect(0, 0, wipe.out.canvas.width, wipe.out.canvas.height);
    wipe.out.drawImage(wipe.scribble, 0, 0);
    maskToBand(wipe.out, front);
    return { beat, front };
}

/** Runs a left-to-right ink wipe across the words inside `stack` each time `run` is called. */
export function useInkWipe(stackRef: RefObject<HTMLElement | null>, canvasRef: RefObject<HTMLCanvasElement | null>) {
    const request = useRef(0);

    useEffect(() => () => cancelAnimationFrame(request.current), []);

    return useCallback((onDone: () => void) => {
        const stack = stackRef.current;
        const canvas = canvasRef.current;
        cancelAnimationFrame(request.current);
        const wipe = stack && canvas ? prepareWipe(stack, canvas) : null;
        if (!stack || !wipe) {
            stack?.style.setProperty("--front", WIPE_IDLE_FRONT);
            onDone();
            return;
        }
        const started = performance.now();
        let lastBeat = -1;
        const step = (now: number) => {
            const elapsed = now - started;
            const painted = paintWipe(wipe, elapsed, lastBeat);
            lastBeat = painted.beat;
            stack.style.setProperty("--front", `${painted.front}px`);
            if (elapsed < WIPE_MS) {
                request.current = requestAnimationFrame(step);
                return;
            }
            wipe.out.canvas.width = 0;
            stack.style.setProperty("--front", WIPE_IDLE_FRONT);
            onDone();
        };
        stack.style.setProperty("--front", `${wipe.startX}px`);
        request.current = requestAnimationFrame(step);
    }, [stackRef, canvasRef]);
}
