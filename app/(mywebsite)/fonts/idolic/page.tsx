import getMetadata from "../../../lib/metadata";
import { idolicSerif } from "../../../lib/fonts/idolic-serif";
import { DownloadFont } from "./components/download-font";
import { FilmHero } from "./components/film-hero";
import { GlyphSet } from "./components/glyph-set";
import { PosterFigure } from "./components/poster-figure";
import { SizeWaterfall } from "./components/size-waterfall";
import { WriteLine } from "./components/write-line";
import { IDOLIC_TAGLINE } from "./content/about";
import { POSTERS } from "./content/posters";

export const metadata = getMetadata({
    title: "idolic Serif",
    description: "idolic Serif is the text face Boris Nezlobin drew for his website. Every glyph is a Python file.",
    subtitle: IDOLIC_TAGLINE,
    video: { path: "/type/idolic/idolic-film-wide-dark.mp4", poster: "/type/idolic/idolic-film-wide-dark.jpg", width: 1920, height: 1080 },
});

const SECTION = "mx-auto w-full max-w-6xl px-4 sm:px-8";
const HEADING = "text-3xl text-light dark:text-dark sm:text-4xl";

/**
 * idolic Serif's page: the launch film full-bleed, the posters as a staggered gallery under it (the first spread
 * peeks in under the film), and the specimen slides set as live text in idolic, since that is what they show.
 */
export default function IdolicPage() {
    return (
        <main className={`idolic-type w-full pb-32 ${idolicSerif.variable}`}>
            <h1 className="sr-only">idolic Serif</h1>
            <FilmHero />

            <div className={`${SECTION} grid grid-cols-1 gap-6 pt-6 md:grid-cols-12 md:gap-8`}>
                <PosterFigure poster={POSTERS.title} priority sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5" />
                <PosterFigure poster={POSTERS.forever} priority sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7 md:mt-24" />
            </div>

            <section aria-labelledby="download" className={`${SECTION} mt-20 md:mt-28`}>
                <h2 id="download" className={HEADING}>Download</h2>
                <div className="mt-6">
                    <DownloadFont />
                </div>
            </section>

            <section aria-labelledby="character-set" className={`${SECTION} mt-28 md:mt-40`}>
                <h2 id="character-set" className={HEADING}>Character set</h2>
                <p className="mt-3 max-w-[34em] text-lg leading-relaxed text-muted dark:text-muted-dark">
                    idolic Serif is the text face I drew for this website. Every glyph is a Python file, and one script builds them into the font. It covers French, German, Spanish and the rest of Western Europe.
                </p>
                <div className="mt-10">
                    <GlyphSet />
                </div>
            </section>

            <section aria-labelledby="sizes" className={`${SECTION} mt-28 md:mt-40`}>
                <h2 id="sizes" className={HEADING}>Sizes</h2>
                <div className="mt-10">
                    <SizeWaterfall />
                </div>
            </section>

            <div className={`${SECTION} mt-28 grid grid-cols-1 gap-6 md:mt-40 md:grid-cols-12 md:gap-8`}>
                <PosterFigure poster={POSTERS.light} sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7" />
                <PosterFigure poster={POSTERS.name} sizes="(min-width: 768px) 35vw, 100vw" className="md:col-span-4 md:col-start-9 md:mt-48" />
            </div>

            <section aria-labelledby="write" className={`${SECTION} mt-28 md:mt-40`}>
                <h2 id="write" className={HEADING}>Write in idolic</h2>
                <div className="mt-8">
                    <WriteLine />
                </div>
            </section>

            <section aria-labelledby="in-use" className={`${SECTION} mt-28 md:mt-40`}>
                <h2 id="in-use" className={HEADING}>In use</h2>
                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                    <PosterFigure poster={POSTERS.web} sizes="(min-width: 768px) 50vw, 100vw" className="md:col-span-6" />
                    <PosterFigure poster={POSTERS.document} sizes="(min-width: 768px) 42vw, 100vw" className="md:col-span-5 md:col-start-8 md:mt-32" />
                    <PosterFigure poster={POSTERS.slides} sizes="(min-width: 768px) 50vw, 100vw" className="md:col-span-6 md:col-start-4 md:-mt-16" />
                </div>
            </section>
        </main>
    );
}
