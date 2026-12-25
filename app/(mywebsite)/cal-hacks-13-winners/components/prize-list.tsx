import type { Prize } from "../lib/prizes";
import { ProjectLink } from "./project-link";

function PrizeRow({ prize, showSponsor }: { prize: Prize; showSponsor: boolean }) {
    return (
        <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
            <dt>
                {showSponsor && <span className="block font-semibold">{prize.sponsor}</span>}
                <span className={showSponsor ? "text-muted dark:text-muted-dark" : "font-semibold"}>{prize.title}</span>
            </dt>
            <dd>
                <ul className="flex flex-col gap-1">
                    {prize.winners.map((winner) => (
                        <li key={winner.url}><ProjectLink project={winner} /></li>
                    ))}
                </ul>
            </dd>
        </div>
    );
}

export function PrizeList({ prizes, showSponsor = false }: { prizes: Prize[]; showSponsor?: boolean }) {
    return (
        <dl className="flex flex-col gap-6">
            {prizes.map((prize) => (
                <PrizeRow key={`${prize.sponsor} ${prize.title}`} prize={prize} showSponsor={showSponsor} />
            ))}
        </dl>
    );
}
