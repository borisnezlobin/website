"use client";

import { Fragment, useRef } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useIsVisible } from "@/app/utils/use-is-visible";
import HorizontalScroll from "../scroll-horizontal";
import { LandingPageBadge } from "../landing-page-badge";
import { Chip } from "../chip";
import { ProjectSpotlight } from "./project-spotlight";
import { MORE_LINK, TEXT_LINK } from "../link-styles";

const contributions = [
    { title: "TypeHero", description: "Profanity filter, DevEx, and UI", url: "https://typehero.dev" },
    { title: "Overlayed", description: "", url: "https://overlayed.dev" },
    { title: "helloSystem OS", description: "System apps", url: "https://hellosystem.github.io/docs/" },
    { title: "ShadowFinder", description: "CLI Caching", url: "https://github.com/bellingcat/ShadowFinder" },
];

const experience = [
    {
        organization: "Vals AI",
        work: [
            { label: "Stripe payments" },
            { label: "Large-scale data engineering" },
        ],
    },
    {
        organization: "Lockheed Martin",
        work: [
            { label: "Solar data analysis" },
            { label: "OpenCV" },
            { label: "Data science" },
            { label: "980x faster CSV reads", highlight: true },
        ],
    },
];

const currentWork = [
    { label: "standardphysics.app", url: "https://standardphysics.app" },
    { label: "defect.tech", url: "https://defect.tech" },
];

export function ProgrammerSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isVisible = useIsVisible(ref);

    return (
        <section className="landing-section !min-h-0 pt-32 md:pt-40 pb-6 md:pb-8">
            <div
                ref={ref}
                className={`max-w-6xl mx-auto px-8 w-full flex flex-col gap-20 md:gap-28 transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
            >
                <div className="flex flex-col gap-10">
                    <h2 className="idolic-signature-type text-5xl md:text-7xl leading-tight text-muted dark:text-muted-dark">
                        Building things.
                    </h2>
                    <ProjectSpotlight />
                    <Link href="/projects" className={`${MORE_LINK} self-start`}>
                        See all projects <ArrowRightIcon weight="bold" size={14} />
                    </Link>
                </div>

                <div className="flex flex-col gap-12 md:gap-16">
                    <div className="flex flex-col gap-6">
                        <h3 className="text-sm text-muted dark:text-muted-dark font-normal">
                            Experience
                        </h3>
                        {experience.map((job) => (
                            <div key={job.organization} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                <span className="font-bold text-lg sm:mr-4">{job.organization}</span>
                                <div className="flex flex-wrap gap-2">
                                    {job.work.map((work) => (
                                        <Chip key={work.label} highlight={work.highlight}>
                                            {work.label}
                                        </Chip>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <p className="mt-6 text-muted dark:text-muted-dark">
                            Currently working on{" "}
                            {currentWork.map((work, i) => (
                                <Fragment key={work.url}>
                                    {i > 0 && " and "}
                                    <Link href={work.url} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                                        {work.label}
                                    </Link>
                                </Fragment>
                            ))}
                            .
                        </p>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h3 className="text-sm text-muted dark:text-muted-dark font-normal">
                            Open source
                        </h3>
                        <HorizontalScroll>
                            {contributions.map((c, i) => (
                                <LandingPageBadge
                                    title={c.title}
                                    description={c.description}
                                    key={`contribution ${i}`}
                                    url={c.url}
                                    className="inline-block w-max flex-shrink-0 flex-row items-center"
                                    index={i}
                                />
                            ))}
                        </HorizontalScroll>
                    </div>
                </div>
            </div>
        </section>
    );
}
