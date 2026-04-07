"use client";

import {
  type ReactNode,
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { cn } from "@/lib";

export type ScrollRevealProps = Readonly<{
  children: ReactNode;
  className?: string;
}>;

/** Fade in while moving up from below the natural position. Respects reduced motion. */
export function ScrollReveal({ children, className }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const reducedMotionRef = useRef(false);

  useLayoutEffect(() => {
    reducedMotionRef.current = globalThis.window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotionRef.current) {
      startTransition(() => {
        setRevealed(true);
      });
    }
  }, []);

  useEffect(() => {
    if (reducedMotionRef.current) {
      return;
    }

    const el = ref.current;
    if (!el) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "w-full transition-[opacity,transform] duration-700 ease-out",
        revealed ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
