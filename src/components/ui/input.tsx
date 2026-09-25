import * as React from "react";
import { cn } from "@/lib/cn";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-md border border-line bg-bg px-3 font-mono text-base text-ink",
        "placeholder:text-mute/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice/60",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-24 w-full rounded-lg border border-line bg-bg px-3 py-2 font-display text-base text-ink",
        "placeholder:text-mute/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice/60",
        className,
      )}
      {...props}
    />
  );
}
