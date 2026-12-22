import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Tag({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "rounded border border-outline-variant/30 bg-surface-container px-2.5 py-1 font-mono text-[11px] text-primary",
        className
      )}
      {...props}
    />
  );
}
