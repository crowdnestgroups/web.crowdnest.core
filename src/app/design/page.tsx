import { notFound } from "next/navigation";
import { DesignPreview } from "./DesignPreview";

/** Core components on one page, to compare with the approved images. Development only. */
export default function DesignPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <DesignPreview />;
}
