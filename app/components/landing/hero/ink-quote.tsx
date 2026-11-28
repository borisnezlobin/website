"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NEGATIVE_IN_DARK } from "@/app/components/whales/ink/ink-painter";
import { onReveal } from "./hero-signal";
import { useInkWipe, WIPE_EDGE_PX, WIPE_IDLE_FRONT, WIPE_PAD_X, WIPE_PAD_Y } from "./use-ink-wipe";

const QUOTES = [
    "I build cool things.",
    "I solve problems.",
    "Writing cool stuff!",
    "Working on secret tech @ UC Berkeley!",
    "Tokenmaxxer? I barely know her.",
    "Drop the “The.”",
    "IEOR & Applied Mathematics, 2029",
    "Boris had a farm, studying I-E-O-R.",
    "@b_nezlobin on Twitter.",
    "1% better every day.",
    "Staying hydrated, ish.",
    "Are you gonna finish that?",
    "/photography!",
];

const QUOTE_SHOWN_MS = 4000;

type Words = { incoming: string; outgoing: string; wiping: boolean };

function anotherQuote(shown: string) {
    const others = QUOTES.filter((quote) => quote !== shown);
    return others[Math.floor(Math.random() * others.length)];
}

function prefersStillness() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const OLD_WORDS_MASK = `linear-gradient(to right, transparent var(--front), #000 calc(var(--front) + ${WIPE_EDGE_PX}px))`;
const NEW_WORDS_MASK = `linear-gradient(to right, #000 calc(var(--front) - ${WIPE_EDGE_PX}px), transparent var(--front))`;

/** A rotating one-liner that the writing page's ink scribbles over from left to right as it changes. */
export function InkQuote({ className = "" }: { className?: string }) {
    const stack = useRef<HTMLParagraphElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const [words, setWords] = useState<Words>({ incoming: QUOTES[0], outgoing: "", wiping: false });
    const [revealed, setRevealed] = useState(false);
    const wipe = useInkWipe(stack, canvas);

    useEffect(() => onReveal(() => setRevealed(true)), []);

    useEffect(() => {
        if (!revealed) return;
        setWords((shown) => ({ ...shown, outgoing: "", wiping: true }));
        const timer = setInterval(() => {
            setWords((shown) => (shown.wiping ? shown : { incoming: anotherQuote(shown.incoming), outgoing: shown.incoming, wiping: true }));
        }, QUOTE_SHOWN_MS);
        return () => clearInterval(timer);
    }, [revealed]);

    useLayoutEffect(() => {
        if (!words.wiping) return;
        const finish = () => setWords((shown) => ({ ...shown, outgoing: "", wiping: false }));
        if (prefersStillness()) return finish();
        wipe(finish);
    }, [words.wiping, words.incoming, wipe]);

    return (
        <p
            ref={stack}
            className={`emph relative grid text-xl text-center whitespace-nowrap ${className}`}
            style={{ ["--front" as string]: WIPE_IDLE_FRONT }}
        >
            <span aria-hidden className="[grid-area:1/1]" style={{ maskImage: OLD_WORDS_MASK, WebkitMaskImage: OLD_WORDS_MASK }}>
                <span data-wipe-words className="emph">{words.outgoing}</span>
            </span>
            <span className="[grid-area:1/1]" style={{ maskImage: NEW_WORDS_MASK, WebkitMaskImage: NEW_WORDS_MASK }}>
                <span data-wipe-words className="emph">{words.incoming}</span>
            </span>
            <canvas
                ref={canvas}
                aria-hidden
                className={`pointer-events-none absolute print:hidden ${NEGATIVE_IN_DARK}`}
                style={{ left: -WIPE_PAD_X, right: -WIPE_PAD_X, top: -WIPE_PAD_Y, bottom: -WIPE_PAD_Y, width: `calc(100% + ${WIPE_PAD_X * 2}px)`, height: `calc(100% + ${WIPE_PAD_Y * 2}px)` }}
            />
        </p>
    );
}
