import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "min-h-12 w-full min-w-0 rounded-control border border-outline bg-surface px-4 text-body text-text placeholder:text-text-muted disabled:cursor-not-allowed disabled:bg-surface-sunk disabled:text-text-muted aria-invalid:border-2 aria-invalid:border-danger",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
