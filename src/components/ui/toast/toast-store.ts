export type Toast = { id: number; message: string; tone: "done" | "problem" };

const VISIBLE_MS = 4000;

let current: Toast | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let nextId = 0;
const listeners = new Set<() => void>();

function set(toast: Toast | null) {
  current = toast;
  listeners.forEach((listener) => listener());
}

/** Replaces any toast on screen. Never use one for a payment result: that gets a full page. */
export function showToast(message: string, tone: Toast["tone"] = "done") {
  clearTimeout(timer);
  set({ id: nextId++, message, tone });
  timer = setTimeout(() => set(null), VISIBLE_MS);
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getToast = () => current;
export const getServerToast = () => null;
