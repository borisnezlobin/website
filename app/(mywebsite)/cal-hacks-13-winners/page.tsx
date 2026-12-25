import Link from "next/link";
import type { ReactNode } from "react";
import { PrizeList } from "./components/prize-list";
import { PrizeTally } from "./components/prize-tally";
import {
    AWARDED_PRIZE_COUNT,
    MULTI_PRIZE_PROJECTS,
    ORGANIZER_PRIZES,
    SPONSOR_PRIZES,
    SUBMITTED_PROJECT_COUNT,
    WINNING_PROJECT_COUNT,
} from "./lib/prizes";
import { winnersJsonLd, winnersMetadata } from "./lib/winners-seo";

export const metadata = winnersMetadata;

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="mt-16">
            <h2 className="mb-6 text-2xl font-semibold">{title}</h2>
            {children}
        </section>
    );
}

export default function CalHacksWinnersPage() {
    return (
        <main className="pagepad">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(winnersJsonLd) }} />
            <article className="mx-auto max-w-3xl">
                <h1 className="text-balance text-4xl font-semibold sm:text-5xl">Cal Hacks 13.0 winners</h1>
                <p className="mt-6 text-lg">
                    Cal Hacks 13.0 gave out {AWARDED_PRIZE_COUNT} prizes to {WINNING_PROJECT_COUNT} of its {SUBMITTED_PROJECT_COUNT} projects
                    on October 25, 2026. Sophi won First Overall. Standard Response won six prizes, the most of any project.
                </p>
                <p className="mt-4 text-lg">
                    I built Standard Response with Brendan Giang, Jerry Yan and David Wu.{" "}
                    <Link href="/writing/calhacks-record" className="underline underline-offset-4 link">Read how we did it</Link>.
                </p>
                <Section title="Projects with more than one prize">
                    <PrizeTally projects={MULTI_PRIZE_PROJECTS} />
                </Section>
                <Section title="Cal Hacks prizes">
                    <PrizeList prizes={ORGANIZER_PRIZES} />
                </Section>
                <Section title="Sponsor prizes">
                    <PrizeList prizes={SPONSOR_PRIZES} showSponsor />
                </Section>
            </article>
        </main>
    );
}
