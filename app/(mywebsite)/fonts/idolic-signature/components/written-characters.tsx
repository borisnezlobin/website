"use client";

import { useRef, useState } from "react";
import { GlyphButton } from "../../components/glyph-button";
import type { Writing } from "../content/writing";
import { PenWriting } from "./pen-writing";

export type CharacterRows = { label: string; rows: string[] };
type Characters = Record<string, Writing>;

const SLOWED_TO_FOLLOW = 2.2;

const loadCharacters = () => import("../content/writing/characters.json").then((file) => file.default as unknown as Characters);

/** The pen paths of every character, fetched the first time one is asked for. `first` is on the page from the start. */
function useWrittenCharacter(first: Writing) {
    const characters = useRef<Promise<Characters> | null>(null);
    const [shown, setShown] = useState(first.text);
    const [writing, setWriting] = useState(first);
    const latest = useRef(first.text);

    const show = (character: string) => {
        if (latest.current === character) return;
        latest.current = character;
        setShown(character);
        characters.current ??= loadCharacters();
        void characters.current.then((all) => {
            if (latest.current === character) setWriting(all[character]);
        });
    };
    return { shown, writing, show };
}

/** The character set. Pointing at, focusing or pressing a character writes it large, stroke by stroke. */
export function WrittenCharacters({ sets, first }: { sets: CharacterRows[]; first: Writing }) {
    const { shown, writing, show } = useWrittenCharacter(first);
    return (
        <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
            <div className="sticky top-16 z-10 flex h-56 items-center justify-center self-start rounded-xl bg-light-raised p-8 text-light dark:bg-dark-raised dark:text-dark md:top-20 md:aspect-square md:h-auto md:p-12">
                <PenWriting key={writing.text} writing={writing} slowdown={SLOWED_TO_FOLLOW} className="h-full w-full" />
            </div>
            <div className="flex flex-col gap-8">
                {sets.map(({ label, rows }) => (
                    <section key={label} aria-label={label} className="flex flex-col gap-3">
                        {rows.map((row) => (
                            <div key={row} className="flex flex-wrap">
                                {Array.from(row).map((character) => (
                                    <GlyphButton key={character} glyph={character} selected={character === shown} onSelect={show} />
                                ))}
                            </div>
                        ))}
                    </section>
                ))}
            </div>
        </div>
    );
}
