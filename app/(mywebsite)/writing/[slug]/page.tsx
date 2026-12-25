import db from "@/app/lib/db";
import { JsonLd } from "@/app/components/json-ld";
import {
    ArticleImageBg,
    TweetArticleButton,
} from "./components";
import ShareButton from "./share-button";
import getMetadata from "@/app/lib/metadata";
import BlogListItem from "../components/blog-list-item";
import { getBlog, getBlogs } from "@/app/lib/db-caches";
import { pickRelatedPosts } from "@/app/lib/related-posts";
import { DraftBadge } from "@/app/components/draft-badge";
import { Wrapper } from "@/app/(mywebsite)/notes/[slug]/[section]/skibidiwrapper";
import { BlogDropCap } from "./blog-drop-cap";
import { BlogDividers } from "./blog-dividers";
import { BlogSidenotes } from "./blog-sidenotes";
import { BlogHeroTexture } from "./blog-hero-texture";
import { getBlogHTMLPath } from "@/app/utils/get-note-mdx-path";
import { existsSync, readFileSync } from "fs";
import { formatDateWithOrdinal } from "@/app/utils/format-date";
import { Metadata } from "next";
import { ViewCounter } from "./view-counter";
import { notFound, redirect } from "next/navigation";
import { WritingBackLink } from "./writing-back-link";
import { articleJsonLd, articleMetadata } from "./article-seo";

type BlogPageParams = {
    slug: string;
}

export async function generateStaticParams() {
    if (!process.env.POSTGRES_URL_NON_POOLING) {
        console.log("Database not available, skipping static params generation");
        return [];
    }

    const posts = await db.article.findMany({
        where: { isDraft: false },
        select: { slug: true },
    });

    console.log("\nGenerating paths for blog posts:", posts.map((post) => post.slug));

    return posts.map((post) => ({ params: { slug: post.slug } }));
}

async function redirectToDraftUrl(slug: string, existingUid: string | null): Promise<never> {
    let uid = existingUid;
    if (!uid) {
        uid = Math.random().toString(36).slice(2, 8);
        await db.article.update({ where: { slug }, data: { draftUid: uid } });
    }
    redirect(`/writing/${slug}-${uid}`);
}

async function findDraftByUidSuffix(urlSlug: string) {
    const lastDash = urlSlug.lastIndexOf("-");
    if (lastDash === -1) return null;

    const baseSlug = urlSlug.slice(0, lastDash);
    const uid = urlSlug.slice(lastDash + 1);
    const draft = await db.article.findFirst({ where: { slug: baseSlug, draftUid: uid } });
    if (draft && !draft.isDraft) redirect(`/writing/${baseSlug}`);
    return draft;
}

async function redirectLegacyPrefixedSlug(urlSlug: string) {
    const cleanSlug = urlSlug.replace(/^draft-/, "").replace(/^personal-/, "");
    if (cleanSlug === urlSlug) return;

    const cleanPost = await db.article.findUnique({ where: { slug: cleanSlug } });
    if (!cleanPost) return;

    const usesDraftUrl = cleanPost.isDraft && cleanPost.draftUid;
    redirect(usesDraftUrl ? `/writing/${cleanSlug}-${cleanPost.draftUid}` : `/writing/${cleanSlug}`);
}

async function readArticleBody(slug: string, remoteURL: string | null) {
    if (remoteURL) return (await fetch(remoteURL)).text();

    const localPath = getBlogHTMLPath(slug);
    return existsSync(localPath) ? readFileSync(localPath, "utf-8") : "";
}

async function findArticleForSlug(urlSlug: string) {
    const published = await getBlog(urlSlug);
    if (published?.isDraft) await redirectToDraftUrl(urlSlug, published.draftUid);
    if (published) return published;

    const draft = await findDraftByUidSuffix(urlSlug);
    if (draft) return draft;

    await redirectLegacyPrefixedSlug(urlSlug);
    console.log(`Blog post ${urlSlug} not found`);
    notFound();
}

async function getDataForSlug(urlSlug: string) {
    console.log("Getting blog post", urlSlug);

    const blogPost = await findArticleForSlug(urlSlug);
    const similarPosts = pickRelatedPosts(await getBlogs(), blogPost);
    blogPost.body = await readArticleBody(blogPost.slug, blogPost.remoteURL);

    return { post: blogPost, similarPosts };
}

export async function generateMetadata({ params }: { params: Promise<BlogPageParams> }): Promise<Metadata> {
    const { slug } = await params;
    let post = await getBlog(slug);

    if (!post) {
        const lastDash = slug.lastIndexOf("-");
        if (lastDash !== -1) {
            const baseSlug = slug.slice(0, lastDash);
            const uid = slug.slice(lastDash + 1);
            const draft = await db.article.findFirst({
                where: { slug: baseSlug, draftUid: uid },
            });
            if (draft) post = draft;
        }
    }

    if (!post) {
        return getMetadata({
            title: "Blog post not found.",
            subtitle: "Return to writing",
            description:
                "This blog post could not be found.\nVisit my website to contact me, see what I'm up to, and learn more about me!",
        });
    }

    return articleMetadata(post);
}

//  { post, similarPosts }: InferGetStaticPropsType<typeof getStaticProps>
export default async function SingleBlogPage(
  { params }: { params: Promise<BlogPageParams> }
) {
    const { slug } = await params;
    console.log("Rendering blog post", slug);
    const { post, similarPosts } = await getDataForSlug(slug);

    return (
        <>
            <JsonLd data={articleJsonLd(post)} />
            {post.isDraft && <DraftBadge />}
            <div className={`pagepad`}>
                {post.image && <ArticleImageBg imageUrl={post.image} />}
                <div className="absolute top-16 left-8 z-[2]">
                    <WritingBackLink variant="link" className="gap-2 flex flex-row items-center justify-center hover:underline hover:text-primary dark:hover:text-primary-dark" text="All articles" />
                </div>

                <article className="contents">
                <div className={`flex flex-col ${post.image ? "min-h-screen relative -top-20" : "relative left-1/2 w-screen -translate-x-1/2 -mt-8 min-h-[66vh] items-center justify-end overflow-hidden pb-[5vh] print:min-h-0 print:mt-0 print:left-0 print:w-full print:translate-x-0 print:pb-0 print:justify-start"}`}>
                    {post.image && <div className="flex-grow-[0.9]"></div>}
                    {!post.image && <BlogHeroTexture />}
                    <header
                        className={`
                            gap-3 z-[1] flex flex-col justify-start items-center p-0
                            ${post.image ? "rounded shadow bg-light-background dark:bg-dark-background print:mt-0 md:items-center p-4 md:p-8" : "relative max-w-2xl mx-auto px-6"}
                        `}
                    >
                        <h1 className={`text-[1.75rem] font-bold md:font-normal md:text-2xl [text-wrap:balance] bg-transparent dark:bg-transparent w-full text-center print:text-left text-[#191919] dark:text-[#fafafa] print:dark:text-[#101010]`}>
                            {post.title}
                        </h1>
                        <p className={`bg-transparent dark:bg-transparent print:text-left [text-wrap:pretty] ${!post.image ? "text-center mt-6 max-w-2xl" : "text-center"}`}>
                            {post.description}
                        </p>
                        <p className="hidden print:block mt-4 italic !text-muted">
                            By Boris Nezlobin
                        </p>
                    </header>
                </div>
                <div
                    className={`z-[1] w-full justify-center items-center relative mb-8 p-0 md:p-8 rounded-lg bg-background ${!post.image ? "mt-2 md:pt-0" : "md:pt-0"}`}
                >
                    <div
                        className={`blog-article z-[1] max-w-[38.5rem] ml-auto mr-auto relative w-full p-0 ${!post.image && "md:pt-8"} rounded-lg bg-background`}
                    >
                        <span className="text-muted dark:text-muted-dark font-normal flex items-center gap-3 flex-wrap">
                            <span className="text-muted dark:text-muted-dark italic">
                                Published {formatDateWithOrdinal(new Date(post.createdAt))}
                            </span>
                            <ViewCounter slug={post.slug} />
                        </span>
                        <Wrapper content={post.body} />
                        <BlogDropCap />
                        <BlogDividers />
                        <BlogSidenotes />
                    </div>
                </div>
                </article>
                <section data-nosnippet className="contents">
                {post && (
                    <div className="z-[1] flex flex-row justify-start items-center gap-2 print:hidden">
                        <p className="text-muted dark:text-muted-dark">Liked this article?</p>
                        <ShareButton />
                        <TweetArticleButton slug={post.slug} />
                    </div>
                )}
                <WritingBackLink variant="button" className="mt-8 print:hidden" text="Back to writing" />

                <h2 className="text-2xl mt-12 print:hidden">More articles</h2>
                <div className="md:pl-8 print:hidden">
                    <ul>
                        {similarPosts.map((post) => (
                            <li key={post.id}>
                                <BlogListItem post={post} inGrid={false} />
                            </li>
                        ))}
                    </ul>
                </div>
                </section>
            </div>
        </>
    );
}
