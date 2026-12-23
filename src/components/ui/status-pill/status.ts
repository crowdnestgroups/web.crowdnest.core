import {
  Check,
  Circle,
  CirclePause,
  Clock,
  Lock,
  TriangleAlert,
  X,
  type LucideIcon,
} from "lucide-react";

export type Status =
  | "paid"
  | "checking"
  | "unpaid"
  | "review"
  | "failed"
  | "open"
  | "closed"
  | "paused";

type StatusStyle = {
  label: string;
  icon: LucideIcon;
  pill: string;
};

export const statusStyles: Record<Status, StatusStyle> = {
  paid: { label: "Paid", icon: Check, pill: "bg-paid-tint text-paid" },
  checking: { label: "Checking", icon: Clock, pill: "bg-checking-tint text-checking" },
  unpaid: { label: "Not paid yet", icon: Circle, pill: "bg-surface-sunk text-text-muted" },
  review: { label: "Needs review", icon: TriangleAlert, pill: "bg-danger-tint text-danger" },
  failed: { label: "Failed", icon: X, pill: "bg-danger-tint text-danger" },
  open: { label: "Open", icon: Check, pill: "bg-brand-tint text-brand" },
  closed: { label: "Closed", icon: Lock, pill: "bg-surface-sunk text-text-muted" },
  paused: { label: "Payments paused", icon: CirclePause, pill: "bg-checking-tint text-checking" },
};
