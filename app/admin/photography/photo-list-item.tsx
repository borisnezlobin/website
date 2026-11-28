"use client";

import { CaretRightIcon, EyeSlashIcon, TrashIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "../components/button";
import { StatusBadge } from "../components/status-badge";
import { SelectionCheckbox } from "./selection-checkbox";
import type { Photo } from "./types";

const takenAtFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeZone: "UTC" });

function formatTakenAt(takenAt: string | null): string {
  return takenAt ? takenAtFormat.format(new Date(takenAt)) : "No date";
}

export default function PhotoListItem({
  photo,
  categoryLabels,
  selected,
  onToggleSelected,
  onOpen,
  onDelete,
}: {
  photo: Photo;
  categoryLabels: string[];
  selected: boolean;
  onToggleSelected: (extendRange: boolean) => void;
  onOpen: () => void;
  onDelete: () => void;
}) {
  function openOrExtendSelection(event: React.MouseEvent) {
    if (event.shiftKey) onToggleSelected(true);
    else onOpen();
  }

  return (
    <li
      className={`group relative flex items-center gap-2 rounded-lg bg-white py-2 pl-1 pr-2 shadow-sm transition-shadow dark:bg-neutral-900 sm:gap-3 ${
        selected
          ? "ring-2 ring-neutral-900 dark:ring-white"
          : "ring-1 ring-neutral-200 hover:ring-neutral-400 dark:ring-neutral-800 dark:hover:ring-neutral-600"
      }`}
    >
      <SelectionCheckbox
        state={selected}
        label={`Select "${photo.title}"`}
        onToggle={(event) => onToggleSelected(event.shiftKey)}
        className="relative z-10"
      />
      <img src={photo.thumbUrl} alt="" className="h-16 w-16 shrink-0 rounded object-cover" />
      <button
        type="button"
        onClick={openOrExtendSelection}
        onMouseDown={(event) => event.shiftKey && event.preventDefault()}
        className="min-w-0 flex-1 text-left after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-neutral-400"
      >
        <span className="flex items-center gap-2">
          <span className="truncate font-medium">{photo.title}</span>
          {!photo.inGallery && <StatusBadge tone="caution" icon={EyeSlashIcon} label="Hidden" />}
        </span>
        <span className="block truncate text-sm text-muted dark:text-muted-dark">
          {categoryLabels.length > 0 ? categoryLabels.join(", ") : "Uncategorized"}
        </span>
        <span className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted dark:text-muted-dark">
          <span>{formatTakenAt(photo.takenAt)}</span>
          <span className="tabular-nums">{photo.likes} likes</span>
        </span>
      </button>
      <Button
        variant="quietDanger"
        size="icon"
        onClick={onDelete}
        aria-label={`Delete "${photo.title}"`}
        title="Delete photo"
        className="relative z-10 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100"
      >
        <TrashIcon size={18} aria-hidden />
      </Button>
      <CaretRightIcon size={20} className="hidden shrink-0 text-muted dark:text-muted-dark sm:block" aria-hidden />
    </li>
  );
}
