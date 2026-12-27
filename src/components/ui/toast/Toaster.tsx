"use client";

import { useSyncExternalStore } from "react";
import { Check, TriangleAlert } from "lucide-react";
import { getServerToast, getToast, subscribe } from "./toast-store";

/** Rendered once, in the root layout. The live region stays mounted so screen readers announce each toast. */
function Toaster() {
  const toast = useSyncExternalStore(subscribe, getToast, getServerToast);
  const Icon = toast?.tone === "problem" ? TriangleAlert : Check;

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 sm:right-auto sm:left-6 sm:bottom-6 sm:w-90"
    >
      {toast && (
        <div
          key={toast.id}
          className="flex min-h-13 items-center gap-3 rounded-control bg-text px-4 py-2 text-strong text-surface shadow-raised"
        >
          <Icon aria-hidden className="size-5 shrink-0" />
          {toast.message}
        </div>
      )}
    </div>
  );
}

export { Toaster };
