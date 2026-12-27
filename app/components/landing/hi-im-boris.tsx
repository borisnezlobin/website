"use client";

import { useRef } from "react";
import { NEGATIVE_IN_DARK } from "@/app/components/whales/ink/ink-painter";
import { InkQuote } from "./hero/ink-quote";
import { useHeroReveal } from "./hero/use-hero-reveal";

const inkPart = { "data-hero-ink": "" };

// Hidden until the reveal settles; .hero-failsafe in globals.css shows it anyway if the script never runs.
const SETTLES_IN = "hero-failsafe opacity-0 transition-opacity duration-700 ease-out group-data-[hero=shown]/hero:opacity-100 print:opacity-100";

const HiImBoris = () => {
    const root = useRef<HTMLDivElement>(null);
    const ink = useRef<HTMLCanvasElement>(null);
    const phase = useHeroReveal(root, ink);

    return (
        <div
            ref={root}
            data-hero={phase}
            className="group/hero h-[100svh] relative top-[2rem] items-center w-full flex flex-col justify-center p-4 print:h-auto print:relative print:top-0 print:p-0 print:mb-2"
        >
            <div className="relative flex flex-col items-center">
                <img
                    {...inkPart}
                    src="/whale-assets/uptotheright.webp"
                    alt=""
                    aria-hidden
                    width={1048}
                    height={547}
                    fetchPriority="high"
                    decoding="async"
                    data-whale-hero
                    className={`${NEGATIVE_IN_DARK} ${SETTLES_IN} pointer-events-none select-none absolute z-0 max-w-none w-[132%] md:w-[min(680px,90vw)] lg:w-[780px] left-1/4 -translate-x-1/2 md:-translate-x-[50%] bottom-[72%] md:bottom-[8%] print:hidden`}
                />
                <p className={`${SETTLES_IN} md:hidden text-base relative left-[87px] bottom-[64px] emph z-10 rounded-t-lg px-4 py-1 print:z-20 print:!bg-transparent`}>
                    <span {...inkPart} className="emph">Hi, I&rsquo;m</span>
                </p>
                <h1 className={`${SETTLES_IN} md:hidden text-8xl relative left-[min(1rem,(100vw_-_100%)/2)] bottom-9 font-bold edo z-10 text-center rounded-lg px-4 pb-3 py-1 idolic-signature-type`}>
                    <span {...inkPart} className="idolic-signature-type">Boris.</span>
                </h1>
                <h1 className={`${SETTLES_IN} hidden md:block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold edo z-10 text-center print:text-5xl print:mt-0 print:mb-1`}>
                    <span {...inkPart} className="text-muted dark:text-muted dark font-normal text-4xl relative left-4">
                        I&rsquo;m
                    </span>
                    <span {...inkPart} className="idolic-signature-type">
                        Boris.
                    </span>
                </h1>
            </div>
            <div className={`${SETTLES_IN} hidden relative w-96 md:flex justify-center print:hidden z-10 px-4 py-1`}>
                <InkQuote />
            </div>
            <div aria-hidden className="pointer-events-none absolute top-0 h-full overflow-x-clip z-20 print:hidden">
                <canvas ref={ink} hidden className={`${NEGATIVE_IN_DARK} absolute`} />
            </div>
        </div>
    );
};

export { HiImBoris };
