"use client";

import { useState, type PointerEvent } from "react";
import { IdolicName } from "../../components/idolic-wordmark";
import { FONT_COLUMN } from "../../components/font-section";
import type { IdolicFace } from "../../lib/face";

const LIGHTEST = 400;
const HEAVIEST = 700;

/** Where the pointer sits across the hero, from the left edge to the right, as a weight on the face's axis. */
function weightAt(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const across = Math.min(Math.max((event.clientX - bounds.left) / bounds.width, 0), 1);
    return Math.round(LIGHTEST + across * (HEAVIEST - LIGHTEST));
}

/**
 * The face's name at display size, as the page's heading. Its weight follows the pointer across the hero, from 400
 * at the left edge to 700 at the right, and stays where the pointer left it.
 */
export function WeightHero({ face }: { face: IdolicFace }) {
    const [weight, setWeight] = useState(HEAVIEST);
    return (
        <section
            aria-labelledby="face-name"
            onPointerMove={(event) => setWeight(weightAt(event))}
            className="flex min-h-[45svh] touch-pan-y md:min-h-[min(65svh,40rem)] select-none items-end pb-10"
        >
            <div className={`${FONT_COLUMN} flex items-end justify-between gap-6`}>
                <h1
                    id="face-name"
                    className="text-[clamp(3.5rem,14vw,13rem)] leading-[0.9] text-light dark:text-dark"
                    style={{ fontWeight: weight }}
                >
                    <IdolicName face={face} />
                </h1>
                <p aria-hidden className="shrink-0 pb-3 text-sm tabular-nums text-muted dark:text-muted-dark">
                    {weight}
                </p>
            </div>
        </section>
    );
}
