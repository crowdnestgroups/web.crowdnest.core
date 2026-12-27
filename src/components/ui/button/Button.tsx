import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-control border transition-[color,background-color] duration-(--motion-fast) ease-(--motion-ease) [&_svg]:pointer-events-none [&_svg]:shrink-0 disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-sunk disabled:text-text-muted aria-disabled:cursor-not-allowed aria-disabled:border-line aria-disabled:bg-surface-sunk aria-disabled:text-text-muted",
  {
    variants: {
      variant: {
        default:
          "border-brand bg-brand text-on-brand enabled:hover:bg-brand-strong enabled:active:bg-brand-strong [a]:hover:bg-brand-strong",
        outline:
          "border-outline bg-surface text-brand hover:text-brand-strong",
        ghost: "border-transparent text-brand hover:text-brand-strong",
      },
      size: {
        default: "min-h-13 gap-2 px-5 py-3 text-strong [&_svg]:size-5",
        sm: "min-h-11 min-w-11 gap-1.5 px-3 text-label [&_svg]:size-4.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function preventClick(event: React.MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** Ignores clicks but keeps keyboard focus. Say what is happening in the label. */
    loading?: boolean;
  };

function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
      {...(loading && { "aria-disabled": true, onClick: preventClick })}
    />
  );
}

export { Button, buttonVariants };
