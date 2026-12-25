import type { Metadata } from "next";
import CONFIG from "@/app/lib/config";
import getMetadata from "@/app/lib/metadata";
import { PERSON_REFERENCE, WEBSITE_REFERENCE } from "@/app/lib/structured-data";
import { AWARDED_PRIZE_COUNT, SUBMITTED_PROJECT_COUNT, WINNING_PROJECT_COUNT } from "./prizes";

export const WINNERS_PATH = "/cal-hacks-13-winners";

const PAGE_URL = new URL(WINNERS_PATH, CONFIG.API_URL).toString();
const TITLE = `Cal Hacks 13.0 Winners: All ${AWARDED_PRIZE_COUNT} Prizes`;
const DESCRIPTION = `Every Cal Hacks 13.0 winner: ${AWARDED_PRIZE_COUNT} prizes across ${WINNING_PROJECT_COUNT} of ${SUBMITTED_PROJECT_COUNT} projects. Sophi won First Overall, and Standard Response won the most prizes with six.`;

export const winnersMetadata: Metadata = {
    ...getMetadata({ title: TITLE, description: DESCRIPTION, subtitle: "October 23–25, 2026" }),
    alternates: { canonical: PAGE_URL },
};

export const winnersJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${PAGE_URL}#article`,
    headline: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    mainEntityOfPage: PAGE_URL,
    inLanguage: "en",
    author: PERSON_REFERENCE,
    publisher: PERSON_REFERENCE,
    isPartOf: WEBSITE_REFERENCE,
    about: {
        "@type": "Event",
        name: "Cal Hacks 13.0",
        startDate: "2026-10-23",
        endDate: "2026-10-25",
        url: "https://cal-hacks-13-0.devpost.com/",
        location: { "@type": "Place", name: "Palace of Fine Arts", address: "San Francisco, CA" },
    },
};
