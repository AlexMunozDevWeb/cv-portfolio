import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Tag({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "rounded-md border border-border bg-surface-raised px-2 py-1 font-mono text-xs text-foreground",
        className
      )}
      {...props}
    />
  );
}
