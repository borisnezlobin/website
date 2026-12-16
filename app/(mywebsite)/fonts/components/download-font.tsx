import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { filledButtonClass } from "@/app/components/button-styles";
import type { IdolicFace } from "../lib/face";

/** The release zip, and the license's terms in one sentence with a link to the full text. */
export function DownloadFont({ face }: { face: IdolicFace }) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a href={face.download.zip} download className={`${filledButtonClass} self-start`}>
                <DownloadSimpleIcon size={18} weight="bold" aria-hidden />
                {`Download ${face.name}`}
            </a>
            <p className="max-w-[34em] text-muted dark:text-muted-dark">
                {`Free for all use. Credit “${face.name} by Boris Nezlobin” in commercial use. `}
                <a href={face.download.license} className="text-light underline decoration-muted/50 underline-offset-2 hover:text-primary dark:text-dark dark:hover:text-primary-dark">
                    Read the license
                </a>
            </p>
        </div>
    );
}
