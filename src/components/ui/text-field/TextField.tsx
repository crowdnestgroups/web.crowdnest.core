import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { Field, type FieldProps } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** Works with React Hook Form: `<TextField label="Email" {...register("email")} />`. */
function TextField({
  id,
  label,
  hint,
  error,
  icon: Icon,
  ...props
}: FieldProps & { icon?: LucideIcon } & React.ComponentProps<"input">) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      {(control) => (
        <div className="relative">
          {Icon && (
            <Icon
              aria-hidden
              className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-text-muted"
            />
          )}
          <Input type="text" {...props} {...control} className={Icon && "pl-11"} />
        </div>
      )}
    </Field>
  );
}

export { TextField };
