import db from "@/app/lib/db";
import type { PhotoBulkUpdate } from "@/app/lib/photo-bulk-types";
import type { Photo } from "@/app/lib/photo-types";
import { revalidatePhotoCaches } from "../photo-cache";
import { findSerializedPhotos, findSeriesSlugsContaining, type PhotoTransaction } from "../photo-records";

type UpdateOf<T extends PhotoBulkUpdate["type"]> = Extract<PhotoBulkUpdate, { type: T }>;

async function touchPhotos(tx: PhotoTransaction, photoIds: string[], data: Record<string, unknown> = {}) {
  await tx.photograph.updateMany({ where: { id: { in: photoIds } }, data: { ...data, updatedAt: new Date() } });
}

async function changeCategoryMembership(
  tx: PhotoTransaction,
  photoIds: string[],
  categorySlugs: string[],
  relation: "connect" | "disconnect",
) {
  const photoRefs = photoIds.map((id) => ({ id }));
  for (const slug of categorySlugs) {
    await tx.category.update({ where: { slug }, data: { photos: { [relation]: photoRefs } } });
  }
  await touchPhotos(tx, photoIds);
}

async function appendToSeries(tx: PhotoTransaction, photoIds: string[], seriesId: string) {
  const members = await tx.seriesPhoto.findMany({ where: { seriesId }, select: { photoId: true, position: true } });
  const memberIds = new Set(members.map((member) => member.photoId));
  const nextPosition = members.reduce((max, member) => Math.max(max, member.position + 1), 0);
  const newcomers = photoIds.filter((id) => !memberIds.has(id));
  await tx.seriesPhoto.createMany({
    data: newcomers.map((photoId, offset) => ({ seriesId, photoId, position: nextPosition + offset })),
  });
  await tx.series.update({ where: { id: seriesId }, data: { updatedAt: new Date() } });
}

const BULK_UPDATE_HANDLERS: {
  [T in PhotoBulkUpdate["type"]]: (tx: PhotoTransaction, photoIds: string[], update: UpdateOf<T>) => Promise<void>;
} = {
  addCategories: (tx, ids, update) => changeCategoryMembership(tx, ids, update.categorySlugs, "connect"),
  removeCategories: (tx, ids, update) => changeCategoryMembership(tx, ids, update.categorySlugs, "disconnect"),
  addToSeries: (tx, ids, update) => appendToSeries(tx, ids, update.seriesId),
  setTakenAt: (tx, ids, update) => touchPhotos(tx, ids, { takenAt: new Date(update.takenAt) }),
  setCamera: (tx, ids, update) => touchPhotos(tx, ids, { camera: update.camera }),
  setInGallery: (tx, ids, update) => touchPhotos(tx, ids, { inGallery: update.inGallery }),
};

function runBulkUpdate(tx: PhotoTransaction, photoIds: string[], update: PhotoBulkUpdate): Promise<void> {
  const handler = BULK_UPDATE_HANDLERS[update.type] as (
    tx: PhotoTransaction,
    photoIds: string[],
    update: PhotoBulkUpdate,
  ) => Promise<void>;
  return handler(tx, photoIds, update);
}

export async function applyBulkUpdate(photoIds: string[], update: PhotoBulkUpdate): Promise<Photo[]> {
  const { photos, seriesSlugs } = await db.$transaction(async (tx) => {
    const slugsBefore = await findSeriesSlugsContaining(tx, photoIds);
    await runBulkUpdate(tx, photoIds, update);
    const slugsAfter = await findSeriesSlugsContaining(tx, photoIds);
    return { photos: await findSerializedPhotos(tx, photoIds), seriesSlugs: [...slugsBefore, ...slugsAfter] };
  });

  revalidatePhotoCaches(seriesSlugs);
  return photos;
}
