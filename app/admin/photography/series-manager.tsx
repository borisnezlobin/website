"use client";

import { useState } from "react";
import SeriesEditor from "./series-editor";
import SeriesList from "./series-list";
import type { Photo } from "./types";
import { useSeriesSummaries } from "./use-series-summaries";

type EditState = "list" | { mode: "new" } | { mode: "edit"; slug: string };

export default function SeriesManager({
  photos,
}: {
  photos: Photo[];
}) {
  const { series: list, loading, refetch: fetchList } = useSeriesSummaries();
  const [view, setView] = useState<EditState>("list");

  if (view !== "list") {
    return (
      <SeriesEditor
        slug={view.mode === "edit" ? view.slug : null}
        photos={photos}
        onBack={() => {
          setView("list");
          fetchList();
        }}
      />
    );
  }

  return (
    <SeriesList
      series={list}
      loading={loading}
      onCreate={() => setView({ mode: "new" })}
      onEdit={(slug) => setView({ mode: "edit", slug })}
    />
  );
}
