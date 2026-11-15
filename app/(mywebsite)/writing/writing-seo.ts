import type { Metadata } from "next";
import type { Article, ArticleCategory } from "@/prisma/awooga/client";
import CONFIG from "@/app/lib/config";
import getMetadata from "@/app/lib/metadata";
import { PERSON_REFERENCE, WEBSITE_REFERENCE } from "@/app/lib/structured-data";
import { articleUrl } from "./[slug]/article-seo";
import { writingHref } from "./categories";

type ListingArticle = Pick<Article, "title" | "description" | "slug" | "createdAt" | "category">;

const LISTING_COPY: Record<ArticleCategory, { title: string; description: string }> = {
    TECHNICAL: {
        title: "Writing",
        description: "Read my articles about software engineering, my life, education, and more.",
    },
    CREATIVE: {
        title: "Creative writing",
        description: "Read my short stories and other creative writing.",
    },
    PERSONAL: {
        title: "Personal writing",
        description: "Read my personal essays about high school, getting older, and heading to UC Berkeley.",
    },
};

export function writingListingMetadata(category: ArticleCategory): Metadata {
    return {
        ...getMetadata({ ...LISTING_COPY[category], subtitle: "I'm a writer, et cetera." }),
        alternates: { canonical: writingHref(category) },
    };
}

export function writingListingJsonLd(category: ArticleCategory, articles: ListingArticle[]) {
    return {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: LISTING_COPY[category].title,
        description: LISTING_COPY[category].description,
        url: new URL(writingHref(category), CONFIG.API_URL).toString(),
        inLanguage: "en",
        author: PERSON_REFERENCE,
        isPartOf: WEBSITE_REFERENCE,
        blogPost: articles
            .filter((article) => article.category === category)
            .map((article) => ({
                "@type": "BlogPosting",
                headline: article.title,
                description: article.description,
                url: articleUrl(article.slug),
                datePublished: new Date(article.createdAt).toISOString(),
                author: PERSON_REFERENCE,
            })),
    };
}
