import * as React from "react";
import { TriangleAlert } from "lucide-react";

export type FieldProps = {
  label: string;
  hint?: string;
  /** Replaces the hint. */
  error?: string;
};

type ControlProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
};

function Field({
  id,
  label,
  hint,
  error,
  children,
}: FieldProps & {
  id?: string;
  children: (control: ControlProps) => React.ReactNode;
}) {
  const generatedId = React.useId();
  const controlId = id ?? generatedId;
  const messageId = `${controlId}-message`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={controlId} className="text-label text-text">
        {label}
      </label>
      {children({
        id: controlId,
        "aria-describedby": error || hint ? messageId : undefined,
        "aria-invalid": error ? true : undefined,
      })}
      {error ? (
        <p id={messageId} className="flex gap-1.5 text-small text-danger">
          <TriangleAlert aria-hidden className="size-4.5 shrink-0" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={messageId} className="text-small text-text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export { Field };
