import type { ProjectTally } from "../lib/prizes";
import { ProjectLink } from "./project-link";

const LEADER_MARK = "size-5 bg-primary sm:size-6";
const OTHER_MARK = "size-3 bg-muted dark:bg-muted-dark";

function PrizeMarks({ count, isLeader }: { count: number; isLeader: boolean }) {
    return (
        <span role="img" aria-label={`${count} prizes`} className="flex items-center gap-1.5">
            {Array.from({ length: count }, (_, index) => (
                <span key={index} className={isLeader ? LEADER_MARK : OTHER_MARK} />
            ))}
        </span>
    );
}

export function PrizeTally({ projects }: { projects: ProjectTally[] }) {
    const mostPrizes = projects[0].prizeCount;
    return (
        <ol className="flex flex-col gap-3">
            {projects.map((project) => {
                const isLeader = project.prizeCount === mostPrizes;
                return (
                    <li key={project.url} className={`grid items-center gap-x-6 gap-y-1 sm:grid-cols-[1fr_12rem] ${isLeader ? "mb-3 text-2xl font-semibold" : ""}`}>
                        <span><ProjectLink project={project} /></span>
                        <PrizeMarks count={project.prizeCount} isLeader={isLeader} />
                    </li>
                );
            })}
        </ol>
    );
}
