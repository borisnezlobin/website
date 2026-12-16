import { Metadata } from "next";
import CONFIG from "@/app/lib/config";
import getMetadata from "@/app/lib/metadata";
import { PERSON_REFERENCE, WEBSITE_REFERENCE } from "@/app/lib/structured-data";
import type { IdolicFace } from "./face";

const absolute = (path: string) => new URL(path, CONFIG.API_URL).toString();
const pageUrl = (face: IdolicFace) => absolute(face.path);
const fontId = (face: IdolicFace) => `${pageUrl(face)}#font`;
const filmId = (face: IdolicFace) => `${pageUrl(face)}#film`;
const wideFilm = (face: IdolicFace) => face.film?.cuts.wide.dark;

export function fontMetadata(face: IdolicFace): Metadata {
    const film = wideFilm(face);
    const base = getMetadata({
        title: face.name,
        description: face.description,
        subtitle: face.tagline,
        video: film && { path: film.video, poster: film.poster, width: film.width, height: film.height },
    });

    return {
        ...base,
        alternates: { canonical: pageUrl(face) },
        keywords: face.keywords,
        authors: [{ name: PERSON_REFERENCE.name, url: PERSON_REFERENCE.url }],
        creator: PERSON_REFERENCE.name,
        openGraph: { ...base.openGraph, url: pageUrl(face) },
    };
}

const typefaceJsonLd = (face: IdolicFace) => ({
    "@type": "CreativeWork",
    "@id": fontId(face),
    name: face.name,
    alternateName: face.alternateNames,
    genre: face.genre,
    description: face.description,
    url: pageUrl(face),
    image: face.posters.map((poster) => absolute(poster.src)),
    ...(face.film && { video: { "@id": filmId(face) } }),
    creator: PERSON_REFERENCE,
    author: PERSON_REFERENCE,
    datePublished: face.released,
    dateModified: face.updated,
    inLanguage: face.languages,
    license: absolute(face.download.license),
    isAccessibleForFree: true,
    encodingFormat: face.download.formats,
    associatedMedia: {
        "@type": "MediaObject",
        name: `${face.name} (zip)`,
        contentUrl: absolute(face.download.zip),
        encodingFormat: "application/zip",
    },
});

function filmJsonLd(face: IdolicFace) {
    const film = wideFilm(face);
    if (!face.film || !film) return [];
    return [{
        "@type": "VideoObject",
        "@id": filmId(face),
        name: `${face.name} launch film`,
        description: face.film.description,
        thumbnailUrl: absolute(film.poster),
        contentUrl: absolute(film.video),
        uploadDate: face.released,
        width: film.width,
        height: film.height,
        creator: PERSON_REFERENCE,
    }];
}

const breadcrumbJsonLd = (face: IdolicFace) => ({
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: PERSON_REFERENCE.name, item: CONFIG.API_URL },
        { "@type": "ListItem", position: 2, name: "Fonts", item: absolute("/fonts") },
        { "@type": "ListItem", position: 3, name: face.name, item: pageUrl(face) },
    ],
});

export function fontJsonLd(face: IdolicFace) {
    const film = wideFilm(face);
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": pageUrl(face),
                url: pageUrl(face),
                name: face.name,
                description: face.description,
                inLanguage: "en",
                isPartOf: WEBSITE_REFERENCE,
                about: { "@id": fontId(face) },
                mainEntity: { "@id": fontId(face) },
                ...(film && { primaryImageOfPage: absolute(film.poster) }),
                datePublished: face.released,
                dateModified: face.updated,
                author: PERSON_REFERENCE,
            },
            typefaceJsonLd(face),
            ...filmJsonLd(face),
            breadcrumbJsonLd(face),
        ],
    };
}

/** The face's sitemap entry, with its posters for image search and its film for video search. */
export function fontSitemapEntry(face: IdolicFace) {
    const film = wideFilm(face);
    return {
        url: pageUrl(face),
        priority: 1,
        images: face.posters.map((poster) => absolute(poster.src)),
        ...(face.film && film && {
            videos: [{ title: face.name, description: face.film.description, thumbnail_loc: absolute(film.poster), content_loc: absolute(film.video) }],
        }),
    };
}
