import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib";

export type CardProps = Readonly<HTMLAttributes<HTMLDivElement>>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-neutral-200 bg-neutral-0/80 shadow-sm backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60",
        className,
      )}
      {...props}
    />
  );
}

export type CardHeaderProps = Readonly<HTMLAttributes<HTMLDivElement>>;

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div className={cn("flex flex-col gap-1.5 p-6 pb-0", className)} {...props} />;
}

export type CardTitleProps = Readonly<
  HTMLAttributes<HTMLHeadingElement> & {
    children: ReactNode;
  }
>;

export function CardTitle({ className, children, ...props }: CardTitleProps) {
  return (
    <h3
      className={cn("heading-5 font-semibold text-neutral-900 dark:text-neutral-0", className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export type CardDescriptionProps = Readonly<HTMLAttributes<HTMLParagraphElement>>;

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p className={cn("text-body text-neutral-600 dark:text-neutral-300", className)} {...props} />
  );
}

export type CardContentProps = Readonly<HTMLAttributes<HTMLDivElement>>;

export function CardContent({ className, ...props }: CardContentProps) {
  return <div className={cn("p-6 pt-4", className)} {...props} />;
}

export type CardFooterProps = Readonly<HTMLAttributes<HTMLDivElement>>;

export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 border-t border-neutral-200 p-6 pt-4 dark:border-neutral-800",
        className,
      )}
      {...props}
    />
  );
}
