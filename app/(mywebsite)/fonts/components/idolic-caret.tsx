/**
 * The launch film's caret: crimson, 0.15 em wide, from 1.02 em above the baseline to 0.26 em below it, blinking
 * once a second. It holds solid for people who ask for reduced motion.
 */
export function IdolicCaret({ className = "" }: { className?: string }) {
    return (
        <span
            aria-hidden="true"
            className={`ml-[0.05em] inline-block h-[1.28em] w-[0.15em] bg-idolic-caret align-[-0.26em] animate-caret-blink motion-reduce:animate-none ${className}`}
        />
    );
}
