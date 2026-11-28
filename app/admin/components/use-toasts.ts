"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type ToastTone = "neutral" | "critical";

export type ToastOptions = {
  tone?: ToastTone;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  // Runs when the toast leaves any way other than its action: timeout, close, overflow or unmount.
  onSettle?: () => void;
  durationMs?: number;
};

export type ToastEntry = {
  id: number;
  tone: ToastTone;
  message: string;
  actionLabel?: string;
  durationMs: number;
  leaving: boolean;
};

type ToastCallbacks = Pick<ToastOptions, "onAction" | "onSettle">;

const MAX_VISIBLE_TOASTS = 3;
const DEFAULT_DURATION_MS = 5000;
export const TOAST_EXIT_MS = 160;

export function useToasts() {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const callbacksRef = useRef(new Map<number, ToastCallbacks>());
  const nextIdRef = useRef(1);

  const close = useCallback((id: number, outcome: keyof ToastCallbacks) => {
    const callbacks = callbacksRef.current.get(id);
    if (!callbacks) return;
    callbacksRef.current.delete(id);
    setToasts((current) => current.map((toast) => (toast.id === id ? { ...toast, leaving: true } : toast)));
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), TOAST_EXIT_MS);
    callbacks[outcome]?.();
  }, []);

  const settleToast = useCallback((id: number) => close(id, "onSettle"), [close]);
  const runToastAction = useCallback((id: number) => close(id, "onAction"), [close]);

  const showToast = useCallback(
    ({ tone = "neutral", durationMs = DEFAULT_DURATION_MS, onAction, onSettle, ...content }: ToastOptions) => {
      const id = nextIdRef.current++;
      callbacksRef.current.set(id, { onAction, onSettle });
      const liveIds = Array.from(callbacksRef.current.keys());
      liveIds.slice(0, -MAX_VISIBLE_TOASTS).forEach(settleToast);
      setToasts((current) => [...current, { ...content, id, tone, durationMs, leaving: false }]);
      return id;
    },
    [settleToast],
  );

  useEffect(() => {
    const callbacks = callbacksRef.current;
    return () => {
      callbacks.forEach(({ onSettle }) => onSettle?.());
      callbacks.clear();
    };
  }, []);

  return { toasts, showToast, settleToast, runToastAction };
}

function isTextEntry(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
}

function isUndoShortcut(event: KeyboardEvent): boolean {
  return (event.metaKey || event.ctrlKey) && !event.shiftKey && event.key.toLowerCase() === "z";
}

export function useUndoShortcut(toasts: ToastEntry[], runToastAction: (id: number) => void) {
  useEffect(() => {
    const latestUndoable = toasts.findLast((toast) => toast.actionLabel && !toast.leaving);
    if (!latestUndoable) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (!isUndoShortcut(event) || isTextEntry(event.target)) return;
      event.preventDefault();
      runToastAction(latestUndoable!.id);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [toasts, runToastAction]);
}

export type ShowToast = ReturnType<typeof useToasts>["showToast"];
