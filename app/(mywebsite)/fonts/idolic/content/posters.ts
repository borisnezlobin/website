/**
 * The launch posters (fonts-src/bn-text/round6/instagram, 1080 × 1350), in the carousel's order. The glyph set and
 * the sizes slide aren't here: the page sets those in idolic itself (glyph-set.tsx, size-waterfall.tsx).
 */
import type { Poster } from "../../lib/face";

type PosterId = "title" | "light" | "forever" | "web" | "document" | "slides" | "name";

const poster = (id: PosterId, file: string, alt: string): Poster => ({ id, src: `/type/idolic/posters/${file}.png`, alt, width: 1080, height: 1350 });

export const POSTERS: Record<PosterId, Poster> = {
    title: poster("title", "01-title", "A lowercase b in idolic Serif with its construction points and a 32° stress axis drawn in red, over the words “a flow-modeled serif font”."),
    light: poster("light", "04-poster", "“Hold it to the light.” set large in idolic, with a magnifying glass lensing the letters and a point of sunlight burning through the page."),
    forever: poster("forever", "05-original", "“Some things are forever.” in white idolic on black, the letters dragged into a swirl of crimson ink as if marbled."),
    web: poster("web", "06-in-use-web", "idolic setting a blog post on this site, “Electrical Network Frequency Data Collection on the European Grid”, with two large figures."),
    document: poster("document", "07-in-use-document", "A printed report, “Grocery prices, November 2026”, set in idolic with a price table and a line chart of egg prices."),
    slides: poster("slides", "08-in-use-slides", "A dark slide in idolic: 1.28 °C, 2024 the warmest year in NASA’s record, over a bar chart of yearly temperatures since 1880."),
    name: poster("name", "09-name", "The name “idolic Serif” in white on black."),
};
