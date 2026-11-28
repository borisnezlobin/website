import db from "@/app/lib/db";
import { deleteFromR2, r2KeysFor } from "@/app/lib/r2";
import { revalidatePhotoCaches } from "./photo-cache";
import { findSeriesSlugsContaining } from "./photo-records";

async function deleteStoredImages(photoIds: string[]) {
  const keys = photoIds.flatMap((id) => Object.values(r2KeysFor(id)));
  await Promise.allSettled(keys.map((key) => deleteFromR2(key)));
}

export async function deletePhotos(photoIds: string[]): Promise<string[]> {
  const { deletedIds, seriesSlugs } = await db.$transaction(async (tx) => {
    const existing = await tx.photograph.findMany({ where: { id: { in: photoIds } }, select: { id: true } });
    const ids = existing.map((row) => row.id);
    const slugs = await findSeriesSlugsContaining(tx, ids);
    await tx.photograph.deleteMany({ where: { id: { in: ids } } });
    return { deletedIds: ids, seriesSlugs: slugs };
  });

  await deleteStoredImages(deletedIds);
  revalidatePhotoCaches(seriesSlugs);
  return deletedIds;
}
