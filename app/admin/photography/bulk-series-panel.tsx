"use client";

import { FilmStripIcon } from "@phosphor-icons/react/dist/ssr";
import type { PhotoBulkUpdate } from "@/app/lib/photo-bulk-types";
import { photoCountLabel } from "./photo-count-copy";
import { useSeriesSummaries } from "./use-series-summaries";

export default function BulkSeriesPanel({
  count,
  busy,
  onApply,
}: {
  count: number;
  busy: boolean;
  onApply: (update: PhotoBulkUpdate, successMessage: string) => void;
}) {
  const { series, loading } = useSeriesSummaries();

  if (loading && series.length === 0) {
    return <p className="text-sm text-muted dark:text-muted-dark">Loading series…</p>;
  }
  if (series.length === 0) {
    return <p className="text-sm text-muted dark:text-muted-dark">No series yet. Create one on the Series tab.</p>;
  }

  return (
    <ul className="flex flex-wrap gap-1">
      {series.map((entry) => (
        <li key={entry.id}>
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              onApply({ type: "addToSeries", seriesId: entry.id }, `Added ${photoCountLabel(count)} to ${entry.title}`)
            }
            className="flex h-10 items-center gap-2 rounded-md px-3 text-sm transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 disabled:opacity-50 dark:hover:bg-neutral-800"
          >
            <FilmStripIcon size={16} aria-hidden className="text-muted dark:text-muted-dark" />
            {entry.title}
            <span className="tabular-nums text-muted dark:text-muted-dark">{entry.count}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
