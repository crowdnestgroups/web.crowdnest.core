import * as React from "react";
import { statusStyles, type Status } from "@/components/ui/status-pill";
import { cn } from "@/lib/utils";

/** Compose it from SlipSection, SlipTear, SlipStatus and SlipRows. */
function Slip({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-slip border border-line bg-surface shadow-slip",
        className,
      )}
      {...props}
    />
  );
}

function SlipSection({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-4 p-5", className)} {...props} />;
}

const notch =
  "absolute -top-[9px] size-4 rounded-full border border-line bg-page";

/** The notches are page-coloured, so the slip has to sit on the page background. */
function SlipTear() {
  return (
    <div aria-hidden className="relative h-0 border-t-2 border-dashed border-line">
      <span className={cn(notch, "-left-2.5")} />
      <span className={cn(notch, "-right-2.5")} />
    </div>
  );
}

const statusTones = {
  paid: { badge: "bg-paid", text: "text-paid" },
  checking: { badge: "bg-checking", text: "text-checking" },
  review: { badge: "bg-danger", text: "text-danger" },
  failed: { badge: "bg-danger", text: "text-danger" },
} satisfies Partial<Record<Status, { badge: string; text: string }>>;

function SlipStatus({
  status,
  title,
  detail,
}: {
  status: keyof typeof statusTones;
  title?: string;
  detail: string;
}) {
  const { icon: Icon, label } = statusStyles[status];
  const tone = statusTones[status];

  return (
    <div className="flex items-center gap-4">
      <span
        className={cn(
          "grid size-14 shrink-0 place-items-center rounded-full text-surface",
          tone.badge,
        )}
      >
        <Icon aria-hidden className="size-7.5" strokeWidth={2.5} />
      </span>
      <div>
        <p className={cn("text-strong", tone.text)}>{title ?? label}</p>
        <p className="text-small text-pretty text-text-muted">{detail}</p>
      </div>
    </div>
  );
}

function SlipRows({ rows }: { rows: { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="flex flex-col gap-3">
      {rows.map(({ label, value }) => (
        <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-0.5">
          <dt className="text-body text-text-muted">{label}</dt>
          <dd className="text-strong wrap-anywhere text-text tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export { Slip, SlipRows, SlipSection, SlipStatus, SlipTear };
