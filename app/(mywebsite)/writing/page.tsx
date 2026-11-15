import { Metadata } from "next";
import BlogList from "./components/blog-list";
import { JsonLd } from "@/app/components/json-ld";
import { getBlogs } from "../../lib/db-caches";
import { paramToCategory } from "./categories";
import { writingListingJsonLd, writingListingMetadata } from "./writing-seo";

type WritingPageProps = { searchParams: Promise<{ category?: string }> };

export async function generateMetadata({ searchParams }: WritingPageProps): Promise<Metadata> {
    const { category } = await searchParams;
    return writingListingMetadata(paramToCategory(category));
}

const BlogPage = async ({ searchParams }: WritingPageProps) => {
    const posts = await getBlogs();
    const category = paramToCategory((await searchParams).category);

    return (
        <>
            <JsonLd data={writingListingJsonLd(category, posts)} />
            <BlogList
                articles={posts}
                initialCategory={category}
            />
        </>
    );
};

export default BlogPage;
