"use client";

import type { PhotoBulkUpdate } from "@/app/lib/photo-bulk-types";
import { CheckboxBox } from "./selection-checkbox";
import { photoCountLabel } from "./photo-count-copy";
import type { SelectionState } from "./use-photo-selection";
import type { Category, Photo } from "./types";

type ApplyUpdate = (update: PhotoBulkUpdate, successMessage: string) => void;

function membershipState(photos: Photo[], slug: string): SelectionState {
  const members = photos.filter((photo) => photo.categorySlugs.includes(slug)).length;
  if (members === 0) return false;
  return members === photos.length ? true : "mixed";
}

function toggleUpdate(
  category: Category,
  state: SelectionState,
  count: number,
): { update: PhotoBulkUpdate; message: string } {
  const countLabel = photoCountLabel(count);
  if (state === true) {
    return {
      update: { type: "removeCategories", categorySlugs: [category.slug] },
      message: `Removed ${category.label} from ${countLabel}`,
    };
  }
  return {
    update: { type: "addCategories", categorySlugs: [category.slug] },
    message: `Added ${countLabel} to ${category.label}`,
  };
}

export default function BulkCategoryPanel({
  photos,
  categories,
  busy,
  onApply,
}: {
  photos: Photo[];
  categories: Category[];
  busy: boolean;
  onApply: ApplyUpdate;
}) {
  if (categories.length === 0) {
    return <p className="text-sm text-muted dark:text-muted-dark">No categories yet. Create one on the Categories tab.</p>;
  }

  return (
    <div role="group" aria-label="Categories for the selected photos" className="flex flex-wrap gap-1">
      {categories.map((category) => {
        const state = membershipState(photos, category.slug);
        const { update, message } = toggleUpdate(category, state, photos.length);
        return (
          <button
            key={category.id}
            type="button"
            role="checkbox"
            aria-checked={state}
            disabled={busy}
            onClick={() => onApply(update, message)}
            className="flex h-10 items-center gap-2 rounded-md px-3 text-sm transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 disabled:opacity-50 dark:hover:bg-neutral-800"
          >
            <CheckboxBox state={state} />
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
