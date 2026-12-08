import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionLabel({
  index,
  children,
  className,
  tone = "default",
}: {
  index: string;
  children: ReactNode;
  className?: string;
  tone?: "default" | "light";
}) {
  return (
    <p
      className={cn(
        "eyebrow",
        tone === "light" ? "text-[#efe4d5]/70" : "text-muted",
        className,
      )}
    >
      <span className={tone === "light" ? "text-[#e0b184]" : "text-clay"}>
        {index}
      </span>
      <span
        className={cn(
          "h-px w-8",
          tone === "light" ? "bg-[#efe4d5]/30" : "bg-line",
        )}
      />
      {children}
    </p>
  );
}
