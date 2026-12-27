export type LanguageLine = { lang: string; language: string; text: string };

/** A sentence in each of several languages, at display size. */
export function LanguageLines({ lines }: { lines: LanguageLine[] }) {
    return (
        <dl className="flex flex-col gap-8 md:gap-10">
            {lines.map(({ lang, language, text }) => (
                <div key={lang} className="grid gap-1 md:grid-cols-[7rem_minmax(0,1fr)] md:items-baseline md:gap-6">
                    <dt className="idolic-type text-base text-muted dark:text-muted-dark">{language}</dt>
                    <dd lang={lang} className="text-[clamp(2.25rem,5.4vw,4rem)] leading-[1.35] text-light dark:text-dark">{text}</dd>
                </div>
            ))}
        </dl>
    );
}
