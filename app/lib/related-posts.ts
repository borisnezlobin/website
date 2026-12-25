const RELATED_POST_COUNT = 3;

type RelatablePost = { slug: string; category: string };

// Starting after the current post and wrapping around gives every post in a category the same number of incoming links.
function postsFollowing<Post extends RelatablePost>(posts: Post[], slug: string): Post[] {
    const position = posts.findIndex((post) => post.slug === slug);
    if (position === -1) return posts;
    return [...posts.slice(position + 1), ...posts.slice(0, position)];
}

export function pickRelatedPosts<Post extends RelatablePost>(posts: Post[], current: RelatablePost): Post[] {
    const sameCategory = posts.filter((post) => post.category === current.category);
    const otherCategories = posts.filter((post) => post.category !== current.category);
    return [...postsFollowing(sameCategory, current.slug), ...otherCategories].slice(0, RELATED_POST_COUNT);
}
