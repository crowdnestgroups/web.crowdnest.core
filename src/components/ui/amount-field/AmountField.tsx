"use client";

import * as React from "react";
import { Field, type FieldProps } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { formatAmount, parseNaira } from "@/lib/money";

/**
 * Takes and gives whole kobo, or null when the text isn't an amount.
 * In React Hook Form, wrap it in a Controller and spread `field`.
 */
function AmountField({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  onBlur,
  ...props
}: FieldProps & {
  value: number | null;
  onChange: (amountKobo: number | null) => void;
} & Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "type">) {
  const [focused, setFocused] = React.useState(false);
  const [draft, setDraft] = React.useState("");

  return (
    <Field id={id} label={label} hint={hint} error={error}>
      {(control) => (
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute top-3.5 left-4 text-amount-lg text-text-muted"
          >
            ₦
          </span>
          <Input
            {...props}
            {...control}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            className="min-h-15 pl-[46px] text-amount-lg tabular-nums"
            value={focused || value === null ? draft : formatAmount(value)}
            onFocus={() => {
              if (value !== null) setDraft(formatAmount(value).replaceAll(",", ""));
              setFocused(true);
            }}
            onChange={(event) => {
              setDraft(event.target.value);
              onChange(parseNaira(event.target.value));
            }}
            onBlur={(event) => {
              if (value !== null) setDraft("");
              setFocused(false);
              onBlur?.(event);
            }}
          />
        </div>
      )}
    </Field>
  );
}

export { AmountField };
