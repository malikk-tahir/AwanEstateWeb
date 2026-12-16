import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  subtitle: string;
  /** Title content; wrap the italic accent phrase in <em>. */
  children: ReactNode;
  tone?: "dark" | "light";
  /** Fade the subtitle and title in on scroll. */
  animate?: boolean;
  className?: string;
  titleClassName?: string;
  id?: string;
};

export function SectionHeading({
  subtitle,
  children,
  tone = "dark",
  animate = true,
  className,
  titleClassName,
  id,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <span
        data-fade={animate ? "" : undefined}
        data-delay="0.1"
        className={cn("section-subtitle mb-3", tone === "light" && "section-subtitle-light")}
      >
        {subtitle}
      </span>
      <h2
        id={id}
        data-fade={animate ? "" : undefined}
        data-delay="0.3"
        className={cn("section-title", tone === "light" && "text-white", titleClassName)}
      >
        {children}
      </h2>
    </div>
  );
}
