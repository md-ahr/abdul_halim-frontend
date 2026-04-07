import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

import { cn } from "@/lib";

import type { ButtonVariant } from "./button";

export type IconButtonVariant = ButtonVariant | "play";

export type IconButtonSize = "sm" | "md" | "lg";

export type IconButtonProps = Readonly<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    "aria-label": string;
    variant?: IconButtonVariant;
    size?: IconButtonSize;
    children: ReactNode;
    ref?: Ref<HTMLButtonElement | null>;
  }
>;

const variantClasses: Record<IconButtonVariant, string> = {
  primary:
    "rounded-full bg-neutral-700 text-neutral-0 shadow-sm " +
    "transition-colors duration-200 ease-out " +
    "hover:bg-neutral-600 active:bg-neutral-800 " +
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 " +
    "disabled:pointer-events-none disabled:bg-neutral-500 disabled:text-neutral-0",
  secondary:
    "rounded-full bg-neutral-900 text-neutral-0 shadow-sm " +
    "transition-colors duration-200 ease-out " +
    "hover:bg-neutral-800 active:bg-neutral-950 " +
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 " +
    "disabled:pointer-events-none disabled:opacity-50 " +
    "dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 dark:active:bg-neutral-300 dark:focus-visible:outline-neutral-400",
  outline:
    "rounded-full border border-neutral-300 bg-transparent text-neutral-900 shadow-sm " +
    "transition-colors duration-200 ease-out " +
    "hover:bg-neutral-50 active:bg-neutral-100 " +
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400 " +
    "disabled:pointer-events-none disabled:opacity-50 " +
    "dark:border-neutral-600 dark:text-neutral-0 dark:hover:bg-neutral-900 dark:active:bg-neutral-800",
  ghost:
    "rounded-full bg-neutral-900 text-primary-500 shadow-sm " +
    "transition-colors duration-200 ease-out " +
    "hover:bg-neutral-800 active:bg-neutral-950 " +
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 " +
    "disabled:pointer-events-none disabled:opacity-50 " +
    "dark:bg-neutral-800 dark:text-primary-400 dark:hover:bg-neutral-700 dark:active:bg-neutral-950",
  destructive:
    "rounded-full bg-red-500 text-neutral-0 shadow-sm " +
    "transition-colors duration-200 ease-out " +
    "hover:opacity-90 active:brightness-95 " +
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 " +
    "disabled:pointer-events-none disabled:opacity-50",
  play:
    "size-[88px] shrink-0 rounded-full border-[6px] border-[rgba(255,255,255,0.3)] bg-white p-[18px] text-primary-500 " +
    "backdrop-blur-[20px] shadow-none " +
    "transition-transform duration-200 ease-out " +
    "hover:scale-[1.03] active:scale-[0.98] " +
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 " +
    "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-10",
};

const sizeClasses: Record<IconButtonSize, string> = {
  sm: "size-8 [&_svg]:size-5",
  md: "size-10 [&_svg]:size-6",
  lg: "size-12 [&_svg]:size-7",
};

export function IconButton({
  className,
  type = "button",
  variant = "ghost",
  size = "md",
  disabled,
  children,
  ref,
  ...props
}: IconButtonProps) {
  const isPlayVariant = variant === "play";

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-medium",
        variantClasses[variant],
        !isPlayVariant && sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
