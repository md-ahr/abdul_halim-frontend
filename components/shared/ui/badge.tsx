import type { HTMLAttributes, Ref } from "react";

import { cn } from "@/lib";

export type BadgeVariant = "default" | "primary" | "neutral" | "outline";

export type BadgeProps = Readonly<
  HTMLAttributes<HTMLSpanElement> & {
    variant?: BadgeVariant;
    showDot?: boolean;
    ref?: Ref<HTMLSpanElement | null>;
  }
>;

const defaultBadgeClasses =
  "box-border inline-flex h-[36px] w-[243px] shrink-0 items-center justify-center gap-2 rounded-xl border border-transparent px-3 " +
  "text-center font-normal text-[15px] leading-[135%] text-neutral-300 " +
  "shadow-[0_8px_40px_rgba(36,102,242,0.15)] " +
  "[background:linear-gradient(#171b21,#171b21)_padding-box,linear-gradient(135deg,#2466f2,rgba(36,102,242,0.2),#2466f2)_border-box] " +
  "[background-clip:padding-box,border-box]";

const dotClasses =
  "size-2 shrink-0 rounded-full bg-primary-500 shadow-[0_2px_12px_rgba(36,102,242,0.5)]";

const variantClasses: Record<BadgeVariant, string> = {
  default: "",
  primary:
    "max-w-max gap-1.5 rounded-full bg-primary-500 px-3 py-1 text-xs font-medium text-neutral-0",
  neutral:
    "max-w-max gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-100",
  outline:
    "max-w-max gap-1.5 rounded-full border border-neutral-300 bg-transparent px-3 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-600 dark:text-neutral-100",
};

export function Badge({
  className,
  variant = "default",
  showDot = true,
  children,
  ref,
  ...props
}: BadgeProps) {
  const isPromoStyle = variant === "default";

  if (isPromoStyle) {
    return (
      <span
        ref={ref}
        className={cn("inline-flex leading-none", defaultBadgeClasses, className)}
        {...props}
      >
        {showDot ? <span className={dotClasses} aria-hidden /> : null}
        {children}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      className={cn("inline-flex leading-none", variantClasses[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
