import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { MORE_LINK, TEXT_LINK } from "../link-styles";

type Feat = {
    id: string;
    figure?: string;
    figureUnit?: string;
    statement: ReactNode;
    link?: { href: string; label: string };
};

function buildFeats(incaSteps: string): Feat[] {
    return [
        {
            id: "inca",
            figure: incaSteps,
            figureUnit: "steps",
            statement: <>I&rsquo;m the first person to count every step on the Inca Trail.</>,
            link: { href: "/inca", label: "See where every step is" },
        },
        {
            id: "essays",
            statement: (
                <>
                    My essays <InlineLink href="/writing/i-see-dead-people">I See Dead People</InlineLink> and{" "}
                    <InlineLink href="/writing/pausd-mvc">Broken Promises</InlineLink> changed school board members&rsquo; minds. They helped bring
                    multivariable calculus back to my high school.
                </>
            ),
        },
        {
            id: "enf",
            statement: (
                <>
                    I reverse-engineered a German company&rsquo;s live feed to publish the only public log of Europe&rsquo;s grid frequency. They asked me
                    (very nicely) to stop.
                </>
            ),
            link: { href: "/writing/enf-data", label: "Read how I built it" },
        },
        {
            id: "calhacks",
            figure: "6",
            figureUnit: "prizes",
            statement: <>My team won six prizes at Cal Hacks 13, a record. Before us, no team in Cal Hacks history had won more than three.</>,
            link: { href: "/writing/calhacks-record", label: "How we did it" },
        },
    ];
}

export function DoStuffSection({ incaSteps }: { incaSteps: string }) {
    return (
        <section className="w-full max-w-6xl mx-auto px-8 pb-32 md:pb-48 print:hidden">
            <h2 className="idolic-signature-type text-5xl md:text-7xl leading-tight text-muted dark:text-muted-dark mb-12 md:mb-16">I do stuff.</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14 list-none">
                {buildFeats(incaSteps).map((feat) => (
                    <li key={feat.id} className="md:even:mt-24">
                        <FeatItem feat={feat} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

function FeatItem({ feat }: { feat: Feat }) {
    const body = (
        <>
            {feat.figure && (
                <span className="flex items-baseline gap-3 mb-3">
                    <span className={`idolic-signature-type leading-none text-primary ${figureSize(feat.figure)}`}>{feat.figure}</span>
                    <span className="text-muted dark:text-muted-dark">{feat.figureUnit}</span>
                </span>
            )}
            <span className="block text-lg md:text-xl leading-snug">{feat.statement}</span>
        </>
    );
    if (!feat.link) return <div>{body}</div>;
    return (
        <Link href={feat.link.href} {...externalLinkProps(feat.link.href)} className="group block">
            {body}
            <span className={`mt-3 text-sm group-hover:underline ${MORE_LINK}`}>
                {feat.link.label}
                <ArrowRightIcon weight="bold" size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
            </span>
        </Link>
    );
}

// A one- or two-digit figure carries far less ink than "9,862" at the same size,
// so short figures get a size up to keep the same visual weight.
function figureSize(figure: string) {
    return figure.length <= 2 ? "text-5xl md:text-6xl" : "text-3xl md:text-4xl";
}

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link href={href} className={TEXT_LINK}>
            {children}
        </Link>
    );
}

function externalLinkProps(url: string) {
    if (!url.startsWith("http")) return {};
    return { target: "_blank", rel: "noopener noreferrer" };
}
