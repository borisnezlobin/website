"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ShowToast } from "../components/use-toasts";
import { useAdminAuth } from "../components/admin-auth";
import { describeFailure, sendBulkAction } from "./bulk-client";
import { deletedMessage, deleteFailedMessage } from "./photo-count-copy";
import type { Photo } from "./types";
import type { AdminFetchState } from "./use-admin-fetch";

export const UNDO_WINDOW_MS = 6000;

function withoutIds(current: Set<string>, ids: string[]): Set<string> {
  const next = new Set(current);
  ids.forEach((id) => next.delete(id));
  return next;
}

export function useUndoableDelete(library: AdminFetchState, showToast: ShowToast) {
  const { adminFetch } = useAdminAuth();
  const [pendingIds, setPendingIds] = useState<Set<string>>(() => new Set());
  const unsentBatchesRef = useRef(new Map<number, string[]>());
  const nextBatchIdRef = useRef(1);
  const { removePhotos, refetch } = library;

  const takeBatch = useCallback((batchId: number) => {
    const ids = unsentBatchesRef.current.get(batchId);
    unsentBatchesRef.current.delete(batchId);
    return ids;
  }, []);

  const restore = useCallback((ids: string[]) => setPendingIds((current) => withoutIds(current, ids)), []);

  const commit = useCallback(
    async (batchId: number, photos: Photo[]) => {
      const ids = takeBatch(batchId);
      if (!ids) return;
      try {
        await sendBulkAction(adminFetch, { photoIds: ids, action: { type: "delete" } });
        removePhotos(ids);
        refetch({ quiet: true });
      } catch (error) {
        showToast({ tone: "critical", message: deleteFailedMessage(photos, describeFailure(error)), durationMs: 10000 });
      } finally {
        restore(ids);
      }
    },
    [adminFetch, takeBatch, removePhotos, refetch, restore, showToast],
  );

  const scheduleDelete = useCallback(
    (photos: Photo[]) => {
      if (photos.length === 0) return;
      const ids = photos.map((photo) => photo.id);
      const batchId = nextBatchIdRef.current++;
      unsentBatchesRef.current.set(batchId, ids);
      setPendingIds((current) => new Set([...current, ...ids]));
      showToast({
        message: deletedMessage(photos),
        actionLabel: "Undo",
        durationMs: UNDO_WINDOW_MS,
        onAction: () => {
          takeBatch(batchId);
          restore(ids);
        },
        onSettle: () => commit(batchId, photos),
      });
    },
    [showToast, takeBatch, restore, commit],
  );

  useEffect(() => {
    const unsentBatches = unsentBatchesRef.current;
    const sendBeforeLeaving = () => {
      unsentBatches.forEach((ids) => {
        sendBulkAction(adminFetch, { photoIds: ids, action: { type: "delete" } }, { keepalive: true }).catch(() => {});
      });
      unsentBatches.clear();
    };
    window.addEventListener("pagehide", sendBeforeLeaving);
    return () => window.removeEventListener("pagehide", sendBeforeLeaving);
  }, [adminFetch]);

  return { pendingIds, scheduleDelete };
}
