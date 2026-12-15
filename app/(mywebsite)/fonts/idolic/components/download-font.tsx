import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { filledButtonClass } from "@/app/components/button-styles";
import { IDOLIC_DOWNLOAD } from "../content/about";

/** The release zip, and the license's terms in one sentence with a link to the full text. */
export function DownloadFont() {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a href={IDOLIC_DOWNLOAD.zip} download className={`${filledButtonClass} self-start`}>
                <DownloadSimpleIcon size={18} weight="bold" aria-hidden />
                Download idolic Serif
            </a>
            <p className="max-w-[34em] text-muted dark:text-muted-dark">
                Free for all use. Credit “idolic Serif by Boris Nezlobin” in commercial use.{" "}
                <a href={IDOLIC_DOWNLOAD.license} className="text-light underline decoration-muted/50 underline-offset-2 hover:text-primary dark:text-dark dark:hover:text-primary-dark">
                    Read the license
                </a>
            </p>
        </div>
    );
}
