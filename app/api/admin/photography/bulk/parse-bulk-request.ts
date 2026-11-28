import type { PhotoBulkAction, PhotoBulkRequest } from "@/app/lib/photo-bulk-types";

export const MAX_BULK_PHOTOS = 2000;

type ParsedRequest = { request: PhotoBulkRequest } | { error: string };
type ActionInput = Record<string, unknown>;
type ActionParser = (input: ActionInput) => PhotoBulkAction | null;

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function nonEmptyText(value: unknown): string | null {
  return isString(value) && value.trim() ? value.trim() : null;
}

function uniqueStrings(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(new Set(value.filter(isString).filter(Boolean)));
}

function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

function parseCategoryAction(type: "addCategories" | "removeCategories"): ActionParser {
  return (input) => {
    const categorySlugs = uniqueStrings(input.categorySlugs);
    return categorySlugs.length > 0 ? { type, categorySlugs } : null;
  };
}

const ACTION_PARSERS: Record<PhotoBulkAction["type"], ActionParser> = {
  addCategories: parseCategoryAction("addCategories"),
  removeCategories: parseCategoryAction("removeCategories"),
  addToSeries: (input) => {
    const seriesId = nonEmptyText(input.seriesId);
    return seriesId ? { type: "addToSeries", seriesId } : null;
  },
  setTakenAt: (input) =>
    isString(input.takenAt) && isCalendarDate(input.takenAt) ? { type: "setTakenAt", takenAt: input.takenAt } : null,
  setCamera: (input) => {
    const camera = nonEmptyText(input.camera);
    return camera ? { type: "setCamera", camera } : null;
  },
  setInGallery: (input) =>
    typeof input.inGallery === "boolean" ? { type: "setInGallery", inGallery: input.inGallery } : null,
  delete: () => ({ type: "delete" }),
};

function parseAction(raw: unknown): PhotoBulkAction | null {
  if (!raw || typeof raw !== "object") return null;
  const input = raw as ActionInput;
  if (!isString(input.type) || !Object.hasOwn(ACTION_PARSERS, input.type)) return null;
  return ACTION_PARSERS[input.type as PhotoBulkAction["type"]](input);
}

export function parseBulkRequest(body: unknown): ParsedRequest {
  const input = (body && typeof body === "object" ? body : {}) as ActionInput;
  const photoIds = uniqueStrings(input.photoIds);
  if (photoIds.length === 0) return { error: "Choose at least one photo." };
  if (photoIds.length > MAX_BULK_PHOTOS) return { error: `Choose at most ${MAX_BULK_PHOTOS} photos at a time.` };

  const action = parseAction(input.action);
  if (!action) return { error: "That action is missing or has an invalid value." };
  return { request: { photoIds, action } };
}
