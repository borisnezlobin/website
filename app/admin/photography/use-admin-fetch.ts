"use client";

import { useCallback, useEffect, useState } from "react";
import type { Category, Photo } from "./types";
import { useAdminAuth } from "../components/admin-auth";

export type RefetchOptions = { quiet?: boolean };

export type AdminFetchState = {
  photos: Photo[];
  categories: Category[];
  loading: boolean;
  refetch: (options?: RefetchOptions) => Promise<void>;
  replacePhotos: (updated: Photo[]) => void;
  removePhotos: (ids: string[]) => void;
};

export function useAdminFetch(): AdminFetchState {
  const { adminFetch } = useAdminAuth();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  const refetch = useCallback(async ({ quiet = false }: RefetchOptions = {}) => {
    if (!quiet) setLoading(true);
    try {
      const [photosRes, catsRes] = await Promise.all([
        adminFetch("/api/admin/photography"),
        adminFetch("/api/admin/categories"),
      ]);
      if (photosRes.status === 401 || catsRes.status === 401) return;
      const photoData = await photosRes.json();
      const catData = await catsRes.json();
      setPhotos(photoData.photos || []);
      setCategories(catData.categories || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [adminFetch]);

  const replacePhotos = useCallback((updated: Photo[]) => {
    const updatedById = new Map(updated.map((photo) => [photo.id, photo]));
    setPhotos((current) => current.map((photo) => updatedById.get(photo.id) ?? photo));
  }, []);

  const removePhotos = useCallback((ids: string[]) => {
    const removed = new Set(ids);
    setPhotos((current) => current.filter((photo) => !removed.has(photo.id)));
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { photos, categories, loading, refetch, replacePhotos, removePhotos };
}
