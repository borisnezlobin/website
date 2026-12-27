import { useId, type CSSProperties } from "react";
import type { PenStroke, Writing } from "../content/writing";

const strokeTiming = ({ start, duration, pace }: PenStroke, slowdown: number) =>
    ({
        "--pen-start": `${Math.round(start * slowdown)}ms`,
        "--pen-duration": `${Math.round(duration * slowdown)}ms`,
        "--pen-pace": `linear(${pace.join(", ")})`,
    }) as CSSProperties;

/**
 * Text written out by the pen that drew the font. Each stroke's centre line uncovers the finished outline at the speed
 * the simulated hand moved, times `slowdown`. Under reduced motion it is simply there (globals.css, .pen-stroke).
 * Give it a new `key` to write it again.
 */
export function PenWriting({ writing, slowdown = 1, className = "" }: { writing: Writing; slowdown?: number; className?: string }) {
    const mask = useId();
    const [left, top, width, height] = writing.box;
    return (
        <svg viewBox={writing.box.join(" ")} className={className} role="img" aria-label={writing.text}>
            <mask id={mask} maskUnits="userSpaceOnUse" x={left} y={top} width={width} height={height}>
                {writing.strokes.map((stroke) => (
                    <path
                        key={`${stroke.start} ${stroke.line}`}
                        d={stroke.line}
                        pathLength={1}
                        strokeWidth={stroke.width}
                        className="pen-stroke fill-none stroke-white"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={strokeTiming(stroke, slowdown)}
                    />
                ))}
            </mask>
            <path d={writing.outline} mask={`url(#${mask})`} fill="currentColor" />
        </svg>
    );
}
