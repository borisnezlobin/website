import { JsonLd } from "@/app/components/json-ld";
import { idolicSignature } from "../../../lib/fonts/idolic-signature";
import { DownloadFont } from "../components/download-font";
import { FontSection, FontSectionNote } from "../components/font-section";
import { WriteLine } from "../components/write-line";
import { fontJsonLd, fontMetadata } from "../lib/font-seo";
import { LanguageLines } from "./components/language-lines";
import { PenSpeed } from "./components/pen-speed";
import { WrittenCharacters } from "./components/written-characters";
import { WrittenName } from "./components/written-name";
import { IDOLIC_SIGNATURE } from "./content/face";
import SPECIMEN from "./content/specimen.json";
import type { Writing } from "./content/writing";
import FIRST_CHARACTER from "./content/writing/first.json";
import NAME from "./content/writing/name.json";
import WHALE from "./content/writing/whale.json";

export const metadata = fontMetadata(IDOLIC_SIGNATURE);

/** idolic Signature's page. The face was made by simulating a pen, so the page plays the pen back: the name, then any character asked for. */
export default function IdolicSignaturePage() {
    return (
        <main className={`idolic-type w-full pb-32 ${idolicSignature.variable}`}>
            <JsonLd data={fontJsonLd(IDOLIC_SIGNATURE)} />
            <WrittenName writing={NAME as unknown as Writing} />

            <FontSection id="download" title="Download" spacing="mt-0">
                <div className="mt-6">
                    <DownloadFont face={IDOLIC_SIGNATURE} />
                </div>
            </FontSection>

            <FontSection id="write" title="Write something">
                <div className="idolic-signature-type mt-8">
                    <WriteLine label="Type in idolic Signature" spacing="-ml-[0.35em] w-[calc(100%+0.35em)] pl-[0.35em] pt-[0.3em] leading-[1.35]" />
                </div>
            </FontSection>

            <FontSection id="pen-speed" title="Pen speed">
                <FontSectionNote>
                    I simulated a hand moving a pen to draw every letter. The dots are 12 milliseconds apart. The hand slows down for tight turns, where the dots bunch up and the line gets thicker.
                </FontSectionNote>
                <div className="mt-12">
                    <PenSpeed writing={WHALE as unknown as Writing} />
                </div>
            </FontSection>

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
