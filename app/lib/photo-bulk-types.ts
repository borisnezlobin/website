import type { Photo } from "./photo-types";

export type PhotoBulkUpdate =
  | { type: "addCategories"; categorySlugs: string[] }
  | { type: "removeCategories"; categorySlugs: string[] }
  | { type: "addToSeries"; seriesId: string }
  | { type: "setTakenAt"; takenAt: string }
  | { type: "setCamera"; camera: string }
  | { type: "setInGallery"; inGallery: boolean };

export type PhotoBulkAction = PhotoBulkUpdate | { type: "delete" };

export type PhotoBulkRequest = {
  photoIds: string[];
  action: PhotoBulkAction;
};

export type PhotoBulkResult = {
  photos: Photo[];
  deletedIds: string[];
};

export type PhotoBulkResponse = ({ success: true } & PhotoBulkResult) | { success: false; error: string };
