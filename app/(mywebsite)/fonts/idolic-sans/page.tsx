import { JsonLd } from "@/app/components/json-ld";
import { idolicSans } from "../../../lib/fonts/idolic-sans";
import { DownloadFont } from "../components/download-font";
import { FilmHero } from "../components/film-hero";
import { FONT_COLUMN, FontSection, FontSectionNote } from "../components/font-section";
import { GlyphSet } from "../components/glyph-set";
import { PosterFigure } from "../components/poster-figure";
import { SizeWaterfall } from "../components/size-waterfall";
import { WriteLine } from "../components/write-line";
import { fontJsonLd, fontMetadata } from "../lib/font-seo";
import { PairingSample } from "./components/pairing-sample";
import { WeightName } from "./components/weight-name";
import { IDOLIC_SANS } from "./content/face";
import { POSTERS } from "./content/posters";

export const metadata = fontMetadata(IDOLIC_SANS);

/**
 * idolic Sans's page: the launch film full-bleed, its name at display size on the weight axis, the first two posters as a staggered spread, then
 * the specimen set as live text in the Sans, with the last two posters before the line to type into.
 */
export default function IdolicSansPage() {
    return (
        <main className={`idolic-sans-type w-full pb-32 ${idolicSans.variable}`}>
            <JsonLd data={fontJsonLd(IDOLIC_SANS)} />
            {IDOLIC_SANS.film && <FilmHero film={IDOLIC_SANS.film} name={IDOLIC_SANS.name} />}
            <WeightName face={IDOLIC_SANS} />

            <div className={`${FONT_COLUMN} grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8`}>
                <PosterFigure poster={POSTERS.penCut} priority sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5" />
                <PosterFigure poster={POSTERS.agentEvals} priority sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7 md:mt-24" />
            </div>

            <FontSection id="download" title="Download" spacing="mt-20 md:mt-28">
                <div className="mt-6">
                    <DownloadFont face={IDOLIC_SANS} />
                </div>
            </FontSection>

            <FontSection id="character-set" title="Character set">
                <FontSectionNote>
                    idolic Sans is the companion to idolic Serif, for titles, navigation and interface text. Its stroke ends are cut at the 33° angle of a broad pen, and its dots are diamonds. It covers the same languages as the Serif.
                </FontSectionNote>
                <div className="mt-10">
                    <GlyphSet styles={IDOLIC_SANS.styles} />
                </div>
            </FontSection>

            <FontSection id="sizes" title="Sizes">
                <div className="mt-10">
                    <SizeWaterfall />
                </div>
            </FontSection>

            <FontSection id="with-serif" title="With idolic Serif">
                <div className="mt-10">
                    <PairingSample />
                </div>
                <PosterFigure poster={POSTERS.nameSwap} sizes="(min-width: 1152px) 1088px, 100vw" className="mt-16" />
            </FontSection>

            <div className={`${FONT_COLUMN} mt-28 grid grid-cols-1 gap-6 md:mt-40 md:grid-cols-12 md:gap-8`}>
                <PosterFigure poster={POSTERS.terrain} sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7" />
                <PosterFigure poster={POSTERS.name} sizes="(min-width: 768px) 35vw, 100vw" className="md:col-span-4 md:col-start-9 md:mt-48" />
            </div>

            <FontSection id="write" title="Write in idolic Sans">
                <div className="mt-8">
                    <WriteLine label="Type in idolic Sans" />
                </div>
            </FontSection>
        </main>
    );
}
