import type { Prisma } from "@/prisma/awooga/client";
import { serializePhoto } from "@/app/lib/photo-feed";
import type { Photo } from "@/app/lib/photo-types";

export type PhotoTransaction = Prisma.TransactionClient;

export const photoInclude = { categories: { select: { slug: true } } } as const;

export async function findSeriesSlugsContaining(tx: PhotoTransaction, photoIds: string[]): Promise<string[]> {
  const memberships = await tx.seriesPhoto.findMany({
    where: { photoId: { in: photoIds } },
    select: { series: { select: { slug: true } } },
  });
  return memberships.map((membership) => membership.series.slug);
}

export async function findSerializedPhotos(tx: PhotoTransaction, photoIds: string[]): Promise<Photo[]> {
  const rows = await tx.photograph.findMany({
    where: { id: { in: photoIds } },
    orderBy: { createdAt: "desc" },
    include: photoInclude,
  });
  return rows.map((row) => serializePhoto(row));
}
