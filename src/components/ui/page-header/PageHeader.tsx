import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Icon } from "@/components/ui/Icon";

/** Shows the logo, or a link back to the previous step. */
function PageHeader({ back }: { back?: { href: string; label: string } }) {
  return (
    <header className="mx-auto max-w-120 px-4 py-2">
      {back ? (
        <Link
          href={back.href}
          className="flex min-h-11 w-fit items-center gap-2 text-strong text-brand hover:text-brand-strong"
        >
          <ArrowLeft aria-hidden className="size-5 shrink-0" />
          {back.label}
        </Link>
      ) : (
        <Link
          href="/"
          aria-label="CrowdNest home"
          className="flex min-h-11 w-fit items-center gap-2"
        >
          <Icon name="logo-mark" width={27} height={36} alt="" />
          <span className="text-h2 text-text">CrowdNest</span>
        </Link>
      )}
    </header>
  );
}

export { PageHeader };
