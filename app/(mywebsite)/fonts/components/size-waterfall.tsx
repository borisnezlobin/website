import type { ReactNode } from "react";
import { WATERFALL } from "../content/specimen";

/** The pangram from display size down to caption size, then `children`, if any: a passage at the blog's reading size. */
export function SizeWaterfall({ children }: { children?: ReactNode }) {
    return (
        <div className="flex flex-col gap-10">
            <dl className="flex flex-col gap-5">
                {WATERFALL.map(({ size, text }) => (
                    <div key={size} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-4">
                        <dt className="text-right text-sm tabular-nums text-muted dark:text-muted-dark">{size}</dt>
                        <dd className="text-light dark:text-dark" style={{ fontSize: size, lineHeight: 1.2 }}>
                            {text}
                        </dd>
                    </div>
                ))}
            </dl>
            {children}
        </div>
    );
}
