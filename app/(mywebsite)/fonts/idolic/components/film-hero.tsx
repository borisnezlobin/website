"use client";

import { PauseIcon, PlayIcon, SpeakerHighIcon, SpeakerSlashIcon } from "@phosphor-icons/react";
import { useTheme } from "next-themes";
import { useRef, useState, useSyncExternalStore } from "react";
import { filledButtonClass } from "@/app/components/button-styles";
import { FILM_CUTS, type FilmShape, type FilmTheme } from "../content/film";

/**
 * The launch film, full-bleed. It is as tall as its width allows, but always leaves room under it for the top of
 * the poster gallery, so the page shows there is more. The film's page is the site's page colour, so letterboxing
 * on a short window is invisible. Landscape windows get the 16:9 cut and portrait ones the 4:5 cut, each in the
 * current theme. It plays muted on its own (browsers allow nothing else), loops, and waits for a press under
 * reduced motion. Switching theme or orientation swaps the file and carries on from the same moment, playing
 * or paused as the visitor left it.
 */
const HERO_HEIGHT = "h-[min(56.25vw,calc(100svh-10rem))] portrait:h-[min(125vw,calc(100svh-10rem))]";

const subscribeTo = (query: string) => (onChange: () => void) => {
    const list = window.matchMedia(query);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
};
const useMediaQuery = (query: string) =>
    useSyncExternalStore(subscribeTo(query), () => window.matchMedia(query).matches, () => false);
const subscribeToNothing = () => () => {};
/** False while rendering on the server and hydrating, true after: the theme is only known on the client. */
const useHydrated = () => useSyncExternalStore(subscribeToNothing, () => true, () => false);

function Poster({ shape, theme, className }: { shape: FilmShape; theme: FilmTheme; className: string }) {
    return (
        // eslint-disable-next-line @next/next/no-img-element -- the poster must match the film's first frame pixel for pixel.
        <img src={FILM_CUTS[shape][theme].poster} alt="" className={`absolute inset-0 h-full w-full object-contain ${className}`} />
    );
}

/** Both themes and both shapes as plain posters, picked by CSS, so the first paint is right before any script runs. */
function Posters() {
    return (
        <>
            <Poster shape="wide" theme="light" className="portrait:hidden dark:hidden" />
            <Poster shape="wide" theme="dark" className="hidden landscape:dark:block" />
            <Poster shape="feed" theme="light" className="hidden portrait:block portrait:dark:hidden" />
            <Poster shape="feed" theme="dark" className="hidden portrait:dark:block" />
        </>
    );
}

function useFilmCut() {
    const { resolvedTheme } = useTheme();
    const portrait = useMediaQuery("(orientation: portrait)");
    const theme: FilmTheme = resolvedTheme === "dark" ? "dark" : "light";
    const hydrated = useHydrated();
    return { cut: FILM_CUTS[portrait ? "feed" : "wide"][theme], ready: hydrated && resolvedTheme !== undefined };
}

export function FilmHero() {
    const { cut, ready } = useFilmCut();
    const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
    const videoRef = useRef<HTMLVideoElement>(null);
    const resumeAt = useRef(0);
    const [playing, setPlaying] = useState(false);
    const [muted, setMuted] = useState(true);
    /** The visitor's own play or pause, once they have pressed; until then the film plays unless motion is reduced. */
    const [chosePlay, setChosePlay] = useState<boolean | null>(null);
    const autoPlay = chosePlay ?? !reducedMotion;

    const togglePlay = () => {
        const video = videoRef.current;
        if (!video) return;
        setChosePlay(video.paused);
        if (video.paused) void video.play();
        else video.pause();
    };

    const toggleSound = () => {
        const video = videoRef.current;
        if (!video) return;
        video.muted = !video.muted;
        setMuted(video.muted);
        if (video.muted || !video.paused) return;
        setChosePlay(true);
        void video.play();
    };

    return (
        <section aria-label="idolic launch film" className={`relative w-full bg-light-background dark:bg-dark-background ${HERO_HEIGHT}`}>
            <Posters />
            {ready && (
                <video
                    ref={videoRef}
                    key={cut.video}
                    src={cut.video}
                    poster={cut.poster}
                    width={cut.width}
                    height={cut.height}
                    muted={muted}
                    loop
                    playsInline
                    autoPlay={autoPlay}
                    preload="auto"
                    onLoadedMetadata={(event) => (event.currentTarget.currentTime = resumeAt.current)}
                    aria-label="The idolic launch film: a caret types lines that lasted, from Hamlet to Kennedy, and ends on “A typeface for the words that haven’t been written yet.”"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onTimeUpdate={(event) => (resumeAt.current = event.currentTarget.currentTime)}
                    className="absolute inset-0 h-full w-full object-contain"
                />
            )}
            <div className="absolute bottom-3 left-3 flex gap-2 sm:bottom-5 sm:left-5">
                <button type="button" onClick={togglePlay} className={filledButtonClass}>
                    {playing ? <PauseIcon size={18} weight="fill" aria-hidden /> : <PlayIcon size={18} weight="fill" aria-hidden />}
                    {playing ? "Pause" : "Play"}
                </button>
                <button type="button" onClick={toggleSound} className={filledButtonClass}>
                    {muted ? <SpeakerSlashIcon size={18} weight="fill" aria-hidden /> : <SpeakerHighIcon size={18} weight="fill" aria-hidden />}
                    {muted ? "Turn sound on" : "Mute"}
                </button>
            </div>
        </section>
    );
}
