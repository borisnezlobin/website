import prizeData from "../data/prizes.json";

export type Winner = { name: string; url: string };
export type Prize = { sponsor: string; title: string; winners: Winner[] };
export type ProjectTally = Winner & { prizeCount: number };

const ORGANIZER = "Cal Hacks";
const PRIZES: Prize[] = prizeData;

export const SUBMITTED_PROJECT_COUNT = 651;
export const ORGANIZER_PRIZES = PRIZES.filter((prize) => prize.sponsor === ORGANIZER);
export const SPONSOR_PRIZES = PRIZES.filter((prize) => prize.sponsor !== ORGANIZER);

function tallyByProject(prizes: Prize[]): ProjectTally[] {
    const tallies = new Map<string, ProjectTally>();
    for (const winner of prizes.flatMap((prize) => prize.winners)) {
        const prizeCount = (tallies.get(winner.url)?.prizeCount ?? 0) + 1;
        tallies.set(winner.url, { ...winner, prizeCount });
    }
    return [...tallies.values()].sort((a, b) => b.prizeCount - a.prizeCount || a.name.localeCompare(b.name));
}

const PROJECT_TALLIES = tallyByProject(PRIZES);

export const WINNING_PROJECT_COUNT = PROJECT_TALLIES.length;
export const AWARDED_PRIZE_COUNT = PROJECT_TALLIES.reduce((total, project) => total + project.prizeCount, 0);
export const MULTI_PRIZE_PROJECTS = PROJECT_TALLIES.filter((project) => project.prizeCount > 1);
