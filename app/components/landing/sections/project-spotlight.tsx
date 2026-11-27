"use client";

import Link from "next/link";
import { PROJECT_CLAIMS } from "@/app/(mywebsite)/projects/content/claims";
import { PROJECT_MEDIA, type ProjectMedia } from "@/app/(mywebsite)/projects/content/media";
import type { ProjectEntry } from "@/app/(mywebsite)/projects/content/types";
import { LoopingVideo } from "@/app/(mywebsite)/projects/components/looping-video";
import { MEDIA_EDGE } from "@/app/(mywebsite)/projects/components/media-styles";
import { useReducedMotion } from "@/app/(mywebsite)/projects/lib/use-reduced-motion";

const SPOTLIGHT_IDS = ["standard-physics", "clients", "alignminder"];

type SpotlightProject = { entry: ProjectEntry; media?: ProjectMedia };

const ALL_ENTRIES = PROJECT_CLAIMS.flatMap((claim) => claim.entries);

const SPOTLIGHT: SpotlightProject[] = SPOTLIGHT_IDS.map((id) => {
    const entry = ALL_ENTRIES.find((candidate) => candidate.id === id);
    if (!entry) throw new Error(`No project entry with id "${id}"`);
    return { entry, media: PROJECT_MEDIA[id]?.[0] };
});

export function ProjectSpotlight() {
    const [lead, ...rest] = SPOTLIGHT;
    return (
        <div className="grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-8">
            <SpotlightCard project={lead} lead className="md:col-span-3 md:row-span-2" />
            {rest.map((project) => (
                <SpotlightCard key={project.entry.id} project={project} className="md:col-span-2" />
            ))}
        </div>
    );
}

function SpotlightCard({ project, lead = false, className }: { project: SpotlightProject; lead?: boolean; className: string }) {
    const { entry, media } = project;
    return (
        <article className={`group relative flex flex-col gap-4 ${className}`}>
            <div className="flex flex-col gap-1">
                <Link
                    href={`/projects#${entry.id}`}
                    className={`font-bold transition-colors duration-200 after:absolute after:inset-0 after:z-[1] group-hover:text-primary ${lead ? "text-2xl md:text-3xl" : "text-xl"}`}
                >
                    {entry.name}
                </Link>
                <p className={`text-muted dark:text-muted-dark ${lead ? "text-base md:text-lg" : "text-sm md:text-base"}`}>{entry.tagline}</p>
            </div>
            {media && <SpotlightMedia item={media} />}
        </article>
    );
}

function SpotlightMedia({ item }: { item: ProjectMedia }) {
    const reducedMotion = useReducedMotion();
    const fill = "absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]";
    return (
        <figure className={`order-first relative aspect-video w-full overflow-hidden rounded-lg bg-neutral-200 dark:bg-neutral-800 ${MEDIA_EDGE}`}>
            {item.kind === "video" ? (
                <LoopingVideo item={item} still={reducedMotion} className={fill} />
            ) : (
                <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" className={`${fill} object-top`} />
            )}
        </figure>
    );
}
