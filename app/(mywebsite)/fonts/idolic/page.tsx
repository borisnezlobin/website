import { JsonLd } from "@/app/components/json-ld";
import { idolicSerif } from "../../../lib/fonts/idolic-serif";
import { DownloadFont } from "../components/download-font";
import { FilmHero } from "../components/film-hero";
import { FONT_COLUMN, FontSection, FontSectionNote } from "../components/font-section";
import { GlyphSet } from "../components/glyph-set";
import { PosterFigure } from "../components/poster-figure";
import { ReadingPassage } from "../components/reading-passage";
import { SizeWaterfall } from "../components/size-waterfall";
import { WriteLine } from "../components/write-line";
import { fontJsonLd, fontMetadata } from "../lib/font-seo";
import { IDOLIC_SERIF } from "./content/face";
import { POSTERS } from "./content/posters";

export const metadata = fontMetadata(IDOLIC_SERIF);

/**
 * idolic Serif's page: the launch film full-bleed, the posters as a staggered gallery under it (the first spread
 * peeks in under the film), and the specimen slides set as live text in idolic, since that is what they show.
 */
export default function IdolicPage() {
    return (
        <main className={`idolic-type w-full pb-32 ${idolicSerif.variable}`}>
            <JsonLd data={fontJsonLd(IDOLIC_SERIF)} />
            <h1 className="sr-only">idolic Serif</h1>
            {IDOLIC_SERIF.film && <FilmHero film={IDOLIC_SERIF.film} name={IDOLIC_SERIF.name} />}

            <div className={`${FONT_COLUMN} grid grid-cols-1 gap-6 pt-6 md:grid-cols-12 md:gap-8`}>
                <PosterFigure poster={POSTERS.title} priority sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5" />
                <PosterFigure poster={POSTERS.forever} priority sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7 md:mt-24" />
            </div>

            <FontSection id="download" title="Download" spacing="mt-20 md:mt-28">
                <div className="mt-6">
                    <DownloadFont face={IDOLIC_SERIF} />
                </div>
            </FontSection>

            <FontSection id="character-set" title="Character set">
                <FontSectionNote>
                    idolic Serif is the text face I drew for this website. Every glyph is a Python file, and one script builds them into the font. It covers French, German, Spanish and the rest of Western Europe.
                </FontSectionNote>
                <div className="mt-10">
                    <GlyphSet styles={IDOLIC_SERIF.styles} discretionaryLigature={IDOLIC_SERIF.discretionaryLigature} />
                </div>
            </FontSection>

            <FontSection id="sizes" title="Sizes">
                <div className="mt-10">
                    <SizeWaterfall>
                        <ReadingPassage />
                    </SizeWaterfall>
                </div>
            </FontSection>

            <div className={`${FONT_COLUMN} mt-28 grid grid-cols-1 gap-6 md:mt-40 md:grid-cols-12 md:gap-8`}>
                <PosterFigure poster={POSTERS.light} sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7" />
                <PosterFigure poster={POSTERS.name} sizes="(min-width: 768px) 35vw, 100vw" className="md:col-span-4 md:col-start-9 md:mt-48" />
            </div>

            <FontSection id="write" title="Write in idolic">
                <div className="mt-8">
                    <WriteLine label="Type in idolic" />
                </div>
            </FontSection>

            <FontSection id="in-use" title="In use">
                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                    <PosterFigure poster={POSTERS.web} sizes="(min-width: 768px) 50vw, 100vw" className="md:col-span-6" />
                    <PosterFigure poster={POSTERS.document} sizes="(min-width: 768px) 42vw, 100vw" className="md:col-span-5 md:col-start-8 md:mt-32" />
                    <PosterFigure poster={POSTERS.slides} sizes="(min-width: 768px) 50vw, 100vw" className="md:col-span-6 md:col-start-4 md:-mt-16" />
                </div>
            </FontSection>
        </main>
    );
}
