"use client";

import { useCallback, useEffect, useState } from "react";
import type { SeriesSummary } from "@/app/lib/photo-types";
import { useAdminAuth } from "../components/admin-auth";

export function useSeriesSummaries() {
  const { adminFetch } = useAdminAuth();
  const [series, setSeries] = useState<SeriesSummary[]>([]);
  const [loading, setLoading] = useState(false);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminFetch("/api/admin/series");
      const data = await res.json();
      setSeries(data.series ?? []);
    } finally {
      setLoading(false);
    }
  }, [adminFetch]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { series, loading, refetch };
}
