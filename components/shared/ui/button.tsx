import type { ButtonHTMLAttributes, Ref } from "react";

import { cn } from "@/lib";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = Readonly<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    ref?: Ref<HTMLButtonElement | null>;
  }
>;

const primaryClasses =
  "rounded-xl bg-primary-500 text-neutral-0 shadow-sm " +
  "transition-colors duration-200 ease-out " +
  "hover:bg-primary-600 active:bg-primary-800 " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 " +
  "disabled:pointer-events-none disabled:bg-primary-500 disabled:text-neutral-0";

const secondaryClasses =
  "rounded-xl bg-neutral-700 text-white shadow-sm " +
  "transition-colors duration-200 ease-out " +
  "hover:bg-neutral-800 active:bg-neutral-950 " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 " +
  "disabled:pointer-events-none disabled:opacity-50 ";

const ghostClasses =
  "rounded-xl bg-neutral-900 text-neutral-0 shadow-sm " +
  "transition-colors duration-200 ease-out " +
  "hover:bg-neutral-800 active:bg-neutral-950 " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 " +
  "disabled:pointer-events-none disabled:opacity-50 ";

const outlineClasses =
  "rounded-xl border border-neutral-300 bg-transparent text-neutral-900 shadow-sm " +
  "transition-colors duration-200 ease-out " +
  "hover:bg-neutral-50 active:bg-neutral-100 " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400 " +
  "disabled:pointer-events-none disabled:opacity-50 ";

const destructiveClasses =
  "rounded-xl bg-red-500 text-neutral-0 shadow-sm " +
  "transition-colors duration-200 ease-out " +
  "hover:opacity-90 active:opacity-100 active:brightness-95 " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 " +
  "disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary: primaryClasses,
  secondary: secondaryClasses,
  outline: outlineClasses,
  ghost: ghostClasses,
  destructive: destructiveClasses,
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-[36px] gap-2 px-4 text-[15px] font-medium",
  md: "h-[47px] gap-2 px-5 text-[17px] font-medium",
  lg: "h-[47px] gap-2 px-6 text-[18px] font-medium",
};

export function Button({
  className,
  type = "button",
  variant = "primary",
  size = "md",
  disabled,
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
