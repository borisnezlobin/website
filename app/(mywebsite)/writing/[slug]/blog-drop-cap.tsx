"use client";

import { useEffect } from "react";

type Tune = { size: number; nudge: number; hoffset: number };

// I tuned these by hand for Vectra. fonts-src/bn-text/display-proto/script2/drop_cap_tunes.py fits them to idolic Signature.
const CONFIG: Record<string, Tune> = {
    A: { size: 3.40, nudge: -0.49, hoffset: -0.23 },
    B: { size: 2.95, nudge: 0.26, hoffset: -1.45 },
    C: { size: 3.60, nudge: -0.57, hoffset: 0.00 },
    D: { size: 3.10, nudge: -0.15, hoffset: -0.74 },
    E: { size: 3.49, nudge: -0.46, hoffset: -0.25 },
    F: { size: 3.03, nudge: -0.42, hoffset: -0.47 },
    G: { size: 3.30, nudge: 0.50, hoffset: -0.16 },
    H: { size: 3.45, nudge: -0.02, hoffset: -0.02 },
    I: { size: 3.60, nudge: -0.62, hoffset: -0.55 },
    J: { size: 2.87, nudge: -0.47, hoffset: -0.60 },
    K: { size: 3.92, nudge: -0.90, hoffset: -0.27 },
    L: { size: 3.66, nudge: -0.50, hoffset: 0.00 },
    M: { size: 3.70, nudge: -0.52, hoffset: -0.90 },
    N: { size: 3.80, nudge: -0.50, hoffset: -1.40 },
    O: { size: 3.70, nudge: -0.18, hoffset: -1.13 },
    P: { size: 3.30, nudge: -0.05, hoffset: -0.30 },
    Q: { size: 3.54, nudge: -0.15, hoffset: -1.01 },
    R: { size: 3.20, nudge: 0.00, hoffset: -1.03 },
    S: { size: 2.95, nudge: 0.41, hoffset: -0.33 },
    T: { size: 3.40, nudge: -0.54, hoffset: -0.96 },
    U: { size: 3.18, nudge: 0.40, hoffset: -0.11 },
    V: { size: 3.50, nudge: -0.34, hoffset: -0.17 },
    W: { size: 3.61, nudge: -0.14, hoffset: -0.24 },
    X: { size: 4.12, nudge: -1.02, hoffset: -0.69 },
    Y: { size: 3.40, nudge: -0.32, hoffset: -0.22 },
    Z: { size: 3.70, nudge: 0.20, hoffset: -0.43 },
};
const DEFAULT_TUNE: Tune = { size: 3.1, nudge: 0, hoffset: 0 };
const GAP_EM = 0.4;


function findFirstLetter(p: Element) {
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
        const text = node.textContent ?? "";
        const i = text.search(/\S/);
        if (i !== -1) return { node: node as Text, index: i, char: text[i] };
    }
    return null;
}

function buildCap(letter: string, tune: Tune, bodyPx: number): HTMLSpanElement | null {
    const fontPx = tune.size * bodyPx;
    const font = `${fontPx}px 'idolic Signature', serif`;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.font = font;
    const m = ctx.measureText(letter);
    const pad = fontPx * 0.04;
    const w = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight + pad * 2);
    const h = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent + pad * 2);
    const dpr = Math.max(2, window.devicePixelRatio || 1);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.font = font;
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#000";
    ctx.fillText(letter, m.actualBoundingBoxLeft + pad, m.actualBoundingBoxAscent + pad);
    const url = canvas.toDataURL();

    const cw = canvas.width, chh = canvas.height;
    const alpha = ctx.getImageData(0, 0, cw, chh).data;
    // Fine enough to catch strokes that thin to a hairline as the pen lifts.
    const rows = 128, thr = 40;
    const re: number[] = [];
    for (let r = 0; r <= rows; r++) {
        const yy = Math.min(chh - 1, Math.round((r / rows) * chh));
        let rx = 0;
        for (let px = cw - 1; px >= 0; px--) { if (alpha[(yy * cw + px) * 4 + 3] > thr) { rx = px + 1; break; } }
        re.push(rx);
    }

    const hangPx = Math.max(0, -tune.nudge * bodyPx);
    const cut = Math.min(rows, Math.ceil((hangPx / h) * rows));
    const edgeAtCut = re[cut] ?? 0;
    for (let r = 0; r < cut; r++) re[r] = Math.min(re[r], edgeAtCut);

    const pts = re.map((rx, r) => `${((rx / cw) * 100).toFixed(1)}% ${((r / rows) * 100).toFixed(1)}%`);
    const shape = `polygon(0% 0%, ${pts.join(", ")}, 0% 100%) border-box`;

    const cap = document.createElement("span");
    cap.setAttribute("aria-hidden", "true");
    const s = cap.style;
    s.setProperty("float", "left");
    s.setProperty("width", `${w}px`);
    s.setProperty("height", `${h}px`);
    s.setProperty("background-color", "var(--primary)");
    s.setProperty("mask", `url(${url}) 0 0 / ${w}px ${h}px no-repeat`);
    s.setProperty("-webkit-mask", `url(${url}) 0 0 / ${w}px ${h}px no-repeat`);
    s.setProperty("shape-outside", shape);
    s.setProperty("shape-margin", `${GAP_EM}em`);
    s.setProperty("margin-left", `${tune.hoffset}em`);
    s.setProperty("margin-right", `${GAP_EM}em`);
    s.setProperty("margin-top", `${tune.nudge}em`);
    return cap;
}

function srOnlyLetter(letter: string): HTMLSpanElement {
    const el = document.createElement("span");
    el.textContent = letter;
    const s = el.style;
    s.setProperty("position", "absolute");
    s.setProperty("width", "1px");
    s.setProperty("height", "1px");
    s.setProperty("overflow", "hidden");
    s.setProperty("clip", "rect(0 0 0 0)");
    s.setProperty("white-space", "nowrap");
    return el;
}

function wrapLedeWord(node: Text, before: string, rest: string) {
    const parent = node.parentNode as Node;
    const sp = rest.search(/\s/);
    const word = document.createElement("span");
    word.className = "blog-lede-word";
    word.textContent = sp === -1 ? rest : rest.slice(0, sp);
    const afterNode = document.createTextNode(sp === -1 ? "" : rest.slice(sp));
    node.textContent = before;
    parent.insertBefore(afterNode, node.nextSibling);
    parent.insertBefore(word, afterNode);
}

function enhance(p: HTMLElement, fullLede: boolean) {
    if (p.dataset.leded === "1") return;
    const info = findFirstLetter(p);
    if (!info || !/[a-z]/i.test(info.char)) return;
    const bodyPx = parseFloat(getComputedStyle(p).fontSize) || 19;
    const cap = buildCap(info.char, CONFIG[info.char.toUpperCase()] ?? DEFAULT_TUNE, bodyPx);
    if (!cap) return;
    p.dataset.leded = "1";

    const node = info.node;
    const text = node.textContent ?? "";
    const before = text.slice(0, info.index);
    const rest = text.slice(info.index + 1);

    if (fullLede) {
        wrapLedeWord(node, before, rest);
        p.classList.add("blog-lede");
    } else {
        node.textContent = before + rest;
    }

    p.insertBefore(srOnlyLetter(info.char), p.firstChild);
    p.insertBefore(cap, p.firstChild);
}

// Obsidian exports wrap paragraphs in .el-p and sections in .heading-children; Gasp exports bare siblings in <article>.
const OPENER_SELECTOR = ".el-p:first-of-type > p, article > p:first-of-type";

function obsidianSectionOpeners(root: Element): HTMLElement[] {
    return Array.from(root.querySelectorAll(".heading-children"))
        .filter((hc) => /^H[12]$/.test(hc.previousElementSibling?.tagName ?? ""))
        .map((hc) => hc.querySelector<HTMLElement>(".el-p:first-of-type > p"))
        .filter((p): p is HTMLElement => p !== null);
}

function gaspSectionOpeners(root: Element): HTMLElement[] {
    return Array.from(root.querySelectorAll<HTMLElement>("article > :is(h1, h2) + p"));
}

function enhanceArticle(root: Element) {
    const opener = root.querySelector<HTMLElement>(OPENER_SELECTOR);
    if (opener) enhance(opener, true);

    [...obsidianSectionOpeners(root), ...gaspSectionOpeners(root)]
        .filter((p) => p !== opener)
        .forEach((p) => enhance(p, false));
}

export function BlogDropCap() {
    useEffect(() => {
        let cancelled = false;
        (async () => {
            try { await document.fonts.load("48px 'idolic Signature'", "ABCDEFGHIJKLMNOPQRSTUVWXYZ"); } catch { /* ignore */ }
            if (cancelled) return;
            const root = document.querySelector(".blog-article");
            if (root) enhanceArticle(root);
        })();
        return () => { cancelled = true; };
    }, []);

    return null;
}
