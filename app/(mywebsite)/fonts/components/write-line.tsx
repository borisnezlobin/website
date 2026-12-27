/** A line to type into, in the page's idolic face at display size, with the film's crimson caret. A text field cuts off ink outside its padding, so a face with swashes asks for more `spacing`. */
export function WriteLine({ label, spacing = "w-full leading-[1.15]" }: { label: string; spacing?: string }) {
    return (
        <div className="border-b border-muted/30 transition-colors focus-within:border-idolic-caret dark:border-muted-dark/30 dark:focus-within:border-idolic-caret">
            <textarea
                rows={2}
                spellCheck={false}
                aria-label={label}
                placeholder="Type something."
                className={`${spacing} block resize-none bg-transparent pb-2 text-[clamp(2.25rem,6vw,4.5rem)] text-light caret-idolic-caret outline-none placeholder:text-muted dark:text-dark dark:placeholder:text-muted-dark`}
            />
        </div>
    );
}
