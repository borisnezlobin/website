"use client";

import { useEffect, useState, type RefObject } from "react";
import { cloudFromMask } from "@/app/components/whales/ink/ink-mask-cloud";
import { makeInkSketch, type InkSketch } from "@/app/components/whales/ink/ink-sketch";
import { INK_STYLES, type InkStyle } from "@/app/components/whales/ink/ink-style";
import { flockFromWhale } from "./flock-seeds";
import { partsReady, paintMask, unionOf, visibleParts } from "./hero-parts";
import { announceReveal, releaseFlock } from "./hero-signal";
import { eased, inkBeat } from "./ink-timing";

export type HeroPhase = "waiting" | "inking" | "shown";

const LONGEST_WAIT_MS = 700;
// Matches the delay on .hero-failsafe in globals.css, after which CSS shows the hero by itself.
const FAILSAFE_MS = 2500;
const INK_ON_MS = 450;
const SETTLE_MS = 700;
const REVEAL_STEPS = 12;
const WHALE_UNITS = 1048;
const TEXT_ONLY_UNITS = 1.5;
const MARGIN_UNITS = 170;
const POINT_SPACING_UNITS = 18;

const HERO_INK: InkStyle = { ...INK_STYLES.ranting, eyeSize: 0 };

type InkRun = { sketch: InkSketch; context: CanvasRenderingContext2D };

function prefersStillness() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function whaleIn(parts: HTMLElement[]) {
    return parts.find((part): part is HTMLImageElement => part instanceof HTMLImageElement) ?? null;
}

function unitsPerPixel(parts: HTMLElement[]) {
    const whale = whaleIn(parts);
    const width = whale?.getBoundingClientRect().width;
    return width ? WHALE_UNITS / width : TEXT_ONLY_UNITS;
}

function placeCanvas(canvas: HTMLCanvasElement, root: HTMLElement, box: DOMRect, units: number) {
    const rootBox = root.getBoundingClientRect();
    const margin = MARGIN_UNITS / units;
    const width = box.width + margin * 2;
    const height = box.height + margin * 2;
    // The canvas sits in a frame one viewport wide that clips it across, so
    // the ink's margin never widens the page on a phone.
    const frame = canvas.parentElement;
    if (frame) Object.assign(frame.style, { left: `${-rootBox.left}px`, width: `${document.documentElement.clientWidth}px` });
    Object.assign(canvas.style, {
        left: `${box.left - margin}px`,
        top: `${box.top - rootBox.top - margin}px`,
        width: `${width}px`,
        height: `${height}px`,
    });
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.hidden = false;
}

function prepareInk(root: HTMLElement, canvas: HTMLCanvasElement, parts: HTMLElement[]): InkRun | null {
    const context = canvas.getContext("2d");
    if (!context || !parts.length) return null;
    const box = unionOf(parts);
    const units = unitsPerPixel(parts);
    const mask = paintMask(parts, box, units);
    if (!mask) return null;
    const cloud = cloudFromMask(mask, { name: "hero", spacing: POINT_SPACING_UNITS, margin: MARGIN_UNITS, seed: HERO_INK.seed });
    placeCanvas(canvas, root, box, units);
    return { sketch: makeInkSketch(cloud, HERO_INK), context };
}

function inkAmount(elapsed: number) {
    if (elapsed < INK_ON_MS) return eased(elapsed / INK_ON_MS);
    return 1 - eased(Math.min(1, (elapsed - INK_ON_MS) / SETTLE_MS));
}

function release(parts: HTMLElement[]) {
    const whale = whaleIn(parts);
    const flock = whale ? flockFromWhale(whale) : null;
    if (flock) releaseFlock(flock);
    announceReveal();
}

function runInk(run: InkRun, onSettle: () => void) {
    const started = performance.now();
    let lastKey = "";
    let settled = false;
    let request = 0;
    const step = (now: number) => {
        const elapsed = now - started;
        if (!settled && elapsed >= INK_ON_MS) {
            settled = true;
            onSettle();
        }
        const rung = Math.round(inkAmount(elapsed) * REVEAL_STEPS);
        const key = `${inkBeat(elapsed)}:${rung}`;
        if (key !== lastKey) {
            lastKey = key;
            run.sketch.paint(run.context, inkBeat(elapsed), rung / REVEAL_STEPS);
        }
        if (elapsed < INK_ON_MS + SETTLE_MS) {
            request = requestAnimationFrame(step);
            return;
        }
        run.context.canvas.hidden = true;
        run.context.canvas.width = 0;
        run.context.canvas.removeAttribute("style");
        run.context.canvas.parentElement?.removeAttribute("style");
    };
    request = requestAnimationFrame(step);
    return () => cancelAnimationFrame(request);
}

/**
 * Holds the hero back until its fonts and whale are ready (never longer than
 * LONGEST_WAIT_MS after navigation), then inks it on with the writing page's
 * scribble and lets the real whale and words settle in underneath.
 */
export function useHeroReveal(rootRef: RefObject<HTMLElement | null>, canvasRef: RefObject<HTMLCanvasElement | null>) {
    const [phase, setPhase] = useState<HeroPhase>("waiting");

    useEffect(() => {
        const root = rootRef.current;
        const canvas = canvasRef.current;
        if (!root || !canvas) return;
        const parts = visibleParts(root);
        let stop = () => {};
        let cancelled = false;
        const show = () => {
            setPhase("shown");
            release(parts);
        };
        if (performance.now() >= FAILSAFE_MS) {
            show();
            return;
        }
        partsReady(parts, LONGEST_WAIT_MS).then(() => {
            if (cancelled) return;
            const run = prefersStillness() ? null : prepareInk(root, canvas, parts);
            if (!run) return show();
            setPhase("inking");
            stop = runInk(run, show);
        });
        return () => {
            cancelled = true;
            stop();
        };
    }, [rootRef, canvasRef]);

    return phase;
}
