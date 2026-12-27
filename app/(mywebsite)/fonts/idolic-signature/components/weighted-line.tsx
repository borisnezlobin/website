"use client";

import { useState } from "react";
import { WriteLine } from "../../components/write-line";

const LIGHTEST = 400;
const HEAVIEST = 700;

/** Room for the swashes that reach outside a letter's own box. */
const SWASH_SPACING = "-ml-[0.35em] w-[calc(100%+0.35em)] pl-[0.35em] pt-[0.3em] leading-[1.35]";

/** A line to type into, with a slider that runs along the face's weight axis. */
export function WeightedLine() {
    const [weight, setWeight] = useState(LIGHTEST);
    return (
        <>
            <div className="idolic-signature-type mt-8" style={{ fontWeight: weight }}>
                <WriteLine label="Type in idolic Signature" spacing={SWASH_SPACING} />
            </div>
            <label className="mt-4 flex w-full max-w-md items-center gap-4 text-muted dark:text-muted-dark">
                Weight
                <input
                    type="range"
                    min={LIGHTEST}
                    max={HEAVIEST}
                    value={weight}
                    onChange={(event) => setWeight(event.target.valueAsNumber)}
                    className="h-11 min-w-0 flex-1 cursor-pointer accent-primary dark:accent-primary-dark"
                />
                <output className="w-8 text-end tabular-nums">{weight}</output>
            </label>
        </>
    );
}
