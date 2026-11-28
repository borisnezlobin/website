"use client";

import { useMemo } from "react";
import { ImageSquareIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import type { PhotoBulkUpdate } from "@/app/lib/photo-bulk-types";
import { Button } from "../components/button";
import { ToastStack } from "../components/toast-stack";
import { useToasts, useUndoShortcut } from "../components/use-toasts";
import BulkActionBar from "./bulk-action-bar";
import PhotoListItem from "./photo-list-item";
import { SelectionCheckbox } from "./selection-checkbox";
import type { Photo } from "./types";
import type { AdminFetchState } from "./use-admin-fetch";
import { useBulkUpdate } from "./use-bulk-update";
import { usePhotoSelection } from "./use-photo-selection";
import { useUndoableDelete } from "./use-undoable-delete";

function distinctCameras(photos: Photo[]): string[] {
  const cameras = photos.map((photo) => photo.camera).filter((camera): camera is string => Boolean(camera));
  return Array.from(new Set(cameras)).sort();
}

function EmptyLibrary() {
  return (
    <div className="py-16 text-center text-muted dark:text-muted-dark">
      <ImageSquareIcon size={48} className="mx-auto mb-4 opacity-50" aria-hidden />
      <p>No photos yet. Add your first one.</p>
    </div>
  );
}

export default function PhotoList({
  library,
  onCreate,
  onSelect,
}: {
  library: AdminFetchState;
  onCreate: () => void;
  onSelect: (p: Photo) => void;
}) {
  const { photos, categories, loading } = library;
  const { toasts, showToast, settleToast, runToastAction } = useToasts();
  useUndoShortcut(toasts, runToastAction);
  const { pendingIds, scheduleDelete } = useUndoableDelete(library, showToast);
  const { busy, runUpdate } = useBulkUpdate(library, showToast);

  const visiblePhotos = useMemo(() => photos.filter((photo) => !pendingIds.has(photo.id)), [photos, pendingIds]);
  const orderedIds = useMemo(() => visiblePhotos.map((photo) => photo.id), [visiblePhotos]);
  const selection = usePhotoSelection(orderedIds);
  const selectedPhotos = useMemo(
    () => visiblePhotos.filter((photo) => selection.selectedIds.has(photo.id)),
    [visiblePhotos, selection.selectedIds],
  );
  const cameraSuggestions = useMemo(() => distinctCameras(photos), [photos]);
  const labelBySlug = useMemo(() => new Map(categories.map((c) => [c.slug, c.label])), [categories]);

  function deleteSelected() {
    scheduleDelete(selectedPhotos);
    selection.clear();
  }

  function toggleAll() {
    if (selection.allState === true) selection.clear();
    else selection.selectAll();
  }

  const applyToSelection = (update: PhotoBulkUpdate, successMessage: string) =>
    runUpdate(Array.from(selection.selectedIds), update, successMessage);

  const showList = !loading && visiblePhotos.length > 0;

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        {showList ? (
          <SelectionCheckbox state={selection.allState} onToggle={toggleAll} className="px-2">
            Select all
          </SelectionCheckbox>
        ) : (
          <span />
        )}
        <Button variant="primary" onClick={onCreate}>
          <PlusIcon size={18} aria-hidden />
          Add photo
        </Button>
      </div>
      {loading && <div className="text-muted dark:text-muted-dark">Loading…</div>}
      {!loading && visiblePhotos.length === 0 && <EmptyLibrary />}
      {showList && (
        <ul className="flex flex-col gap-2">
          {visiblePhotos.map((photo) => (
            <PhotoListItem
              key={photo.id}
              photo={photo}
              categoryLabels={photo.categorySlugs.map((slug) => labelBySlug.get(slug) ?? slug)}
              selected={selection.selectedIds.has(photo.id)}
              onToggleSelected={(extendRange) => selection.toggle(photo.id, extendRange)}
              onOpen={() => onSelect(photo)}
              onDelete={() => scheduleDelete([photo])}
            />
          ))}
        </ul>
      )}
      <div className="sticky bottom-4 z-20 mt-4 flex flex-col gap-2">
        <ToastStack toasts={toasts} onSettle={settleToast} onAction={runToastAction} />
        {selectedPhotos.length > 0 && (
          <BulkActionBar
            photos={selectedPhotos}
            categories={categories}
            cameraSuggestions={cameraSuggestions}
            busy={busy}
            onApply={applyToSelection}
            onDelete={deleteSelected}
            onClearSelection={selection.clear}
          />
        )}
      </div>
    </>
  );
}
