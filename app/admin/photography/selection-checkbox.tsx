"use client";

import { CheckIcon, MinusIcon } from "@phosphor-icons/react/dist/ssr";
import type { SelectionState } from "./use-photo-selection";

const BOX_STATE_CLASSES = {
  checked: "bg-neutral-900 text-white dark:bg-white dark:text-black",
  unchecked: "bg-white ring-1 ring-inset ring-neutral-400 dark:bg-neutral-900 dark:ring-neutral-500",
};

export function CheckboxBox({ state }: { state: SelectionState }) {
  const filled = state !== false;
  return (
    <span
      aria-hidden
      className={`grid h-5 w-5 shrink-0 place-items-center rounded transition-colors ${
        filled ? BOX_STATE_CLASSES.checked : BOX_STATE_CLASSES.unchecked
      }`}
    >
      {state === true && <CheckIcon size={14} weight="bold" />}
      {state === "mixed" && <MinusIcon size={14} weight="bold" />}
    </span>
  );
}

function suppressShiftTextSelection(event: React.MouseEvent) {
  if (event.shiftKey) event.preventDefault();
}

export function SelectionCheckbox({
  state,
  label,
  onToggle,
  children,
  className = "",
}: {
  state: SelectionState;
  label?: string;
  onToggle: (event: React.MouseEvent) => void;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={state}
      aria-label={label}
      onMouseDown={suppressShiftTextSelection}
      onClick={onToggle}
      className={`flex h-11 min-w-11 shrink-0 select-none items-center justify-center gap-2 rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${className}`}
    >
      <CheckboxBox state={state} />
      {children}
    </button>
  );
}
