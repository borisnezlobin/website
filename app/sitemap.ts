import { MetadataRoute } from 'next'
import { getAllSeriesSummaries, getBlogs, getNotes, getPhotographs } from './lib/db-caches'
import { photoHostUrl } from './lib/photo-host';
import { getHTMLNoteSections } from './(mywebsite)/notes/getNoteSections';
import { categoryToParam, writingHref } from './(mywebsite)/writing/categories';
import { getNoteHTMLPath } from './utils/get-note-mdx-path';
import { existsSync, readFileSync } from 'fs';
import { fontSitemapEntry } from './(mywebsite)/fonts/lib/font-seo';
import { IDOLIC_SERIF } from './(mywebsite)/fonts/idolic/content/face';
import { IDOLIC_SIGNATURE } from './(mywebsite)/fonts/idolic-signature/content/face';
import { IDOLIC_SANS } from './(mywebsite)/fonts/idolic-sans/content/face';

type SitemapRoutes = MetadataRoute.Sitemap;

const SITE = 'https://www.borisnezlobin.com';
const DRAFT_MARKER = 'draft-';
const NON_DEFAULT_WRITING_CATEGORIES = ['CREATIVE', 'PERSONAL'] as const;

// Regenerate at most hourly; writes also bust the "blogs" cache tag for near-immediate refresh.
export const revalidate = 3600;

async function noteRoutes(): Promise<SitemapRoutes> {
    const notes = (await getNotes()).filter((note) => !note.slug.includes(DRAFT_MARKER));
    const routes = await Promise.all(notes.map(async (note) => {
        const noteRoute = { url: `${SITE}/notes/${note.slug}`, lastModified: note.updatedAt };
        const notePath = getNoteHTMLPath(note.slug);
        if (!existsSync(notePath)) return [noteRoute];

        const sections = await getHTMLNoteSections(readFileSync(notePath, 'utf-8'));
        const sectionRoutes = sections
            .filter((section) => !section.slug.includes(DRAFT_MARKER))
            .map((section) => ({ url: `${SITE}/notes/${note.slug}/${section.slug}`, lastModified: note.updatedAt }));
        return [noteRoute, ...sectionRoutes];
    }));
    return routes.flat();
}

// photos.borisnezlobin.com's robots.txt names this sitemap, which is what lets it list that host's URLs.
async function photoHostRoutes(): Promise<SitemapRoutes> {
    const [photographs, series] = await Promise.all([getPhotographs(), getAllSeriesSummaries()]);
    return [
        { url: photoHostUrl() },
        ...series.map((entry) => ({ url: photoHostUrl(`/${entry.slug}`) })),
        ...photographs
            .filter((photo) => photo.inGallery)
            .map((photo) => ({ url: photoHostUrl(`/p/${photo.slug}`), lastModified: photo.updatedAt })),
    ];
}

export default async function sitemap(): Promise<SitemapRoutes> {
    const blogs = await getBlogs();
    const [notes, photos] = await Promise.all([noteRoutes(), photoHostRoutes()]);

    return [
        { url: `${SITE}/` },
        { url: `${SITE}/writing` },
        ...NON_DEFAULT_WRITING_CATEGORIES.map((category) => ({ url: `${SITE}${writingHref(category)}` })),
        { url: `${SITE}/contact` },
        { url: `${SITE}/projects` },
        { url: `${SITE}/notes` },
        { url: `${SITE}/wrisk` },
        { url: `${SITE}/inca` },
        { url: `${SITE}/vernal` },
        { url: `${SITE}/fonts` },
        fontSitemapEntry(IDOLIC_SERIF),
        fontSitemapEntry(IDOLIC_SANS),
        fontSitemapEntry(IDOLIC_SIGNATURE),
        ...blogs.map((blog) => ({ url: `${SITE}/writing/${blog.slug}`, lastModified: blog.updatedAt })),
        ...notes,
        ...photos,
    ];
}
