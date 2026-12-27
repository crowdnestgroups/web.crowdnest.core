import * as React from "react";
import { cn } from "@/lib/utils";
import { statusStyles, type Status } from "./status";

/** Children replace the usual words, as in "65 paid". */
function StatusPill({
  status,
  children,
}: {
  status: Status;
  children?: React.ReactNode;
}) {
  const { label, icon: Icon, pill } = statusStyles[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill py-1 pr-2.5 pl-2 text-label whitespace-nowrap",
        pill,
      )}
    >
      <Icon aria-hidden className="size-4 shrink-0" />
      {children ?? label}
    </span>
  );
}

export { StatusPill };
