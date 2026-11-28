"use client";

import { useCallback, useMemo, useRef, useState } from "react";

export type SelectionState = boolean | "mixed";

function idsBetween(orderedIds: string[], fromId: string, toId: string): string[] {
  const from = orderedIds.indexOf(fromId);
  const to = orderedIds.indexOf(toId);
  if (from === -1 || to === -1) return [toId];
  return orderedIds.slice(Math.min(from, to), Math.max(from, to) + 1);
}

function withMembership(current: Set<string>, ids: string[], selected: boolean): Set<string> {
  const next = new Set(current);
  for (const id of ids) {
    if (selected) next.add(id);
    else next.delete(id);
  }
  return next;
}

export function usePhotoSelection(orderedIds: string[]) {
  const [chosenIds, setChosenIds] = useState<Set<string>>(() => new Set());
  const anchorRef = useRef<string | null>(null);

  const selectedIds = useMemo(
    () => new Set(orderedIds.filter((id) => chosenIds.has(id))),
    [orderedIds, chosenIds],
  );

  const toggle = useCallback(
    (id: string, extendRange: boolean) => {
      const anchor = anchorRef.current;
      const ids = extendRange && anchor ? idsBetween(orderedIds, anchor, id) : [id];
      anchorRef.current = id;
      setChosenIds((current) => withMembership(current, ids, !current.has(id)));
    },
    [orderedIds],
  );

  const selectAll = useCallback(() => setChosenIds(new Set(orderedIds)), [orderedIds]);

  const clear = useCallback(() => {
    anchorRef.current = null;
    setChosenIds(new Set());
  }, []);

  const allState: SelectionState =
    selectedIds.size === 0 ? false : selectedIds.size === orderedIds.length ? true : "mixed";

  return { selectedIds, allState, toggle, selectAll, clear };
}
