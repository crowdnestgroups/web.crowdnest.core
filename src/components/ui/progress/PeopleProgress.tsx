import { StatusPill } from "@/components/ui/status-pill";
import { cn } from "@/lib/utils";
import { ProgressBar } from "./ProgressBar";

const MAX_MARKS = 200;

export type PeopleCounts = {
  paid: number;
  checking?: number;
  review?: number;
  unpaid: number;
};

type MarkStatus = keyof PeopleCounts;

const ORDER: MarkStatus[] = ["paid", "checking", "review", "unpaid"];
const WORDS: Record<MarkStatus, (count: number) => string> = {
  paid: (count) => `${count} paid`,
  checking: (count) => `${count} checking`,
  review: (count) => `${count} ${count === 1 ? "needs" : "need"} review`,
  unpaid: (count) => `${count} not paid yet`,
};

const OUTLINE = "h8.5v12.5h-8.5z";

function Marks({
  marks,
  columns,
  className,
}: {
  marks: MarkStatus[];
  columns: number;
  className: string;
}) {
  const rows = Math.ceil(marks.length / columns);
  const paths: Record<MarkStatus | "checkingFill", string> = {
    paid: "",
    checking: "",
    checkingFill: "",
    review: "",
    unpaid: "",
  };

  marks.forEach((status, index) => {
    const x = (index % columns) * 14;
    const y = Math.floor(index / columns) * 18;
    if (status === "paid") {
      paths.paid += `M${x} ${y}h10v14h-10z`;
      return;
    }
    paths[status] += `M${x + 0.75} ${y + 0.75}${OUTLINE}`;
    if (status === "checking") paths.checkingFill += `M${x} ${y + 7}h10v7h-10z`;
    if (status === "review") paths.review += `M${x + 2.5} ${y + 4}l5 6m0-6l-5 6`;
  });

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${columns * 14 - 4} ${rows * 18 - 4}`}
      className={cn("h-auto w-full", className)}
      fill="none"
      strokeWidth={1.5}
    >
      <path d={paths.paid} className="fill-paid" />
      <path d={paths.checking} className="stroke-checking" />
      <path d={paths.checkingFill} className="fill-checking" />
      <path d={paths.review} className="stroke-danger" />
      <path d={paths.unpaid} className="stroke-outline" />
    </svg>
  );
}

/** One mark per person, or a bar once there are too many people to count by eye. */
function PeopleProgress(counts: PeopleCounts) {
  const marks = ORDER.flatMap((status) =>
    Array<MarkStatus>(counts[status] ?? 0).fill(status),
  );
  const total = marks.length;
  if (total === 0) return null;

  const others = ORDER.slice(1)
    .filter((status) => counts[status])
    .map((status) => WORDS[status](counts[status] ?? 0));
  const label = [`${counts.paid} of ${total} people have paid`, ...others].join(", ");

  if (total > MAX_MARKS) {
    return <ProgressBar value={counts.paid} max={total} label={label} />;
  }

  return (
    <div role="img" aria-label={label} className="@container">
      <Marks marks={marks} columns={20} className="@xl:hidden" />
      <Marks marks={marks} columns={50} className="hidden @xl:block" />
    </div>
  );
}

function PeopleCountPills(counts: PeopleCounts) {
  return (
    <ul className="flex flex-wrap gap-2">
      {ORDER.filter((status) => counts[status]).map((status) => (
        <li key={status}>
          <StatusPill status={status}>{WORDS[status](counts[status] ?? 0)}</StatusPill>
        </li>
      ))}
    </ul>
  );
}

export { PeopleCountPills, PeopleProgress };
