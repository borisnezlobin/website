/** A line to type into, in idolic at display size, with the film's crimson caret. */
export function WriteLine() {
    return (
        <textarea
            rows={2}
            spellCheck={false}
            aria-label="Type in idolic"
            placeholder="Write the next one."
            className="w-full resize-none bg-transparent text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.15] border-b border-muted/30 pb-2 text-light caret-idolic-caret outline-none transition-colors focus:border-idolic-caret placeholder:text-muted dark:border-muted-dark/30 dark:text-dark dark:placeholder:text-muted-dark dark:focus:border-idolic-caret"
        />
    );
}
