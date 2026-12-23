import { formatNaira } from "@/lib/money";
import { cn } from "@/lib/utils";

const sizes = {
  hero: "text-amount-hero",
  lg: "text-amount-lg",
  row: "text-amount",
};

function Amount({
  kobo,
  size = "row",
}: {
  kobo: number;
  size?: keyof typeof sizes;
}) {
  return (
    <span className={cn("text-text tabular-nums", sizes[size])}>
      {formatNaira(kobo)}
    </span>
  );
}

export { Amount };
