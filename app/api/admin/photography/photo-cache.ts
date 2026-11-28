import { revalidateTag } from "next/cache";

export function revalidatePhotoCaches(affectedSeriesSlugs: string[] = []) {
  revalidateTag("photos");
  if (affectedSeriesSlugs.length === 0) return;
  revalidateTag("series");
  for (const slug of new Set(affectedSeriesSlugs)) revalidateTag(`series-${slug}`);
}
