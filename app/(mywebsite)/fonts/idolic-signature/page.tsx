import { JsonLd } from "@/app/components/json-ld";
import { idolicSignature } from "../../../lib/fonts/idolic-signature";
import { DownloadFont } from "../components/download-font";
import { FONT_COLUMN, FontSection, FontSectionNote } from "../components/font-section";
import { PosterFigure } from "../components/poster-figure";
import { fontJsonLd, fontMetadata } from "../lib/font-seo";
import { LanguageLines } from "./components/language-lines";
import { PenSpeed } from "./components/pen-speed";
import { WeightedLine } from "./components/weighted-line";
import { WrittenCharacters } from "./components/written-characters";
import { WrittenName } from "./components/written-name";
import { IDOLIC_SIGNATURE } from "./content/face";
import { POSTERS } from "./content/posters";
import SPECIMEN from "./content/specimen.json";
import type { Writing } from "./content/writing";
import FIRST_CHARACTER from "./content/writing/first.json";
import NAME from "./content/writing/name.json";
import WHALE from "./content/writing/whale.json";

export const metadata = fontMetadata(IDOLIC_SIGNATURE);

/** idolic Signature's page. The face was made by simulating a pen, so the page plays the pen back: the name, then any character asked for, with the launch posters in between. */
export default function IdolicSignaturePage() {
    return (
        <main className={`idolic-type w-full pb-32 ${idolicSignature.variable}`}>
            <JsonLd data={fontJsonLd(IDOLIC_SIGNATURE)} />
            <WrittenName writing={NAME as unknown as Writing} />

            <div className={`${FONT_COLUMN} grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8`}>
                <PosterFigure poster={POSTERS.hand} priority sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5" />
                <PosterFigure poster={POSTERS.ishmael} priority sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7 md:mt-24" />
            </div>

            <FontSection id="download" title="Download" spacing="mt-20 md:mt-28">
                <div className="mt-6">
                    <DownloadFont face={IDOLIC_SIGNATURE} />
                </div>
            </FontSection>

            <FontSection id="write" title="Write something">
                <WeightedLine />
            </FontSection>

            <FontSection id="pen-speed" title="Pen speed">
                <FontSectionNote>
                    idolic Signature models the flow and speed of a pen handwriting every letter, for the most realistic handwritten font possible.
                </FontSectionNote>
                <div className="mt-12">
                    <PenSpeed writing={WHALE as unknown as Writing} />
                </div>
            </FontSection>

            <div className={`${FONT_COLUMN} mt-28 grid grid-cols-1 gap-6 md:mt-40 md:grid-cols-12 md:gap-8`}>
                <PosterFigure poster={POSTERS.letter} sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7" />
                <PosterFigure poster={POSTERS.name} sizes="(min-width: 768px) 35vw, 100vw" className="md:col-span-4 md:col-start-9 md:mt-48" />
            </div>

            <FontSection id="character-set" title="Character set">
                <div className="idolic-signature-type mt-10">
                    <WrittenCharacters sets={SPECIMEN.sets} first={FIRST_CHARACTER as unknown as Writing} />
                </div>
            </FontSection>

            <FontSection id="languages" title="Languages">
                <div className="idolic-signature-type mt-10">
                    <LanguageLines lines={SPECIMEN.sentences} />
                </div>
            </FontSection>
        </main>
    );
}
