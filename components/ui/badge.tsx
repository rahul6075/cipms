import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.2em] uppercase transition-colors",
  {
    variants: {
      variant: {
        default: "border-amber-200 bg-white text-amber-700 shadow-[0_8px_24px_rgba(245,158,11,0.08)]",
        muted: "border-slate-200 bg-slate-100 text-slate-600 tracking-normal uppercase normal-case",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
