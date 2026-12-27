"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useIsVisible } from "@/app/utils/use-is-visible";
import { MORE_LINK } from "../link-styles";

type ArticlePreview = {
    title: string;
    description: string;
    slug: string;
    createdAt: Date;
};

export function WriterSection({ articles }: { articles: ArticlePreview[] }) {
    const ref = useRef<HTMLDivElement>(null);
    const isVisible = useIsVisible(ref);

    return (
        <section className="landing-section">
            <div
                ref={ref}
                className={`max-w-6xl mx-auto px-8 w-full flex flex-col gap-20 md:gap-28 transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
            >
                <div className="flex flex-col items-start gap-6">
                    <h2 className="idolic-signature-type text-5xl md:text-8xl leading-none text-muted dark:text-muted-dark">
                        I write things.
                    </h2>
                    <p className="max-w-4xl">
                        Sometimes I try to change the world—I helped reinstate multivariable calculus at my school with my writing!—and other times I
                        write the random thoughts I’ve got.
                    </p>
                </div>

                <div className="flex flex-col gap-0">
                    <h3 className="text-sm text-muted dark:text-muted-dark font-normal mb-4">
                        Recent articles
                    </h3>
                    {articles.slice(0, 3).map((article, i) => (
                        <Link
                            key={article.slug}
                            href={`/writing/${article.slug}`}
                            className="group w-full h-full flex flex-row items-baseline gap-4 py-4 border-b border-neutral-200 dark:border-neutral-800 first:border-t"
                        >
                            <div className="flex flex-col gap-1 flex-1 min-w-0">
                                <p className="font-semibold text-lg group-hover:text-primary transition-colors duration-200 truncate">
                                    {article.title}
                                </p>
                                <p className="text-muted dark:text-muted-dark text-sm truncate">
                                    {article.description}
                                </p>
                            </div>
                            <div className="h-full flex flex-col items-center justify-center mr-4">
                                <ArrowRightIcon
                                    weight="bold"
                                    size={14}
                                    className="text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0"
                                />
                            </div>
                        </Link>
                    ))}
                </div>

                <Link href="/writing" className={`${MORE_LINK} self-start`}>
                    See all articles <ArrowRightIcon weight="bold" size={14} />
                </Link>
            </div>
        </section>
    );
}
