import { useCallback, useEffect, useRef, useState } from "react";

export function useHorizontalCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const epsilon = 4;
    setCanScrollPrev(scrollLeft > epsilon);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - epsilon);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }

    updateScrollState();

    el.addEventListener("scroll", updateScrollState, { passive: true });

    const ro = new ResizeObserver(() => {
      updateScrollState();
    });
    ro.observe(el);

    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      ro.disconnect();
    };
  }, [updateScrollState]);

  const scrollByDirection = useCallback((direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    const firstChild = el.firstElementChild as HTMLElement | null;
    if (!firstChild) {
      return;
    }
    const style = getComputedStyle(el);
    const gap = Number.parseFloat(style.columnGap || style.gap) || 16;
    const scrollAmount = firstChild.getBoundingClientRect().width + gap;
    el.scrollBy({ left: direction * scrollAmount, behavior: "smooth" });
  }, []);

  const scrollNext = useCallback(() => scrollByDirection(1), [scrollByDirection]);
  const scrollPrev = useCallback(() => scrollByDirection(-1), [scrollByDirection]);

  return { scrollRef, scrollNext, scrollPrev, canScrollPrev, canScrollNext };
}
