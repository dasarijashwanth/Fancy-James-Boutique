import Link from "next/link";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  viewAllHref,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  viewAllHref?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-3 sm:mb-14",
        align === "center" ? "items-center text-center" : "items-start justify-between sm:flex-row sm:items-end",
        className
      )}
    >
      <div className={cn("flex flex-col gap-3", align === "center" && "items-center")}>
        {eyebrow && (
          <span className="font-button text-[11px] uppercase tracking-luxury text-gold">
            {eyebrow}
          </span>
        )}
        <h2 className="font-heading text-3xl sm:text-4xl">{title}</h2>
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="font-button text-xs uppercase tracking-luxury text-foreground underline underline-offset-4 hover:text-gold"
        >
          View All
        </Link>
      )}
    </div>
  );
}
