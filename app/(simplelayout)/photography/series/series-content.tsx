"use client";

import { useState } from "react";
import type { Photo, Series } from "@/app/lib/photo-types";
import PhotoFullscreen from "./photo-fullscreen";
import SeriesIntro from "./series-intro";
import SeriesSection from "./series-section";

export default function SeriesContent({ series }: { series: Series }) {
  const [fullscreen, setFullscreen] = useState<Photo | null>(null);

  return (
    <>
      <main
        className="photo-series relative -mt-[3rem] mx-[calc(50%-50vw)] text-light-foreground dark:text-dark-foreground"
      >
        <SeriesIntro
          title={series.title}
          description={series.description}
          count={series.photos.length}
        />
        {series.photos.map((photo, i) => (
          <SeriesSection
            key={photo.id}
            photo={photo}
            index={i}
            total={series.photos.length}
            onOpenFullscreen={setFullscreen}
          />
        ))}
      </main>
      {fullscreen && (
        <PhotoFullscreen
          src={fullscreen.image}
          alt={fullscreen.title}
          onClose={() => setFullscreen(null)}
        />
      )}
    </>
  );
}
