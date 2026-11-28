"use client";

import { useEffect, useId, useState } from "react";
import {
  CalendarBlankIcon,
  CameraIcon,
  EyeIcon,
  EyeSlashIcon,
  FilmStripIcon,
  TagIcon,
  TrashIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { PhotoBulkUpdate } from "@/app/lib/photo-bulk-types";
import { Button } from "../components/button";
import BulkCategoryPanel from "./bulk-category-panel";
import BulkSeriesPanel from "./bulk-series-panel";
import BulkValuePanel from "./bulk-value-panel";
import { photoCountLabel } from "./photo-count-copy";
import type { Category, Photo } from "./types";

type PanelKind = "categories" | "series" | "date" | "camera";
type ApplyUpdate = (update: PhotoBulkUpdate, successMessage: string) => Promise<boolean>;

const PANEL_TOGGLES: { kind: PanelKind; label: string; icon: Icon }[] = [
  { kind: "categories", label: "Change categories", icon: TagIcon },
  { kind: "series", label: "Add to series", icon: FilmStripIcon },
  { kind: "date", label: "Set date", icon: CalendarBlankIcon },
  { kind: "camera", label: "Set camera", icon: CameraIcon },
];

const PANELS_THAT_STAY_OPEN = new Set<PanelKind>(["categories"]);

function sharedValue(values: (string | null)[]): string {
  const first = values[0] ?? "";
  return values.every((value) => (value ?? "") === first) ? first : "";
}

function useEscapeKey(onEscape: () => void) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) onEscape();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onEscape]);
}

function GalleryButtons({ photos, busy, onApply }: { photos: Photo[]; busy: boolean; onApply: ApplyUpdate }) {
  const visibleCount = photos.filter((photo) => photo.inGallery).length;
  const countLabel = photoCountLabel(photos.length);
  return (
    <>
      {visibleCount < photos.length && (
        <Button
          variant="ghost"
          disabled={busy}
          onClick={() => onApply({ type: "setInGallery", inGallery: true }, `Put ${countLabel} back in the gallery`)}
        >
          <EyeIcon size={18} aria-hidden />
          Show in gallery
        </Button>
      )}
      {visibleCount > 0 && (
        <Button
          variant="ghost"
          disabled={busy}
          onClick={() => onApply({ type: "setInGallery", inGallery: false }, `Hid ${countLabel} from the gallery`)}
        >
          <EyeSlashIcon size={18} aria-hidden />
          Hide from gallery
        </Button>
      )}
    </>
  );
}

function OpenPanel({
  kind,
  photos,
  categories,
  cameraSuggestions,
  busy,
  apply,
}: {
  kind: PanelKind;
  photos: Photo[];
  categories: Category[];
  cameraSuggestions: string[];
  busy: boolean;
  apply: ApplyUpdate;
}) {
  const countLabel = photoCountLabel(photos.length);
  if (kind === "categories") return <BulkCategoryPanel photos={photos} categories={categories} busy={busy} onApply={apply} />;
  if (kind === "series") return <BulkSeriesPanel count={photos.length} busy={busy} onApply={apply} />;
  if (kind === "date") {
    return (
      <BulkValuePanel
        label="Date taken"
        inputType="date"
        initialValue={sharedValue(photos.map((photo) => photo.takenAt?.split("T")[0] ?? null))}
        submitLabel={`Set date on ${countLabel}`}
        busy={busy}
        onSubmit={(takenAt) => apply({ type: "setTakenAt", takenAt }, `Set the date on ${countLabel}`)}
      />
    );
  }
  return (
    <BulkValuePanel
      label="Camera"
      inputType="text"
      initialValue={sharedValue(photos.map((photo) => photo.camera))}
      suggestions={cameraSuggestions}
      submitLabel={`Set camera on ${countLabel}`}
      busy={busy}
      onSubmit={(camera) => apply({ type: "setCamera", camera }, `Set the camera on ${countLabel}`)}
    />
  );
}

export default function BulkActionBar({
  photos,
  categories,
  cameraSuggestions,
  busy,
  onApply,
  onDelete,
  onClearSelection,
}: {
  photos: Photo[];
  categories: Category[];
  cameraSuggestions: string[];
  busy: boolean;
  onApply: ApplyUpdate;
  onDelete: () => void;
  onClearSelection: () => void;
}) {
  const [openPanel, setOpenPanel] = useState<PanelKind | null>(null);
  const panelId = useId();

  useEscapeKey(() => (openPanel ? setOpenPanel(null) : onClearSelection()));

  async function apply(update: PhotoBulkUpdate, successMessage: string) {
    const succeeded = await onApply(update, successMessage);
    if (succeeded && openPanel && !PANELS_THAT_STAY_OPEN.has(openPanel)) setOpenPanel(null);
    return succeeded;
  }

  return (
    <section
      aria-label="Actions for selected photos"
      aria-busy={busy}
      className="animate-fade-in rounded-lg bg-white p-2 shadow-lg ring-1 ring-neutral-200 dark:bg-neutral-900 dark:ring-neutral-800"
    >
      {openPanel && (
        <div id={panelId} className="mb-2 border-b border-neutral-200 px-2 pb-3 pt-1 dark:border-neutral-800">
          <OpenPanel
            kind={openPanel}
            photos={photos}
            categories={categories}
            cameraSuggestions={cameraSuggestions}
            busy={busy}
            apply={apply}
          />
        </div>
      )}
      <div className="flex flex-wrap items-center gap-1">
        <span className="flex items-center">
          <Button variant="ghost" size="icon" onClick={onClearSelection} aria-label="Clear selection" title="Clear selection">
            <XIcon size={18} aria-hidden />
          </Button>
          <span className="pr-2 text-sm font-medium tabular-nums">{photos.length} selected</span>
        </span>
        {PANEL_TOGGLES.map(({ kind, label, icon: ToggleIcon }) => (
          <Button
            key={kind}
            variant="ghost"
            aria-expanded={openPanel === kind}
            aria-controls={openPanel === kind ? panelId : undefined}
            onClick={() => setOpenPanel((current) => (current === kind ? null : kind))}
          >
            <ToggleIcon size={18} aria-hidden weight={openPanel === kind ? "fill" : "regular"} />
            {label}
          </Button>
        ))}
        <GalleryButtons photos={photos} busy={busy} onApply={apply} />
        <Button variant="danger" disabled={busy} onClick={onDelete} className="ml-auto">
          <TrashIcon size={18} aria-hidden />
          Delete {photoCountLabel(photos.length)}
        </Button>
      </div>
    </section>
  );
}
