"use client";

import { useEffect, useRef, useState } from "react";
import { WarningCircleIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import type { ToastEntry, ToastTone } from "./use-toasts";

const TONE_CLASSES: Record<ToastTone, string> = {
  neutral: "bg-neutral-900 text-white dark:bg-white dark:text-black",
  critical: "bg-white text-primary-light ring-1 ring-neutral-200 dark:bg-neutral-900 dark:text-primary-dark dark:ring-neutral-800",
};

const TONE_CONTROL_CLASSES: Record<ToastTone, string> = {
  neutral: "hover:bg-white/15 focus-visible:ring-white dark:hover:bg-black/10 dark:focus-visible:ring-black",
  critical: "hover:bg-primary-light-bg focus-visible:ring-primary dark:hover:bg-primary-dark-bg",
};

const CONTROL_BASE =
  "inline-flex h-10 shrink-0 items-center justify-center rounded-md text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2";

function usePausableTimeout(durationMs: number, onElapsed: () => void) {
  const [paused, setPaused] = useState(false);
  const remainingRef = useRef(durationMs);
  const onElapsedRef = useRef(onElapsed);

  useEffect(() => {
    onElapsedRef.current = onElapsed;
  }, [onElapsed]);

  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => onElapsedRef.current(), remainingRef.current);
    return () => {
      window.clearTimeout(timer);
      remainingRef.current -= performance.now() - startedAt;
    };
  }, [paused]);

  return { paused, pause: () => setPaused(true), resume: () => setPaused(false) };
}

function ToastCard({
  toast,
  onSettle,
  onAction,
}: {
  toast: ToastEntry;
  onSettle: (id: number) => void;
  onAction: (id: number) => void;
}) {
  const settle = () => onSettle(toast.id);
  const { paused, pause, resume } = usePausableTimeout(toast.durationMs, settle);
  const controlClasses = `${CONTROL_BASE} ${TONE_CONTROL_CLASSES[toast.tone]}`;

  return (
    <li
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      className={`relative mx-auto flex w-full max-w-md animate-fade-in items-center gap-1 overflow-hidden rounded-lg py-1 pl-4 pr-1 shadow-lg transition-[opacity,transform] duration-150 ease-out ${
        TONE_CLASSES[toast.tone]
      } ${toast.leaving ? "pointer-events-none translate-y-1 opacity-0" : "translate-y-0 opacity-100"}`}
    >
      {toast.tone === "critical" && <WarningCircleIcon size={18} weight="fill" aria-hidden className="shrink-0" />}
      <p className="min-w-0 flex-1 py-2 pl-1 text-sm">{toast.message}</p>
      {toast.actionLabel && (
        <button type="button" onClick={() => onAction(toast.id)} className={`${controlClasses} px-3`}>
          {toast.actionLabel}
        </button>
      )}
      <button type="button" onClick={settle} aria-label="Dismiss" className={`${controlClasses} w-10`}>
        <XIcon size={16} aria-hidden />
      </button>
      {toast.actionLabel && (
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-segment-fill bg-current opacity-40 motion-reduce:hidden"
          style={{ animationDuration: `${toast.durationMs}ms`, animationPlayState: paused ? "paused" : "running" }}
        />
      )}
    </li>
  );
}

export function ToastStack({
  toasts,
  onSettle,
  onAction,
}: {
  toasts: ToastEntry[];
  onSettle: (id: number) => void;
  onAction: (id: number) => void;
}) {
  return (
    <ol aria-live="polite" className="flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} onSettle={onSettle} onAction={onAction} />
      ))}
    </ol>
  );
}
