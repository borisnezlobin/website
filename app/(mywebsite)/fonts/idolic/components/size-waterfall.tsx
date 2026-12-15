import { READING_SAMPLE, WATERFALL } from "../content/specimen";

/** The pangram from display size down to caption size, then a paragraph at the blog's reading size (19 px, 1.8) that ends in the Italic. */
export function SizeWaterfall() {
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
            <p className="max-w-[36em] text-light dark:text-dark" style={{ fontSize: 19, lineHeight: 1.8 }}>
                {READING_SAMPLE.roman}
                <em>{READING_SAMPLE.italic}</em>
            </p>
        </div>
    );
}
