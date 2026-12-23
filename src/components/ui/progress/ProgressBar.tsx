/** Rounds down, so the bar is only full when the goal is met. */
export function percentOf(value: number, max: number): number {
  if (max <= 0) return 0;
  return Math.min(100, Math.max(0, Math.floor((value / max) * 100)));
}

function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="h-4 overflow-hidden rounded-pill border border-outline bg-surface"
    >
      <div className="h-full bg-paid" style={{ width: `${percentOf(value, max)}%` }} />
    </div>
  );
}

export { ProgressBar };
