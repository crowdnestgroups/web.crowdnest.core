"use client";

import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

function CopyRow({
  label,
  value,
  copyValue = value,
  size = "default",
}: {
  label: string;
  value: string;
  /** What a bank app can take, when it differs from what's shown: no spaces, commas or ₦. */
  copyValue?: string;
  size?: "default" | "lg";
}) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(copyValue);
      showToast(`${label} copied`);
    } catch {
      showToast("Couldn’t copy. Select the text to copy it.", "problem");
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <div className="min-w-0">
        <p className="text-small text-text-muted">{label}</p>
        <p
          className={cn(
            "wrap-anywhere text-text tabular-nums",
            size === "lg" ? "text-amount-lg" : "text-strong",
          )}
        >
          {value}
        </p>
      </div>
      <Button
        variant="outline"
        size="sm"
        aria-label={`Copy ${label.toLowerCase()}`}
        onClick={copy}
      >
        <Copy aria-hidden />
        Copy
      </Button>
    </div>
  );
}

export { CopyRow };
