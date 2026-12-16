"use client";

import { useState, type PointerEvent } from "react";
import { IdolicName } from "../../components/idolic-wordmark";
import { FONT_COLUMN } from "../../components/font-section";
import type { IdolicFace } from "../../lib/face";

const LIGHTEST = 400;
const HEAVIEST = 700;

/** Where the pointer sits across the band, from the left edge to the right, as a weight on the face's axis. */
function weightAt(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const across = Math.min(Math.max((event.clientX - bounds.left) / bounds.width, 0), 1);
    return Math.round(LIGHTEST + across * (HEAVIEST - LIGHTEST));
}

/**
 * The face's name at display size, as the page's heading. Its weight follows the pointer across the band, from 400
 * at the left edge to 700 at the right, and stays where the pointer left it.
 */
export function WeightName({ face }: { face: IdolicFace }) {
    const [weight, setWeight] = useState(HEAVIEST);
    return (
        <section
            aria-labelledby="face-name"
            onPointerMove={(event) => setWeight(weightAt(event))}
            className="touch-pan-y select-none py-10 md:py-16"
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
