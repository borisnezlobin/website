import { ReadingPassage } from "../../components/reading-passage";

/** idolic Sans as it is meant to be used: a title in the Bold over idolic Serif's reading sample. */
export function PairingSample() {
    return (
        <article className="flex max-w-[36em] flex-col gap-4">
            <h3 className="text-4xl font-bold leading-tight text-light dark:text-dark sm:text-5xl">The bench by the creek</h3>
            <ReadingPassage className="idolic-type" />
        </article>
    );
}
