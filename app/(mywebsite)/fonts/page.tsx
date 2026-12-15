import getMetadata from "../../lib/metadata";
import { idolicSerif } from "../../lib/fonts/idolic-serif";
import { FontListItem } from "./components/font-list-item";
import { IdolicWordmark } from "./components/idolic-wordmark";
import { IDOLIC_TAGLINE } from "./idolic/content/about";

export const metadata = getMetadata({
    title: "Fonts",
    description: "Typefaces Boris Nezlobin has drawn, starting with idolic Serif.",
    subtitle: "Typefaces I’ve drawn.",
});

export default function FontsPage() {
    return (
        <main className={`pagepad ${idolicSerif.variable}`}>
            <h1 className="vectra text-5xl">Fonts.</h1>
            <FontListItem
                href="/fonts/idolic"
                name={<span className="idolic-type"><IdolicWordmark /> Serif</span>}
                tagline={IDOLIC_TAGLINE}
            />
        </main>
    );
}
