import type { Writing } from "../content/writing";

const TICK_RADIUS = 5.5;

/** A word with a dot on it for every 12 milliseconds the pen spent there. */
export function PenSpeed({ writing }: { writing: Writing }) {
    return (
        <svg viewBox={writing.box.join(" ")} role="img" aria-label={`The word ${writing.text}, with dots along its strokes that crowd together at the turns and spread out on the long strokes.`} className="h-auto w-full overflow-visible">
            <path d={writing.outline} className="fill-muted/35 dark:fill-muted-dark/35" />
            {writing.ticks?.map(([x, y], index) => (
                <circle key={index} cx={x} cy={y} r={TICK_RADIUS} className="fill-primary" />
            ))}
        </svg>
    );
}
