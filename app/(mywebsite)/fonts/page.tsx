import getMetadata from "../../lib/metadata";
import { idolicSignature } from "../../lib/fonts/idolic-signature";
import { idolicSans } from "../../lib/fonts/idolic-sans";
import { idolicSerif } from "../../lib/fonts/idolic-serif";
import { FontListItem } from "./components/font-list-item";
import { IdolicName } from "./components/idolic-wordmark";
import { IDOLIC_SIGNATURE } from "./idolic-signature/content/face";
import { IDOLIC_SANS } from "./idolic-sans/content/face";
import { IDOLIC_SERIF } from "./idolic/content/face";

export const metadata = getMetadata({
    title: "Fonts",
    description: "Typefaces Boris Nezlobin has drawn: idolic Serif, idolic Sans and idolic Signature.",
    subtitle: "Typefaces I’ve drawn.",
});

export default function FontsPage() {
    return (
        <main className={`pagepad ${idolicSerif.variable} ${idolicSans.variable} ${idolicSignature.variable}`}>
            <h1 className="idolic-signature-type text-5xl">Fonts.</h1>
            {[IDOLIC_SERIF, IDOLIC_SANS, IDOLIC_SIGNATURE].map((face) => (
                <FontListItem
                    key={face.path}
                    href={face.path}
                    name={<IdolicName face={face} />}
                    tagline={face.tagline}
                />
            ))}
        </main>
    );
}
