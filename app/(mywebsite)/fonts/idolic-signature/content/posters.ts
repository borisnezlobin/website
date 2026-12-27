/** idolic Signature's launch posters (fonts-src/bn-text/display-proto/instagram, 1080 × 1440) in the carousel's order. */
import type { Poster } from "../../lib/face";

type PosterId = "hand" | "ishmael" | "letter" | "name";

const poster = (id: PosterId, file: string, alt: string): Poster => ({ id, src: `/type/idolic-signature/posters/${file}.png`, alt, width: 1080, height: 1440 });

export const POSTERS: Record<PosterId, Poster> = {
    hand: poster("hand", "01-hand", "“a simulated hand” in black ink on white paper. The word “hand” is much larger, with a red dot on its line for every 24 milliseconds of pen movement."),
    ishmael: poster("ishmael", "02-ishmael", "“Call me Ishmael” in white on deep teal. The last letter’s stroke turns red, loops down the page and wraps around an engraved sperm whale."),
    letter: poster("letter", "03-letter", "A folded letter on a dark wooden desk: “My dearest, Angelica. Ambition is my folly. I trust you’ll understand the reference. Your obedient servant, A. Ham”. The comma after “dearest” is a drop of red wax."),
    name: poster("name", "04-name", "The name “idolic Signature” in white on red."),
};
