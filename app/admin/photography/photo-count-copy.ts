import type { Photo } from "./types";

export function photoCountLabel(count: number): string {
  return count === 1 ? "1 photo" : `${count} photos`;
}

export function namePhotos(photos: Photo[]): string {
  return photos.length === 1 ? `"${photos[0].title}"` : photoCountLabel(photos.length);
}

export function deletedMessage(photos: Photo[]): string {
  return `Deleted ${namePhotos(photos)}`;
}

export function deleteFailedMessage(photos: Photo[], reason: string): string {
  const restored = photos.length === 1 ? "It's back in the list." : "They're back in the list.";
  return `Couldn't delete ${namePhotos(photos)}. ${reason} ${restored}`;
}
