import type { Winner } from "../lib/prizes";

export function ProjectLink({ project }: { project: Winner }) {
    return (
        <a href={project.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 link">
            {project.name}
        </a>
    );
}
