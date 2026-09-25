import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.08em] transition-opacity duration-[var(--motion-quick)] ease-[var(--ease-smooth-out)] disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice/70",
  {
    variants: {
      variant: {
        default: "bg-ice text-bg hover:opacity-90 active:scale-[0.98]",
        outline: "border border-ice text-ice bg-transparent hover:bg-ice/10",
        ghost: "text-mute hover:text-ink",
      },
      size: {
        default: "h-11 rounded-full px-4",
        sm: "h-9 rounded-full px-3",
        pill: "h-8 rounded-full px-3",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
