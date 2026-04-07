"use client";

import { type ReactNode, useId } from "react";

import { Badge } from "@/components/shared/ui/badge";
import { ChevronLeft } from "@/components/shared/svg/chevron-left";
import { ChevronRight } from "@/components/shared/svg/chevron-right";
import { TestimonialCard, TestimonialTextCard } from "./testimonial-card";
import { useHorizontalCarousel } from "@/hooks";
import { cn, testimonials } from "@/lib";

type TestimonialsBadgeProps = Readonly<{ children: ReactNode; className?: string }>;

function TestimonialsBadge({ children, className }: TestimonialsBadgeProps) {
  return (
    <Badge
      showDot
      className={cn(
        "heading-6 h-9 w-auto max-w-none shrink-0 rounded-xl bg-[#171B21] px-4 py-2 font-normal text-neutral-300 shadow-[0_8px_40px_rgba(36,102,242,0.15)]",
        className,
      )}
    >
      {children}
    </Badge>
  );
}

export function Testimonials() {
  const headingId = useId();
  const carouselId = useId();
  const { scrollRef, scrollNext, scrollPrev, canScrollPrev, canScrollNext } =
    useHorizontalCarousel();

  return (
    <section className="bg-neutral-950 text-neutral-200" aria-labelledby={headingId}>
      <div className="container-wrapper flex flex-col items-center">
        <div className="flex w-full max-w-[400px] flex-col items-center gap-8 text-center">
          <TestimonialsBadge>Testimonials</TestimonialsBadge>

          <h2 id={headingId} className="heading-1 font-medium tracking-[-0.02em] text-neutral-200">
            Real Results from Real People
          </h2>
        </div>

        <div className="flex w-full flex-col gap-8 mt-40">
          <div className="flex gap-4 sm:gap-8 flex-row items-center justify-between">
            <p className="heading-3 text-left font-medium text-neutral-300">
              Join with 5K other students
            </p>

            <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                className="flex size-[60px] shrink-0 items-center justify-center rounded-full bg-[#171B21] text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:pointer-events-none disabled:opacity-35"
                aria-label="Previous testimonials"
                aria-controls={carouselId}
                disabled={!canScrollPrev}
                onClick={scrollPrev}
              >
                <ChevronLeft
                  width={28}
                  height={28}
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </button>
              <button
                type="button"
                className="flex size-[60px] shrink-0 items-center justify-center rounded-full bg-[#171B21] text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:pointer-events-none disabled:opacity-35"
                aria-label="Next testimonials"
                aria-controls={carouselId}
                disabled={!canScrollNext}
                onClick={scrollNext}
              >
                <ChevronRight
                  width={28}
                  height={28}
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </button>
            </div>
          </div>

          <section
            ref={scrollRef}
            id={carouselId}
            aria-label="Student testimonials"
            className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] lg:gap-4 [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((item) =>
              item.variant === "text" ? (
                <TestimonialTextCard key={item.id} item={item} />
              ) : (
                <TestimonialCard key={item.id} item={item} />
              ),
            )}
          </section>
        </div>
      </div>
    </section>
  );
}
