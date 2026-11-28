"use client";

import { useId, useState } from "react";
import { Button } from "../components/button";
import { TextInput } from "../components/text-input";

export default function BulkValuePanel({
  label,
  inputType,
  initialValue,
  suggestions = [],
  submitLabel,
  busy,
  onSubmit,
}: {
  label: string;
  inputType: "date" | "text";
  initialValue: string;
  suggestions?: string[];
  submitLabel: string;
  busy: boolean;
  onSubmit: (value: string) => void;
}) {
  const [value, setValue] = useState(initialValue);
  const inputId = useId();
  const listId = `${inputId}-suggestions`;
  const trimmed = value.trim();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (trimmed) onSubmit(trimmed);
      }}
      className="flex flex-col gap-2 sm:flex-row sm:items-end"
    >
      <label htmlFor={inputId} className="flex min-w-0 flex-1 flex-col gap-1 text-sm text-muted dark:text-muted-dark">
        {label}
        <TextInput
          id={inputId}
          type={inputType}
          value={value}
          autoFocus
          list={suggestions.length > 0 ? listId : undefined}
          onChange={(event) => setValue(event.target.value)}
        />
      </label>
      {suggestions.length > 0 && (
        <datalist id={listId}>
          {suggestions.map((suggestion) => (
            <option key={suggestion} value={suggestion} />
          ))}
        </datalist>
      )}
      <Button type="submit" variant="primary" disabled={busy || !trimmed}>
        {submitLabel}
      </Button>
    </form>
  );
}
