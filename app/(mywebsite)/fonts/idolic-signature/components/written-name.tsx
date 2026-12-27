"use client";

import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { filledButtonClass } from "@/app/components/button-styles";
import { FONT_COLUMN } from "../../components/font-section";
import type { Writing } from "../content/writing";
import { PenWriting } from "./pen-writing";

/** At the hand's own speed the full name takes eleven seconds, too long to wait for a heading. */
const NAME_SLOWDOWN = 0.6;

/** The face's name across the page, as its heading, written as the page opens and again on request. */
export function WrittenName({ writing }: { writing: Writing }) {
    const [take, setTake] = useState(0);
    return (
        <section aria-labelledby="face-name" className={`${FONT_COLUMN} flex min-h-[min(44rem,calc(100svh-9rem))] flex-col justify-center gap-12 py-12`}>
            <h1 id="face-name">
                <PenWriting key={take} writing={writing} slowdown={NAME_SLOWDOWN} className="h-auto w-full overflow-visible text-light dark:text-dark" />
            </h1>
            <button type="button" onClick={() => setTake(take + 1)} className={`${filledButtonClass} self-start motion-reduce:hidden`}>
                <ArrowCounterClockwiseIcon size={18} weight="bold" aria-hidden />
                Write it again
            </button>
        </section>
    );
}
