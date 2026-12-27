import * as React from "react";
import { Check, Clock, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

const tones = {
  info: { icon: Check, className: "bg-brand-tint text-brand" },
  checking: { icon: Clock, className: "bg-checking-tint text-checking" },
  danger: { icon: TriangleAlert, className: "bg-danger-tint text-danger" },
};

function Notice({
  tone = "info",
  title,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  tone?: keyof typeof tones;
  title: string;
}) {
  const { icon: Icon, className: toneClassName } = tones[tone];

  return (
    <div
      className={cn("flex gap-3 rounded-control p-4", toneClassName, className)}
      {...props}
    >
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-strong">{title}</p>
        {children && <div className="text-body text-text">{children}</div>}
      </div>
    </div>
  );
}

export { Notice };
