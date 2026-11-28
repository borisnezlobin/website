"use client";

import { useCallback, useState } from "react";
import type { PhotoBulkUpdate } from "@/app/lib/photo-bulk-types";
import type { ShowToast } from "../components/use-toasts";
import { useAdminAuth } from "../components/admin-auth";
import { describeFailure, sendBulkAction } from "./bulk-client";
import type { AdminFetchState } from "./use-admin-fetch";

export type RunBulkUpdate = (photoIds: string[], update: PhotoBulkUpdate, successMessage: string) => Promise<boolean>;

export function useBulkUpdate(library: AdminFetchState, showToast: ShowToast) {
  const { adminFetch } = useAdminAuth();
  const [busy, setBusy] = useState(false);
  const { replacePhotos, refetch } = library;

  const runUpdate: RunBulkUpdate = useCallback(
    async (photoIds, update, successMessage) => {
      setBusy(true);
      try {
        const result = await sendBulkAction(adminFetch, { photoIds, action: update });
        replacePhotos(result.photos);
        refetch({ quiet: true });
        showToast({ message: successMessage });
        return true;
      } catch (error) {
        showToast({ tone: "critical", message: `Nothing changed. ${describeFailure(error)}`, durationMs: 10000 });
        return false;
      } finally {
        setBusy(false);
      }
    },
    [adminFetch, replacePhotos, refetch, showToast],
  );

  return { busy, runUpdate };
}
